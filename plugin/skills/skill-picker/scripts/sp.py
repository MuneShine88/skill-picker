#!/usr/bin/env python3
"""skill-picker 도우미 — 라이브러리 받기 · 최신 커밋 확인 · 색인 · 찾기 · 절차형 설치.
Windows · macOS · Linux 공통, 표준 라이브러리만 사용.

  python3 sp.py status [--json]
  python3 sp.py setup [--library 경로] [--vendor 스탠드얼론 폴더] [--force]
  python3 sp.py sync [--force]
  python3 sp.py find 키워드... [--limit N] [--json]
  python3 sp.py show <id>
  python3 sp.py used <id>
  python3 sp.py promote <id> [--force]
  python3 sp.py procedural list | status
  python3 sp.py procedural install <id> [--project 폴더] [--yes] [--no-setup] [--dry-run]
  python3 sp.py procedural confirm <id>        # 수동 설치(/plugin install) 끝낸 뒤 기록
  python3 sp.py procedural remove [--purge] [--dry-run]
  python3 sp.py procedural switch <id> [...]
  python3 sp.py source list | add <id> <repo> [--include a,b] | remove <id> | restore <id>
  python3 sp.py addon list | install <id> | skip <id> | confirm <id> | remove <id>
  python3 sp.py pack [--out 파일.zip] [--strip]   (스탠드얼론 폴더를 git 기록 없이 최신 파일만 압축)
  python3 sp.py pattern find <말> | show <slug> | code <slug> | serve [--slug s] | stop   (UI Pattern Atlas 오프라인판)
"""
import argparse, json, math, os, re, shutil, stat, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

os.environ["GIT_TERMINAL_PROMPT"] = "0"          # 비공개·이름 바뀐 저장소에서 암호 창으로 멈추지 않게
HERE = Path(__file__).resolve().parent
SKILL_DIR = HERE.parent
HOME = Path.home()
CLAUDE = HOME / ".claude"
STATE_DIR = Path(os.environ.get("SKILL_PICKER_STATE", CLAUDE / "skill-picker"))
LOCAL_SOURCES = STATE_DIR / "sources.local.json"   # 사용자가 더한 저장소 (플러그인 업데이트와 무관)

def load_sources():
    base = json.loads((SKILL_DIR / "sources.json").read_text(encoding="utf-8"))
    base.setdefault("builtin", []); base.setdefault("addons", [])
    if LOCAL_SOURCES.exists():
        loc = json.loads(LOCAL_SOURCES.read_text(encoding="utf-8"))
        off = set(loc.get("disabled", []))
        extra = {e["id"]: e for e in loc.get("library", [])}
        lib = [extra.pop(e["id"], e) for e in base["library"] if e["id"] not in off]
        base["library"] = lib + [e for e in extra.values() if e["id"] not in off]
    return base

SOURCES = load_sources()
STATE_FILE = STATE_DIR / "state.json"
INDEX_FILE = STATE_DIR / "index.json"
DEFAULT_LIB = CLAUDE / "skill-picker-library"
LIB_MARK = ".skill-picker-library"               # 라이브러리 루트 표시
OWN_MARK = ".sp-owned"                           # skill-picker가 받은 폴더 표시
SKIP_DIRS = {".git", "node_modules", "__pycache__", ".venv"}
MAX_FILE = 5_000_000
IS_WIN = os.name == "nt"

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

def out(msg=""):
    print(msg, flush=True)

def fail(msg, code=1):
    out(msg); sys.exit(code)

def expand(p):
    return Path(os.path.expandvars(os.path.expanduser(str(p)))).resolve()

# ---------- 상태 ----------
def load_state():
    st = json.loads(STATE_FILE.read_text(encoding="utf-8")) if STATE_FILE.exists() else {}
    for k, v in {"setup_done": False, "library": None, "sources": {}, "procedural": None, "procedural_info": {},
                 "procedural_pending": None, "usage": {}, "promoted": {}, "last_sync": None, "addons": {}}.items():
        st.setdefault(k, v)
    return st

def save_state(st):
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = STATE_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(st, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(STATE_FILE)

def lib_path(st):
    return expand(st.get("library") or DEFAULT_LIB)

# ---------- 파일 · 명령 ----------
def _onerror(func, path, exc):
    try:
        os.chmod(path, stat.S_IWRITE)
        func(path)
    except Exception:
        pass

def rmtree(p):
    """지우고, 남아 있으면 오류 (Windows 파일 잠김을 조용히 넘기지 않음)."""
    p = Path(p)
    if p.is_symlink() or p.is_file():
        p.unlink()
    elif p.exists():
        shutil.rmtree(p, onerror=_onerror)
    if p.exists() or p.is_symlink():
        raise RuntimeError(f"지우지 못함(파일이 열려 있거나 잠김?): {p}")

def copy_filtered(src, dst):
    src, dst = Path(src), Path(dst)
    if src.is_file():
        dst.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(src, dst); return
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        rel = Path(root).relative_to(src)
        for f in files:
            sp = Path(root) / f
            if sp.is_symlink():
                continue
            try:
                if sp.stat().st_size > MAX_FILE:
                    continue
            except OSError:
                continue
            dp = dst / rel / f
            dp.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(sp, dp)

def resolve_cmd(cmd):
    """Windows의 .cmd/.bat (npm으로 깐 claude 등)은 cmd /c 로 실행."""
    exe = shutil.which(cmd[0])
    if not exe:
        return None
    if IS_WIN and exe.lower().endswith((".cmd", ".bat")):
        return ["cmd", "/c", exe] + cmd[1:]
    return [exe] + cmd[1:]

def run(cmd, cwd=None, timeout=600, stdin_text=None):
    full = cmd if os.path.isabs(cmd[0]) else resolve_cmd(cmd)
    if not full:
        return 127, "", f"명령을 찾을 수 없음: {cmd[0]}"
    try:
        p = subprocess.run(full, cwd=cwd, capture_output=True, text=True, timeout=timeout, input=stdin_text,
                           encoding="utf-8", errors="replace")
    except subprocess.TimeoutExpired:
        return 124, "", "시간 초과"
    except OSError as e:
        return 126, "", str(e)
    return p.returncode, p.stdout, p.stderr

def have(cmd):
    return shutil.which(cmd) is not None

def last_line(s):
    s = (s or "").strip()
    return s.splitlines()[-1] if s else ""

# ---------- git ----------
def remote_head(repo, branch=None):
    code, so, _ = run(["git", "ls-remote", repo, f"refs/heads/{branch}" if branch else "HEAD"], timeout=20)
    return so.split()[0] if code == 0 and so.strip() else None

def ensure_library_root(lib):
    """비어 있거나 skill-picker 표시가 있는 폴더만 라이브러리로 씀 (기존 폴더 보호)."""
    if lib.exists() and any(lib.iterdir()) and not (lib / LIB_MARK).exists():
        fail(f"✗ {lib} 는 비어 있지 않은 기존 폴더입니다. 기존 파일을 지울 수 있어 쓰지 않습니다.\n"
             f"  다른 위치를 고르거나 하위 폴더를 쓰세요: {lib / 'skill-picker-library'}")
    lib.mkdir(parents=True, exist_ok=True)
    (lib / LIB_MARK).write_text("skill-picker library root\n", encoding="utf-8")

# ---------- 오프라인 스탠드얼론: offline 브랜치를 --recurse-submodules로 받은 폴더 ----------
SELF_REPO = "https://github.com/MuneShine88/skill-picker"
STANDALONE_MARK = "STANDALONE.md"

def _is_standalone_root(d):
    return d and (d / STANDALONE_MARK).exists() and (d / "vendor").is_dir()

def vendor_root(st=None):
    st = st or load_state()
    if st.get("vendor_root") and _is_standalone_root(Path(st["vendor_root"])):
        return Path(st["vendor_root"])
    for d in [SKILL_DIR, *SKILL_DIR.parents]:
        if _is_standalone_root(d):
            return d
    return None

def _repo_key(url):
    m = re.search(r"github\.com[/:]([^/]+)/([^/.]+)", url)
    return f"{m.group(1)}__{m.group(2)}" if m else None

def vendor_dir(repo, st=None):
    """스탠드얼론 폴더 안의 저장소 사본 (없거나 비었으면 None)."""
    root = vendor_root(st)
    if not root:
        return None
    if repo.rstrip("/").lower() == SELF_REPO.lower():
        return root
    k = _repo_key(repo)
    d = root / "vendor" / k if k else None
    return d if d and d.is_dir() and any(x.name != ".git" for x in d.iterdir()) else None

def vendor_head(repo, st=None):
    d = vendor_dir(repo, st)
    if not d:
        return None
    code, so, _ = run(["git", "-C", str(d), "rev-parse", "HEAD"], timeout=20)
    return so.strip() if code == 0 and so.strip() else "local"

def fetch_source(src, lib):
    """include 만 남기고 교체. 스탠드얼론이면 받아 둔 사본에서 복사(네트워크 없음), 아니면 새로 clone."""
    tmp = Path(tempfile.mkdtemp(prefix="sp-clone-"))
    try:
        local = vendor_dir(src["repo"]) if not src.get("pin") else None
        r = local or tmp / "r"
        if not local:
            br = ["--branch", src["branch"]] if src.get("branch") else []
            code, _, se = run(["git", "clone", "--depth", "1", "--single-branch", *br, src["repo"], str(r)], timeout=900)
            if code != 0:
                raise RuntimeError(last_line(se) or "git clone 실패")
        if src.get("pin"):
            run(["git", "-C", str(r), "fetch", "--depth", "1", "origin", src["pin"]], timeout=300)
            code, _, se = run(["git", "-C", str(r), "checkout", "-q", src["pin"]])
            if code != 0:
                raise RuntimeError(f"고정 커밋 {src['pin'][:10]} 받기 실패: {last_line(se)}")
        _, sha, _ = run(["git", "-C", str(r), "rev-parse", "HEAD"])
        _, date, _ = run(["git", "-C", str(r), "log", "-1", "--format=%cs"])
        sha = sha.strip() or "local"
        stage = lib / (src["id"] + ".new")
        if stage.exists():
            rmtree(stage)
        inc = src.get("include") or []
        if inc:
            for i in inc:
                if (r / i).exists():
                    copy_filtered(r / i, stage / i)
        else:
            copy_filtered(r, stage)
        stage.mkdir(parents=True, exist_ok=True)
        for e in src.get("exclude") or []:
            t = stage / e
            if t.is_dir():
                rmtree(t)
            elif t.exists():
                t.unlink()
        for lic in ("LICENSE", "LICENSE.md", "LICENSE.txt", "LICENSE-MIT", "NOTICE"):
            if (r / lic).exists():
                shutil.copy2(r / lic, stage / lic)
        (stage / OWN_MARK).write_text(src["id"] + "\n", encoding="utf-8")
        (stage / "SOURCE.txt").write_text(
            f"원본: {src['repo']}" + (" (스탠드얼론 사본에서 복사)" if local else "") + f"\n커밋: {sha.strip()}\n커밋 날짜: {date.strip()}\n받은 시각: {time.strftime('%Y-%m-%d %H:%M')}\n"
            f"포함 범위: {', '.join(inc) if inc else '저장소 전체'}\n라이선스: 이 폴더의 LICENSE 파일을 따릅니다.\n", encoding="utf-8")
        final = lib / src["id"]
        if final.exists():
            if not (final / OWN_MARK).exists():
                rmtree(stage)
                raise RuntimeError(f"{final} 는 skill-picker가 받은 폴더가 아니라서 건드리지 않았습니다")
            rmtree(final)
        stage.rename(final)
        return {"commit": sha.strip(), "date": date.strip(), "fetched": time.strftime("%Y-%m-%d %H:%M")}
    finally:
        try:
            rmtree(tmp)
        except RuntimeError:
            pass

# ---------- 색인 ----------
FM_RE = re.compile(r"^---\s*\n(.*?)\n---", re.S)

def frontmatter(text):
    m = FM_RE.match(text)
    if not m:
        return {}, ""
    fm_text = m.group(1); fm = {}; key = None
    for line in fm_text.splitlines():
        km = re.match(r"^([A-Za-z_][\w-]*):\s*(.*)$", line)
        if km:
            key = km.group(1); fm[key] = km.group(2).strip()
        elif key and line.startswith((" ", "\t")):
            fm[key] = (fm[key] + " " + line.strip()).strip()
    for k, v in list(fm.items()):
        if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'":
            v = v[1:-1]
        fm[k] = re.sub(r"^[>|][-+]?\s*", "", v)
    return fm, fm_text

def plugin_hooks(d, base):
    """스킬 폴더에서 저장소 폴더까지 올라가며 플러그인 hook 파일(hooks/hooks.json)이 있는지 본다."""
    d, base = d.resolve(), base.resolve()
    while True:
        if (d / "hooks" / "hooks.json").is_file():
            return True
        if d == base or base not in d.parents:
            return False
        d = d.parent

MCP_RE = re.compile(r"mcp__[a-z0-9_-]+|\b[A-Z][A-Za-z]+ MCP\b|\bMCP (server|tool)s?\b")

def needs_mcp(text):
    """본문이 특정 MCP 도구에 기대는지 대략 판단 (도구 이름 mcp__…, 'Stitch MCP', 'MCP server/tool')."""
    return bool(MCP_RE.search(text))

def active_sources(st):
    """라이브러리 + 설치한 '받아 두기형' 별도 연결(오프라인판 등)."""
    extra = [x["source"] for x in SOURCES["addons"] if x.get("method") == "library" and st["addons"].get(x["id"]) == "installed"]
    return SOURCES["library"] + extra

def claude_marketplace_dir(name):
    """Claude Code가 이미 받아 둔 마켓플레이스 폴더 (없으면 None)."""
    km = CLAUDE / "plugins" / "known_marketplaces.json"
    cands = []
    try:
        loc = json.loads(km.read_text(encoding="utf-8")).get(name, {}).get("installLocation")
        if loc:
            cands.append(Path(loc))
    except Exception:
        pass
    cands.append(CLAUDE / "plugins" / "marketplaces" / name)
    for d in cands:
        if d.is_dir() and any(d.iterdir()):
            return d
    return None

def provided_by_claude(src):
    return src.get("provider") == "claude-code"

def check_provided(st, src, i, total):
    """Claude Code 쪽에 있는지만 확인 (받지 않음)."""
    d = claude_marketplace_dir(src["marketplace"])
    if d:
        st["sources"][src["id"]] = {"commit": "claude-code", "date": "-", "path": str(d)}
        out(f"[{i}/{total}] {src['name']} ✓ Claude Code에 있음 → {d}")
        return True
    st["sources"].pop(src["id"], None)
    out(f"[{i}/{total}] {src['name']} — Claude Code에 없음, 건너뜀 (있게 하려면: /plugin marketplace add anthropics/claude-plugins-official)")
    return False

def direct_mode(st):
    """스탠드얼론 폴더 안의 사본을 복사 없이 그대로 쓰는 모드."""
    return bool(st.get("direct") and vendor_root(st))

def source_base(st, src):
    if provided_by_claude(src):
        return claude_marketplace_dir(src["marketplace"])
    if direct_mode(st):
        return vendor_dir(src["repo"], st)
    return lib_path(st) / src["id"]

def _excluded(path, base, src):
    ex = src.get("exclude") or []
    try:
        rel = path.relative_to(base).as_posix()
    except ValueError:
        return False
    return any(rel == e or rel.startswith(e.rstrip("/") + "/") for e in ex)

def _walk(base, src):
    """include 범위 안만, exclude는 빼고 돈다."""
    inc = src.get("include") or []
    roots = [base / i for i in inc if (base / i).is_dir()] if inc else [base]
    if inc and any((base / i).is_file() for i in inc):
        roots.append(base)          # 저장소 루트의 SKILL.md 같은 파일 포함 (하위 폴더는 include만)
    for top in roots:
        for root, dirs, files in os.walk(top):
            r = Path(root)
            if top == base and inc:
                if r != base:
                    continue
                dirs[:] = []
                files = [f for f in files if f in inc]
            dirs[:] = [d for d in dirs if d not in SKIP_DIRS and not _excluded(r / d, base, src)
                       and (not d.startswith(".") or d in inc)]       # .opencode 같은 다른 도구용 복제본은 건너뜀
            yield root, dirs, files

GENERIC_DIRS = {"plugins", "external_plugins", "skills", "agents", "commands", ".claude-commands", "plugin", "claude-plugin"}

def uniq_id(want, path, base, seen):
    """같은 이름이 다른 플러그인에도 있으면 '플러그인이름.' 을 붙여 겹치지 않게."""
    sid = want
    if sid in seen:
        parts = [x for x in path.relative_to(base).parts[:-1] if x not in GENERIC_DIRS]
        head, _, tail = want.partition("/")
        sid = f"{head}/{parts[0] if parts else 'x'}.{tail}"
        n = 2
        while sid in seen:
            sid = f"{head}/{parts[0] if parts else 'x'}.{tail}~{n}"; n += 1
    seen.add(sid)
    return sid

PACK_WEIGHT = {x["id"]: x.get("weight", 1.0) for x in SOURCES["library"]}

def build_index(st):
    lib = lib_path(st); items = []
    def rel(p):
        try:
            return p.relative_to(lib).as_posix()
        except ValueError:
            return p.as_posix()
    for src in SOURCES["library"]:
        base = source_base(st, src)
        if not base or not base.exists():
            continue
        if src.get("catalog"):
            croot = base / src["include"][0] if src.get("include") and direct_mode(st) else base
            fname = src["catalog"]; entries = sorted(p.parent.name for p in croot.rglob(fname) if ".git" not in p.parts)
            items.append({"id": f"{src['id']}/catalog", "name": src["name"], "pack": src["id"], "type": "catalog",
                          "path": rel(croot), "description": (src.get("good_for", "") + " 목록: " + ", ".join(entries))[:3000],
                          "entries": entries, "file": fname, "manual_only": False, "hooks": False, "scripts": False,
                          "mcp": False, "args": False, "workflow_of": None, "chars": 0})
            continue
        wf = set(src.get("workflow_skills") or []); skill_dirs = set(); seen_ids = set()
        for root, dirs, files in _walk(base, src):
            if "SKILL.md" in files and not _excluded(Path(root), base, src):
                d = Path(root); skill_dirs.add(d)
                text = (d / "SKILL.md").read_text(encoding="utf-8", errors="ignore")
                fm, fm_text = frontmatter(text)
                name = fm.get("name") or d.name
                sid = uniq_id(f"{src['id']}/{src['id'] if d == base else d.name}", d, base, seen_ids)
                items.append({"id": sid, "name": name, "pack": src["id"], "type": "skill",
                              "path": rel(d / "SKILL.md"),
                              "description": re.sub(r"\s+", " ", fm.get("description", ""))[:400],
                              "manual_only": fm.get("disable-model-invocation", "").lower() == "true",
                              "hooks": bool(re.search(r"^hooks:", fm_text, re.M)) or plugin_hooks(d, base),
                              "scripts": any((d / x).is_dir() for x in ("scripts", "bin")),
                              "args": "$ARGUMENTS" in text, "mcp": needs_mcp(text),
                              "workflow_of": src.get("workflow_of") if (d.name in wf or name in wf) else None,
                              "chars": len(text)})
        for root, dirs, files in _walk(base, src):
            r = Path(root)
            if any(p == r or p in r.parents for p in skill_dirs):
                continue
            parts = set(r.relative_to(base).parts)
            kind = "agent" if r.name == "agents" else "command" if (r.name == "commands" or ".claude-commands" in parts) else None
            if not kind:
                continue
            for f in files:
                if not f.endswith(".md") or f.lower() == "readme.md" or _excluded(r / f, base, src):
                    continue
                text = (r / f).read_text(encoding="utf-8", errors="ignore")
                fm, _ = frontmatter(text)
                sub = r.name if r.name not in ("agents", "commands", ".claude-commands") else ""
                key = f"{sub}:{f[:-3]}" if sub else f[:-3]
                items.append({"id": uniq_id(f"{src['id']}/{kind}:{key}", r / f, base, seen_ids), "name": fm.get("name") or f[:-3], "pack": src["id"],
                              "type": kind, "path": rel(r / f),
                              "description": re.sub(r"\s+", " ", fm.get("description", ""))[:400],
                              "manual_only": False, "hooks": False, "scripts": False, "args": "$ARGUMENTS" in text,
                              "mcp": needs_mcp(text), "workflow_of": None, "chars": len(text)})
    for x in SOURCES["addons"]:
        if x.get("index"):
            items.append({"id": f"addon/{x['id']}", "name": x["id"], "pack": "addon", "type": "addon", "path": "",
                          "description": x["good_for"] + " | " + x.get("keywords", ""), "manual_only": False, "hooks": False,
                          "scripts": False, "mcp": x.get("method") == "mcp", "args": False, "workflow_of": None, "chars": 0})
    for b in SOURCES["builtin"]:
        items.append({"id": f"builtin/{b['id']}", "name": b["command"].lstrip("/"), "pack": "builtin", "type": "builtin",
                      "path": "", "description": b["good_for"] + " | " + b.get("keywords", ""), "command": b["command"],
                      "alias": b.get("alias"), "manual_only": False, "hooks": False, "scripts": False, "mcp": False,
                      "args": False, "workflow_of": None, "chars": 0})
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    INDEX_FILE.write_text(json.dumps({"built": time.strftime("%Y-%m-%d %H:%M"), "library": str(lib), "items": items},
                                     ensure_ascii=False), encoding="utf-8")
    return items

def load_index():
    return json.loads(INDEX_FILE.read_text(encoding="utf-8"))["items"] if INDEX_FILE.exists() else []

def install_mark(it, st):
    if it["type"] == "builtin":
        return "builtin"
    if it["type"] == "addon":
        return "addon:" + (st["addons"].get(it["name"]) or "미설치")
    if it["type"] != "skill":
        return None
    if st.get("procedural") == "superpowers" and it["pack"] == "superpowers-text":
        return "plugin:superpowers"
    if it["id"] in st.get("promoted", {}):
        return "installed"
    for base in (CLAUDE / "skills", Path.cwd() / ".claude" / "skills"):
        if (base / it["name"] / "SKILL.md").exists():
            return "same_name"            # 같은 이름이 설치돼 있음 (다른 묶음 것일 수 있음)
    return None

# ---------- 명령: 상태 · 준비 · 동기화 ----------
def cmd_status(a):
    st = load_state()
    tools = {t: have(t) for t in ("git", "claude", "uv", "bun", "node", "bash")}
    if a.json:
        out(json.dumps({"setup_done": st["setup_done"], "library": str(lib_path(st)), "procedural": st["procedural"],
                        "procedural_pending": st["procedural_pending"], "last_sync": st["last_sync"],
                        "fetched": sorted(st["sources"]), "index_items": len(load_index()), "tools": tools,
                        "addons_undecided": [x["id"] for x in SOURCES["addons"] if not st["addons"].get(x["id"])],
                        "standalone": str(vendor_root(st)) if vendor_root(st) else None},
                       ensure_ascii=False)); return
    out(f"준비 완료: {'예' if st['setup_done'] else '아니오 → /skill-picker 로 준비를 시작하세요'}")
    out(f"라이브러리: {lib_path(st)}  (색인 {len(load_index())}개)")
    out(f"절차형: {st['procedural'] or '없음'}" + (f"  (수동 설치 대기: {st['procedural_pending']})" if st["procedural_pending"] else ""))
    out(f"마지막 최신 확인: {st['last_sync'] or '-'}")
    if vendor_root(st):
        out(f"스탠드얼론 모드: {vendor_root(st)} (인터넷 없이 받아 둔 사본 사용)")
    if SOURCES["addons"]:
        out("별도 플러그인: " + ", ".join(f"{x['id']}({st['addons'].get(x['id']) or '아직 안 물음'})" for x in SOURCES["addons"]))
    for s in active_sources(st):
        r = st["sources"].get(s["id"]) or {}
        out(f"  {s['id']:18} {r.get('commit', '')[:10] or '받지 않음':12} {r.get('date', '')}" + (" (고정)" if s.get("pin") else ""))
    out("도구: " + ", ".join(f"{k}{'✓' if v else '✗'}" for k, v in tools.items()))
    top = sorted(st["usage"].items(), key=lambda x: -x[1])[:5]
    if top:
        out("자주 쓴 스킬: " + ", ".join(f"{k}({v})" for k, v in top))

def cmd_setup_direct(a, st, root):
    """스탠드얼론: 폴더 안의 파일을 그대로 색인 (git·인터넷 불필요)."""
    st["vendor_root"] = str(root); st["direct"] = True; st["library"] = str(root)
    total = len(SOURCES["library"]); ok = 0; missing = []
    for i, src in enumerate(SOURCES["library"], 1):
        if provided_by_claude(src):
            ok += check_provided(st, src, i, total); continue
        d = vendor_dir(src["repo"], st)
        if d:
            ok += 1; st["sources"][src["id"]] = {"commit": "local", "date": "-", "path": str(d)}
            out(f"[{i}/{total}] {src['name']} ✓ {d}")
        else:
            missing.append(src["id"]); out(f"[{i}/{total}] {src['name']} ✗ 폴더 없음 (vendor/{_repo_key(src['repo'])})")
    for x in SOURCES["addons"]:
        if x.get("method") == "library" and x.get("site_dir") and offline_site(st):
            st["addons"].setdefault(x["id"], "installed")
    save_state(st)
    items = build_index(st)
    st["setup_done"] = ok > 0; st["last_sync"] = time.strftime("%Y-%m-%d %H:%M"); save_state(st)
    out(f"완료(스탠드얼론): {ok}/{total}개, 색인 {len(items)}개 · 위치 {root}" +
        (f" · 없음: {', '.join(missing)} → 압축을 풀 때 vendor 폴더가 빠졌는지 확인" if missing else ""))

def cmd_setup(a):
    st = load_state()
    root = expand(a.vendor) if getattr(a, "vendor", None) else vendor_root(st)
    if root and _is_standalone_root(root) and not getattr(a, "copy", False):
        return cmd_setup_direct(a, st, root)
    if not have("git"):
        fail("✗ git이 없습니다. git을 설치한 뒤 다시 실행하세요.")
    if getattr(a, "vendor", None):
        v = expand(a.vendor)
        if not _is_standalone_root(v):
            fail(f"✗ {v} 는 스탠드얼론 폴더가 아닙니다 ({STANDALONE_MARK}와 vendor/ 가 있어야 함). "
                 "받는 법: git clone --recurse-submodules --shallow-submodules -b offline " + SELF_REPO)
        st["vendor_root"] = str(v)
    if a.library:
        st["library"] = str(expand(a.library))
    st["library"] = st["library"] or str(DEFAULT_LIB)
    lib = lib_path(st)
    ensure_library_root(lib)
    save_state(st)
    out(f"라이브러리 위치: {lib}")
    total = len(SOURCES["library"]); ok = 0; failed = []
    for i, src in enumerate(SOURCES["library"], 1):
        if provided_by_claude(src):
            ok += check_provided(st, src, i, total); continue
        cur = st["sources"].get(src["id"])
        if cur and (lib / src["id"] / OWN_MARK).exists() and not a.force:
            out(f"[{i}/{total}] {src['name']} — 이미 받음 ({cur['commit'][:10]}), 건너뜀"); ok += 1; continue
        out(f"[{i}/{total}] {src['name']} 받는 중…")
        try:
            st["sources"][src["id"]] = fetch_source(src, lib); ok += 1
            out(f"      ✓ {st['sources'][src['id']]['commit'][:10]} ({st['sources'][src['id']]['date']})")
        except Exception as e:
            failed.append(src["id"]); out(f"      ✗ 실패: {e}")
        save_state(st)                       # 중간에 끊겨도 받은 것은 다음 실행 때 건너뜀
    items = build_index(st)
    st["setup_done"] = ok > 0
    st["last_sync"] = time.strftime("%Y-%m-%d %H:%M")
    save_state(st)
    out(f"완료: {ok}/{total}개, 색인 {len(items)}개" + (f" · 실패 {', '.join(failed)} → 다음 호출 때 다시 시도" if failed else ""))

def cmd_sync(a):
    st = load_state()
    if not st["setup_done"]:
        fail("준비가 아직 안 됐습니다. 먼저 setup을 실행하세요.", 2)
    if direct_mode(st):
        items = build_index(st); st["last_sync"] = time.strftime("%Y-%m-%d %H:%M"); save_state(st)
        out(f"스탠드얼론: 폴더 안의 파일로 색인만 다시 만들었습니다 ({len(items)}개). 새 버전은 새로 받은 폴더로 바꾼 뒤 setup."); return
    if not have("git"):
        out("git이 없어 최신 확인을 건너뜁니다 (받아 둔 사본 사용)."); return
    lib = lib_path(st)
    prov_before = {k for k, v in st["sources"].items() if v.get("commit") == "claude-code"}
    for src in SOURCES["library"]:
        if provided_by_claude(src):
            d = claude_marketplace_dir(src["marketplace"])
            if d:
                st["sources"][src["id"]] = {"commit": "claude-code", "date": "-", "path": str(d)}
            else:
                st["sources"].pop(src["id"], None)
    srcs = [s for s in active_sources(st) if not provided_by_claude(s)]
    check = [s for s in srcs if not s.get("pin")]
    vr = vendor_root(st)
    if vr and not getattr(a, "online", False):
        heads = {s["id"]: vendor_head(s["repo"], st) for s in check}
        out(f"스탠드얼론 모드: 인터넷 없이 받아 둔 사본({vr})과 비교합니다. 사본을 새로 받으려면 그 폴더에서 'git pull --recurse-submodules' 뒤 다시 실행.")
    else:
        with ThreadPoolExecutor(max_workers=8) as ex:
            heads = dict(zip([s["id"] for s in check], ex.map(lambda s: remote_head(s["repo"], s.get("branch")), check)))
    changed, failed = [], []
    for s in srcs:
        cur = st["sources"].get(s["id"], {}).get("commit")
        missing = not (lib / s["id"] / OWN_MARK).exists()
        if s.get("pin"):
            if a.force or missing or cur != s["pin"]:
                changed.append(s)
            continue
        h = heads.get(s["id"])
        if h is None:
            failed.append(s["id"])
            if missing:
                changed.append(s)
            continue
        if a.force or missing or h != cur:
            changed.append(s)
    if check and len(failed) == len(check):
        out("최신 확인 실패 (네트워크 연결 안 됨?) → 받아 둔 사본으로 계속합니다.")
    elif not changed:
        out(f"최신 상태 ({len(check) - len(failed)}/{len(check)}개 확인" + (f", 확인 실패: {', '.join(failed)}" if failed else "") + ")")
    before = {it["id"] for it in load_index()}
    for i, s in enumerate(changed, 1):
        old = st["sources"].get(s["id"], {}).get("commit", "")
        out(f"[{i}/{len(changed)}] {s['name']} 새로 받는 중…")
        try:
            st["sources"][s["id"]] = fetch_source(s, lib)
            new = st["sources"][s["id"]]["commit"]
            out(f"      ✓ {old[:10] or '-'} → {new[:10]}" + (f"   변경 내역: {s['repo']}/compare/{old[:12]}...{new[:12]}" if old and old != new else ""))
        except Exception as e:
            out(f"      ✗ 실패 → 기존 사본 유지 ({e})")
        save_state(st)
    stale = {it["pack"] for it in load_index()} - {s["id"] for s in SOURCES["library"]} - {"builtin", "addon"}
    prov_changed = prov_before != {k for k, v in st["sources"].items() if v.get("commit") == "claude-code"}
    if changed or stale or prov_changed or not INDEX_FILE.exists():
        after = build_index(st)
        now = {it["id"] for it in after}
        add = sorted(now - before); rem = sorted(before - now)
        out(f"색인 {len(after)}개" + (f" · 추가 {len(add)}: {', '.join(add[:8])}" if add and before else "") + (f" · 삭제 {len(rem)}: {', '.join(rem[:8])}" if rem else ""))
    proc = st["procedural"]
    if proc:
        ps = next((p for p in SOURCES["procedural"] if p["id"] == proc), None)
        ph = remote_head(ps["repo"]) if ps else None
        pc = st["procedural_info"].get("commit")
        if ph and pc and ph != pc:
            how = "Claude Code의 /plugin 메뉴에서 업데이트" if ps["method"] == "plugin" else f"procedural switch {proc} 로 다시 설치"
            out(f"절차형 {ps['name']}에 새 커밋이 있습니다 → {how}")
    st["last_sync"] = time.strftime("%Y-%m-%d %H:%M")
    save_state(st)

# ---------- 명령: 찾기 · 보기 · 기록 · 승격 ----------
STOP = set("a an the and or for to of in on with use when using is are be this that it your you".split())

def norm_tokens(text):
    res = set()
    for w in re.split(r"[^0-9a-z가-힣]+", text.lower()):
        if not w or w in STOP:
            continue
        if len(w) > 3 and w.endswith("ies"):
            w = w[:-3] + "y"
        elif len(w) > 3 and w.endswith("s") and not w.endswith("ss"):
            w = w[:-1]
        res.add(w)
    return res

def cmd_find(a):
    st = load_state(); items = load_index()
    if not items:
        fail("색인이 없습니다. setup 또는 sync를 먼저 실행하세요.", 2)
    q = list(dict.fromkeys(norm_tokens(" ".join(a.words))))
    proc = st["procedural"]
    prepared, df = [], {}
    for it in items:
        nt = norm_tokens(it["name"] + " " + it["id"].split("/", 1)[-1]); dt = norm_tokens(it["description"])
        prepared.append((it, nt, dt))
        for w in nt | dt:
            df[w] = df.get(w, 0) + 1
    N = len(items)
    idf = lambda w: math.log((N + 1) / (df.get(w, 0) + 1)) + 0.5
    res = []
    for it, nt, dt in prepared:
        if it["workflow_of"] and it["workflow_of"] != proc:
            continue
        score, matched = 0.0, 0
        for w in q:
            hit = False
            if w in nt:
                score += 3 * idf(w); hit = True
            elif len(w) > 3 and w in it["name"].lower():
                score += 1.5 * idf(w); hit = True
            if w in dt:
                score += idf(w); hit = True
            matched += hit
        if score > 0:
            res.append(((score + 3 * matched / max(1, len(q))) * PACK_WEIGHT.get(it["pack"], 1.0), it))
    res.sort(key=lambda x: (-x[0], x[1]["chars"]))
    rows = []
    for sc, it in res[: a.limit]:
        flags = [f for f, on in (("직접호출용", it["manual_only"]), ("hook", it["hooks"]), ("스크립트", it["scripts"]),
                                 ("MCP 사용", it.get("mcp"))) if on]
        desc = it["description"].split(" | ")[0] if it["type"] in ("builtin", "addon") else it["description"]
        rows.append({"id": it["id"], "type": it["type"], "desc": desc[:160],
                     "installed": install_mark(it, st), "flags": flags})
    if not rows:
        out("맞는 스킬을 못 찾았습니다. 다른 영어 키워드로 다시 찾아보세요."); return
    if a.json:
        out(json.dumps(rows, ensure_ascii=False, separators=(",", ":"))); return
    for r in rows:
        tag = [r["installed"]] if r["installed"] else []
        out(f"- {r['id']} [{r['type']}] {r['desc']}" + (f" ({', '.join(tag + r['flags'])})" if tag or r["flags"] else ""))

def find_item(iid):
    items = load_index()
    for it in items:
        if it["id"].lower() == iid.lower():
            return it
    c = [it for it in items if it["name"] == iid or it["id"].endswith("/" + iid)]
    return c[0] if len(c) == 1 else None

def cmd_show(a):
    st = load_state(); it = find_item(a.id)
    if not it:
        fail(f"없음: {a.id} (find로 정확한 id를 확인하세요)", 2)
    if it["type"] == "builtin":
        out(f"Claude Code 기본 명령: {it['command']}" + (f" (= {it['alias']})" if it.get("alias") else ""))
        out("설치 불필요. Skill 도구로 부르거나, 사용자에게 명령을 그대로 입력하라고 안내하세요.")
        out("Claude Code 버전에 따라 없을 수 있습니다. 없으면 사용자에게 Claude Code 업데이트를 권하세요.")
        out("용도: " + it["description"].split(" | ")[0]); return
    if it["type"] == "addon":
        x = addon_src(it["name"]); state = st["addons"].get(x["id"])
        out(f"별도 연결: {x['name']}  (상태: {state or '미설치'})")
        out("용도: " + x["good_for"])
        if x.get("method") == "mcp":
            if state == "installed":
                out(f"MCP 도구 mcp__{x['mcp_name']}__* 를 쓰세요. 결과마다 데모 페이지 주소(url)가 있습니다.")
            elif offline_site(st):
                out("MCP가 연결돼 있지 않지만 오프라인판이 있습니다 → 'sp.py pattern find <말>'로 찾고 'sp.py pattern serve --slug <slug>'로 데모를 띄우세요.")
            else:
                out(f"MCP가 연결돼 있지 않습니다. 사이트에서 직접 찾으세요: {x.get('site', '')}  (연결: addon install {x['id']} · 인터넷이 막혔으면: addon install ui-pattern-atlas-offline)")
            out("GUI 확인: 브라우저 도구(Claude in Chrome · 데스크톱 앱 내장 브라우저)가 있으면 그 주소를 열어 데모를 직접 눌러 보며 확인하고,"
                " 없으면 사용자에게 주소를 알려 주세요.")
        return
    if it["type"] == "catalog":
        base = lib_path(st) / it["path"]
        out(f"모음 폴더: {base}")
        out(f"각 항목 파일: {base}/<이름>/{it['file']}  (하위 폴더 구조는 저장소에 따라 다를 수 있으니 못 찾으면 폴더 안을 검색)")
        out(f"항목 {len(it['entries'])}개: " + ", ".join(it["entries"]))
        out("쓰는 법: 사용자가 고른 항목의 파일을 Read로 읽고, 프로젝트 루트에 복사(예: DESIGN.md)해 기준으로 삼습니다.")
        return
    p = lib_path(st) / it["path"]
    out(f"파일: {p}")
    out(f"폴더: {p.parent}  ← 스킬 안의 상대 경로(references/, scripts/)는 이 폴더 기준")
    body = p.read_text(encoding="utf-8", errors="ignore") if p.exists() else ""
    notes = []
    if it["manual_only"]:
        notes.append("원작자가 '직접 호출용'으로 표시한 스킬입니다. 사용자가 이 스킬을 쓰겠다고 확인했을 때만 따르세요.")
    if it["hooks"]:
        notes.append("이 스킬(또는 원본 플러그인)의 hook(강제 장치)은 꺼내 쓰기로는 작동하지 않습니다. 위험 명령 차단 같은 안전장치가 빠진 상태라고 생각하세요.")
    if "CLAUDE_SKILL_DIR" in body or "CLAUDE_PLUGIN_ROOT" in body:
        notes.append("본문의 CLAUDE_SKILL_DIR / CLAUDE_PLUGIN_ROOT 변수는 위 폴더(또는 그 위 플러그인 폴더)로 바꿔 읽으세요.")
    if it["args"]:
        notes.append("본문의 ARGUMENTS 변수 자리는 사용자의 요청 내용으로 바꿔 읽으세요.")
    if it["scripts"]:
        notes.append("스크립트는 위 폴더 기준 경로로 실행하세요.")
    if it["workflow_of"]:
        notes.append(f"{it['workflow_of']} 흐름 스킬입니다.")
    if it.get("mcp"):
        notes.append("이 스킬은 특정 MCP 서버의 도구를 씁니다. 그 MCP가 연결돼 있지 않으면 해당 단계는 못 하니, 시작 전에 사용자에게 알리세요.")
    out(f"크기: {it['chars']:,}자" + ("  → 길어서 skill-runner 에이전트에 맡기는 편이 메인 대화 토큰을 아낍니다" if it["chars"] > 15000 else ""))
    for n in notes:
        out("주의: " + n)

def cmd_used(a):
    st = load_state(); it = find_item(a.id)
    if not it:
        fail(f"없음: {a.id} (기록하지 않음)", 2)
    st["usage"][it["id"]] = st["usage"].get(it["id"], 0) + 1
    save_state(st)
    n = st["usage"][it["id"]]
    out(f"{it['id']}: {n}회 사용")
    if it["type"] == "skill" and n >= 3 and not install_mark(it, st):
        out(f"제안: 자주 쓰는 스킬입니다. 사용자가 동의하면 'promote {it['id']}'로 설치하세요.")

def cmd_promote(a):
    st = load_state(); it = find_item(a.id)
    if not it or it["type"] != "skill":
        fail(f"스킬을 찾을 수 없음: {a.id}", 2)
    src_dir = (lib_path(st) / it["path"]).parent
    dst = CLAUDE / "skills" / src_dir.name
    if dst.exists():
        if not a.force:
            fail(f"✗ 같은 이름이 이미 있습니다: {dst}  (덮어쓰려면 --force)")
        rmtree(dst)
    copy_filtered(src_dir, dst)
    st["promoted"][it["id"]] = str(dst); save_state(st)
    out(f"✓ 설치: {dst}  (새 세션부터 반영)")

# ---------- 절차형 ----------
def proc_src(pid):
    p = next((x for x in SOURCES["procedural"] if x["id"] == pid), None)
    if not p:
        fail(f"알 수 없는 절차형: {pid} (superpowers · gstack · speckit · featuredev)", 2)
    return p

def cmd_proc_list(a):
    for p in SOURCES["procedural"]:
        out(f"■ {p['id']} — {p['name']}\n  맞는 일: {p['good_for']}\n  설치하면: {p['changes']}\n  필요: {p['needs']}")

def git_bash():
    """Windows는 Git Bash만 사용 (System32의 bash는 WSL이라 제외)."""
    if not IS_WIN:
        return shutil.which("bash")
    cands = []
    g = shutil.which("git")
    if g:
        gp = Path(g).resolve()
        cands += [gp.parent.parent / "bin" / "bash.exe", gp.parent.parent.parent / "bin" / "bash.exe"]
    cands += [Path(os.environ.get("ProgramFiles", r"C:\Program Files")) / "Git" / "bin" / "bash.exe"]
    for c in cands:
        if c.exists():
            return str(c)
    b = shutil.which("bash")
    if b and "system32" not in b.lower() and "windowsapps" not in b.lower():
        return b
    return None

def plugin_listed(name):
    code, so, _ = run(["claude", "plugin", "list"], timeout=60)
    return code == 0 and re.search(rf"\b{re.escape(name)}\b", so) is not None

def gstack_cleanup_plan(target):
    sk = CLAUDE / "skills"; dirs = []
    if sk.exists():
        for e in sk.iterdir():
            if e.is_dir() and not e.is_symlink() and (e / ".gstack-owned").exists():
                dirs.append(e)
            elif e.is_symlink():
                try:
                    d = Path(os.readlink(e)); d = d if d.is_absolute() else e.parent / d
                    if str(d.resolve()).startswith(str(target)):
                        dirs.append(e)
                except OSError:
                    pass
    hooks = 0
    sf = CLAUDE / "settings.json"
    if sf.exists():
        try:
            data = json.loads(sf.read_text(encoding="utf-8"))
            for groups in (data.get("hooks") or {}).values():
                for g in groups:
                    hooks += sum(1 for h in g.get("hooks", []) if "skills/gstack" in str(h.get("command", "")).replace("\\", "/"))
        except Exception:
            pass
    return dirs, hooks

def remove_gstack_hooks():
    sf = CLAUDE / "settings.json"
    if not sf.exists():
        return 0
    data = json.loads(sf.read_text(encoding="utf-8"))
    hk = data.get("hooks") or {}; removed = 0
    for ev in list(hk):
        new_groups = []
        for g in hk[ev]:
            keep = [h for h in g.get("hooks", []) if "skills/gstack" not in str(h.get("command", "")).replace("\\", "/")]
            removed += len(g.get("hooks", [])) - len(keep)
            if keep:
                new_groups.append({**g, "hooks": keep})
        if new_groups:
            hk[ev] = new_groups
        else:
            del hk[ev]
    if removed:
        bak = sf.with_name("settings.json.skill-picker-bak")
        shutil.copy2(sf, bak)
        if hk:
            data["hooks"] = hk
        else:
            data.pop("hooks", None)
        sf.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        out(f"settings.json에서 gstack hook {removed}개를 지웠습니다 (백업: {bak.name})")
    return removed

def local_plugin_install(repo, name):
    """스탠드얼론 사본을 로컬 마켓플레이스로 등록하고 설치. 성공하면 'name@마켓' 반환."""
    d = vendor_dir(repo)
    mf = d / ".claude-plugin" / "marketplace.json" if d else None
    if not mf or not mf.exists() or not have("claude"):
        return None
    try:
        mname = json.loads(mf.read_text(encoding="utf-8"))["name"]
    except Exception:
        return None
    run(["claude", "plugin", "marketplace", "add", str(d)], timeout=300)
    code, _, _ = run(["claude", "plugin", "install", f"{name}@{mname}"], timeout=600)
    return f"{name}@{mname}" if code == 0 and plugin_listed(name) else None

def proc_install(p, a, st):
    """반환: 'ok' | 'pending'(사용자가 직접 마저 설치) | 'fail'"""
    if p["method"] == "plugin":
        name = p["plugin"].split("@")[0]
        if a.dry_run:
            out(f"(dry-run) claude plugin install {p['plugin']}"); return "ok"
        if not have("claude"):
            out(f"claude 명령이 없어 자동 설치를 못 했습니다. Claude Code에서 입력한 뒤 'procedural confirm {p['id']}':\n  /plugin install {p['plugin']}")
            return "pending"
        code, so, se = run(["claude", "plugin", "install", p["plugin"]], timeout=600)
        if not (code == 0 and plugin_listed(name)):
            alt = local_plugin_install(p.get("vendor_repo") or p["repo"], name)
            if alt:
                out(f"✓ 스탠드얼론 사본으로 설치: {alt}  (새 세션부터 반영)"); return "ok"
        if code == 0 and plugin_listed(name):
            out(f"✓ 플러그인 설치 확인: {p['plugin']}  (새 세션부터 반영)"); return "ok"
        out(f"자동 설치를 확인하지 못했습니다({last_line(se or so)[:160]}).\n"
            f"Claude Code에서 '/plugin install {p['plugin']}' 입력 후 'procedural confirm {p['id']}'를 실행하세요.")
        return "pending"
    if p["method"] == "clone_setup":
        target = expand(p["target"])
        if a.dry_run:
            src_txt = f"사본 복사 {vendor_dir(p['repo'], st)}" if vendor_dir(p["repo"], st) else f"git clone --depth 1 {p['repo']}"
            out(f"(dry-run) {src_txt} → {target}" + ("" if a.no_setup else " && ./setup")); return "ok"
        if target.exists():
            if st["procedural_info"].get("target") != str(target) and not a.yes:
                out(f"✗ {target} 가 이미 있습니다(직접 설치한 것일 수 있음). 덮어쓰려면 --yes"); return "fail"
            rmtree(target)
        target.parent.mkdir(parents=True, exist_ok=True)
        local = vendor_dir(p["repo"], st)
        if local:
            shutil.copytree(local, target, symlinks=True, ignore=shutil.ignore_patterns(".git"))
            out(f"스탠드얼론 사본에서 복사: {local} → {target}")
        else:
            code, _, se = run(["git", "clone", "--single-branch", "--depth", "1", p["repo"], str(target)], timeout=900)
            if code != 0:
                out(f"✗ clone 실패: {last_line(se)}"); return "fail"
        st["procedural_info"]["target"] = str(target)
        if a.no_setup:
            out(f"✓ 받음: {target}\n  다음 단계: cd \"{target}\" && ./setup   (Bun 필요)"); return "ok"
        sh = git_bash()
        if not sh:
            out(f"bash를 찾지 못했습니다(Windows는 Git Bash 필요). 받은 위치에서 직접 실행하세요: {target}/setup"); return "ok"
        out("gstack ./setup 실행 중…")
        code, so, se = run([sh, "setup"] + (["--yes"] if a.yes else []), cwd=str(target), timeout=1800)
        tail = "\n".join((so + se).strip().splitlines()[-6:])
        if code != 0:
            out("✗ setup 실패 (Bun이 없으면 동의를 받아 --yes로 다시)\n" + tail); return "fail"
        if re.search(r"error|failed|blocked", so + se, re.I):
            out("⚠ setup은 끝났지만 경고가 있습니다(예: 브라우저 내려받기 차단 → QA 기능 제한).\n" + tail)
        else:
            out("✓ setup 완료")
        return "ok"
    if p["method"] == "speckit":
        if a.dry_run:
            out("(dry-run) uv tool install --upgrade specify-cli" + (f" && specify init --here --integration claude --non-interactive --force  (위치: {a.project})" if a.project else "")); return "ok"
        wheels = vendor_root(st) / "installers" / "speckit" if vendor_root(st) else None
        if wheels and wheels.is_dir():
            out(f"스탠드얼론 설치 파일 사용: {wheels}")
            if have("uv"):
                code, so, se = run(["uv", "tool", "install", "--force", "--no-index", "--find-links", str(wheels), p["tool"]], timeout=900)
            else:
                code, so, se = run([sys.executable, "-m", "pip", "install", "--user", "--no-index", "--find-links", str(wheels), p["tool"]], timeout=900)
                if code == 0:
                    out("pip --user로 설치했습니다. 'specify' 명령이 안 잡히면 파이썬 사용자 scripts 폴더를 PATH에 추가하세요.")
        elif not have("uv"):
            out("uv가 없습니다. https://docs.astral.sh/uv/ 에서 설치한 뒤 다시 실행하세요."); return "fail"
        else:
            code, so, se = run(["uv", "tool", "install", "--upgrade", p["tool"]], timeout=900)
        if code != 0:
            out(f"✗ specify-cli 설치 실패: {last_line(se or so)}"); return "fail"
        out("✓ specify-cli 설치/갱신")
        if a.project:
            proj = expand(a.project)
            code, so, se = run(["specify", "init", "--here", "--integration", "claude", "--script", "ps" if IS_WIN else "sh",
                                "--non-interactive", "--force"], cwd=str(proj), timeout=900)
            out(("✓ " if code == 0 else "✗ ") + f"{proj} 에 Spec Kit 초기화\n" + "\n".join((so + se).strip().splitlines()[-4:]))
            if code != 0:
                return "fail"
        else:
            out("프로젝트 폴더에서 한 번씩: specify init --here --integration claude")
        return "ok"
    return "fail"

def cmd_proc_install(a, switching=False):
    st = load_state(); p = proc_src(a.id)
    cur = st["procedural"]
    if cur and cur != p["id"] and not switching:
        fail(f"✗ 이미 절차형 '{cur}'를 쓰고 있습니다. 절차형은 하나만 쓰세요. 바꾸려면: procedural switch {p['id']}")
    res = proc_install(p, a, st)
    if a.dry_run:
        return res
    if res == "ok":
        st["procedural"] = p["id"]; st["procedural_pending"] = None
        st["procedural_info"]["commit"] = remote_head(p["repo"]) if have("git") else None
        st["procedural_info"]["installed"] = time.strftime("%Y-%m-%d %H:%M")
    elif res == "pending":
        st["procedural_pending"] = p["id"]
    save_state(st)
    if res == "fail":
        sys.exit(1)
    return res

def cmd_proc_confirm(a):
    st = load_state(); p = proc_src(a.id)
    if st["procedural"] and st["procedural"] != p["id"]:
        fail(f"✗ 이미 절차형 '{st['procedural']}'를 쓰고 있습니다.")
    if p["method"] == "plugin" and have("claude") and not plugin_listed(p["plugin"].split("@")[0]):
        fail("아직 플러그인 목록에 보이지 않습니다. 설치를 마친 뒤 다시 실행하세요.")
    st["procedural"] = p["id"]; st["procedural_pending"] = None
    st["procedural_info"].update({"commit": remote_head(p["repo"]) if have("git") else None, "installed": time.strftime("%Y-%m-%d %H:%M")})
    save_state(st); out(f"✓ 절차형 '{p['id']}' 기록")

def cmd_proc_remove(a):
    st = load_state(); cur = st["procedural"]
    if not cur:
        out("설치된 절차형이 없습니다."); return True
    p = proc_src(cur); info = st["procedural_info"]
    if p["method"] == "plugin":
        name = p["plugin"].split("@")[0]
        if a.dry_run:
            out(f"(dry-run) claude plugin uninstall {name}"); return True
        code = run(["claude", "plugin", "uninstall", name])[0] if have("claude") else 1
        if code != 0 or (have("claude") and plugin_listed(name)):
            out(f"자동 제거를 확인하지 못했습니다. Claude Code에서 '/plugin uninstall {name}' 입력 후 다시 실행하세요.")
            return False
    elif p["method"] == "clone_setup":
        target = expand(info.get("target") or p["target"])
        dirs, hooks = gstack_cleanup_plan(target)
        if a.dry_run:
            out(f"(dry-run) gstack-uninstall {'--force' if a.purge else '--keep-state'} 실행, 연결 폴더 {len(dirs)}개 · settings.json hook {hooks}개 · {target} 삭제"
                + ("" if a.purge else " (~/.gstack 상태는 유지)")); return True
        n_links, n_hooks = len(dirs), hooks
        un = target / "bin" / "gstack-uninstall"; sh = git_bash()
        if un.exists() and sh:
            run([sh, str(un), "--force" if a.purge else "--keep-state"], cwd=str(HOME), timeout=600, stdin_text="y\n")
        dirs, _ = gstack_cleanup_plan(target)
        for d in dirs:
            rmtree(d)
        remove_gstack_hooks()
        if target.exists():
            rmtree(target)
        left_dirs, left_hooks = gstack_cleanup_plan(target)
        out(f"gstack 정리: 연결 {n_links}개 · settings.json hook {n_hooks}개 제거 (남은 것 {len(left_dirs) + left_hooks}개)"
            + ("." if a.purge else " · ~/.gstack 상태는 남김, 지우려면 --purge"))
    elif p["method"] == "speckit":
        if a.dry_run:
            out("(dry-run) 기록만 해제"); return True
        out("Spec Kit은 프로젝트 안의 .specify/ 와 Spec Kit이 만든 .claude/skills · .claude/commands 항목(speckit…)을 지우면 됩니다. CLI 제거: uv tool uninstall specify-cli")
    st["procedural"] = None; st["procedural_info"] = {}
    save_state(st)
    out(f"✓ 절차형 '{cur}' 해제")
    return True

def cmd_proc_switch(a):
    st = load_state(); prev = st["procedural"]
    if not cmd_proc_remove(argparse.Namespace(dry_run=a.dry_run, purge=False)):
        fail("기존 절차형 제거를 마치지 못해 전환을 멈춥니다.")
    if a.dry_run:
        proc_install(proc_src(a.id), a, st); return
    st = load_state()
    if prev and st["procedural"]:
        fail("기존 절차형이 아직 기록돼 있어 전환을 멈춥니다.")
    res = cmd_proc_install(a, switching=True)
    if res != "ok" and prev:
        out(f"참고: 이전 절차형 '{prev}'는 이미 지웠습니다. 되돌리려면 'procedural install {prev}'")

def _load_local():
    return json.loads(LOCAL_SOURCES.read_text(encoding="utf-8")) if LOCAL_SOURCES.exists() else {"library": [], "disabled": []}

def _save_local(loc):
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    LOCAL_SOURCES.write_text(json.dumps(loc, ensure_ascii=False, indent=1), encoding="utf-8")

def cmd_source_list(a):
    loc = _load_local()
    mine = {e["id"] for e in loc.get("library", [])}
    for s in SOURCES["library"]:
        out(f"- {s['id']:16} {'(내가 추가) ' if s['id'] in mine else ''}{s['repo']}  {s.get('good_for', '')}")
    if loc.get("disabled"):
        out("꺼 둔 기본 저장소: " + ", ".join(loc["disabled"]))

def cmd_source_add(a):
    if not re.match(r"^[a-z0-9][a-z0-9_-]{0,40}$", a.id):
        fail("id는 영어 소문자·숫자·-·_ 로 짧게 (예: my-skills)")
    loc = _load_local()
    loc["library"] = [e for e in loc.get("library", []) if e["id"] != a.id]
    loc["library"].append({"id": a.id, "name": a.name or a.id, "repo": a.repo,
                           "include": [x for x in (a.include or "").split(",") if x], "kind": a.kind or "추가",
                           "good_for": a.good_for or ""})
    loc["disabled"] = [x for x in loc.get("disabled", []) if x != a.id]
    _save_local(loc)
    out(f"✓ 추가: {a.id} ({a.repo}). 다음 sync 때 받습니다.")

def cmd_source_remove(a):
    loc = _load_local()
    before = len(loc.get("library", []))
    loc["library"] = [e for e in loc.get("library", []) if e["id"] != a.id]
    base_ids = {e["id"] for e in json.loads((SKILL_DIR / "sources.json").read_text(encoding="utf-8"))["library"]}
    if a.id in base_ids and a.id not in loc.get("disabled", []):
        loc.setdefault("disabled", []).append(a.id)
    elif len(loc["library"]) == before:
        fail(f"없는 저장소: {a.id}")
    _save_local(loc)
    out(f"✓ {a.id} 를 목록에서 뺐습니다. 색인에서 빠지려면 sync를 실행하세요 (받아 둔 폴더는 남아 있음).")

def cmd_source_restore(a):
    loc = _load_local()
    if a.id not in loc.get("disabled", []):
        fail(f"꺼 둔 저장소가 아닙니다: {a.id}")
    loc["disabled"] = [x for x in loc["disabled"] if x != a.id]
    _save_local(loc)
    out(f"✓ {a.id} 를 다시 켰습니다. sync를 실행하세요.")

# ---------- 명령: 별도 플러그인(add-on) — 준비 때 Y/N으로만 묻는다 ----------
def addon_src(aid):
    a = next((x for x in SOURCES["addons"] if x["id"] == aid), None)
    if not a:
        fail(f"없는 add-on: {aid} (addon list로 확인)", 2)
    return a

def cmd_addon_list(a):
    st = load_state()
    if a.json:
        out(json.dumps([dict(x, state=st["addons"].get(x["id"])) for x in SOURCES["addons"]], ensure_ascii=False)); return
    for x in SOURCES["addons"]:
        out(f"- {x['id']} [{st['addons'].get(x['id']) or '아직 안 물음'}] {x['good_for']}")
        out(f"    추천: {x['recommend_if']} · 비추천: {x['skip_if']}")
        out(f"    바뀌는 것: {x['changes']} · 라이선스: {x['license']}")

def mcp_listed(name):
    code, so, se = run(["claude", "mcp", "get", name], timeout=120)
    return code == 0 and name in (so + se)

def cmd_addon_install(a):
    st = load_state(); x = addon_src(a.id)
    if x.get("method") == "library" and direct_mode(st):
        if offline_site(st):
            st["addons"][x["id"]] = "installed"; save_state(st); out(f"✓ 스탠드얼론 폴더에 이미 있음: {offline_site(st)}"); return
        fail("스탠드얼론 폴더에 오프라인판이 없습니다.")
    if x.get("method") == "library":
        if not st["setup_done"]:
            fail("먼저 setup으로 라이브러리 위치를 정하세요.", 2)
        lib = lib_path(st); out(f"{x['name']} " + ("스탠드얼론 사본에서 복사 중…" if vendor_dir(x["source"]["repo"], st) else "받는 중… (약 25MB)"))
        try:
            st["sources"][x["source"]["id"]] = fetch_source(x["source"], lib)
        except Exception as e:
            st["addons"][x["id"]] = "pending"; save_state(st); fail(f"✗ 받기 실패: {e}")
        st["addons"][x["id"]] = "installed"; save_state(st)
        out(f"✓ 받음 → {lib / x['source']['id']}. 확인: {x.get('check', '')}"); return
    if x.get("method") == "mcp":
        cmd = ["claude", "mcp", "add", "--scope", "user", "--transport", "http", x["mcp_name"], x["mcp_url"]]
        if not have("claude"):
            st["addons"][x["id"]] = "pending"; save_state(st)
            out("claude 명령이 없어 자동 등록을 못 했습니다. 터미널에서 실행한 뒤 'addon confirm " + x["id"] + "':\n  " + " ".join(cmd)); return
        code, so, se = run(cmd, timeout=120)
        ok = mcp_listed(x["mcp_name"])
        st["addons"][x["id"]] = "installed" if ok else "pending"; save_state(st)
        out(f"✓ MCP 등록: {x['mcp_name']} (새 세션부터 반영). 확인: {x.get('check', '')}" if ok
            else f"등록을 확인하지 못했습니다({last_line(se or so)[:160]}). 직접 실행: {' '.join(cmd)} 후 'addon confirm {x['id']}'")
        return
    name = x["plugin"].split("@")[0]
    cmds = [["claude", "plugin", "marketplace", "add", x["marketplace"]], ["claude", "plugin", "install", x["plugin"]]]
    if not have("claude"):
        st["addons"][x["id"]] = "pending"; save_state(st)
        out("claude 명령이 없어 자동 설치를 못 했습니다. Claude Code에서 입력한 뒤 'addon confirm " + x["id"] + "':\n"
            f"  /plugin marketplace add {x['marketplace']}\n  /plugin install {x['plugin']}"); return
    if vendor_root(st):
        alt = local_plugin_install(x["repo"], name)
        if alt:
            st["addons"][x["id"]] = "installed"; save_state(st)
            out(f"✓ 스탠드얼론 사본으로 설치: {alt} (새 세션부터 반영). 확인: {x.get('check', '')}"); return
    for c in cmds:
        code, so, se = run(c, timeout=600)
        if code != 0 and "already" not in (so + se).lower():
            st["addons"][x["id"]] = "pending"; save_state(st)
            out(f"자동 설치 실패({last_line(se or so)[:160]}). Claude Code에서 '/plugin marketplace add {x['marketplace']}' 와 "
                f"'/plugin install {x['plugin']}' 를 입력한 뒤 'addon confirm {x['id']}'"); return
    st["addons"][x["id"]] = "installed" if plugin_listed(name) else "pending"; save_state(st)
    out(f"✓ {x['plugin']} 설치 (새 세션부터 반영). 확인: {x.get('check', '')}" if st["addons"][x["id"]] == "installed"
        else f"설치 명령은 끝났지만 목록에서 확인되지 않습니다. 확인 후 'addon confirm {x['id']}'")

def cmd_addon_skip(a):
    st = load_state(); x = addon_src(a.id); st["addons"][x["id"]] = "skipped"; save_state(st)
    out(f"✓ {x['id']} 설치 안 함으로 기록. 나중에 'addon install {x['id']}'로 설치할 수 있습니다.")

def cmd_addon_confirm(a):
    st = load_state(); x = addon_src(a.id)
    if x.get("method") == "library":
        if not (lib_path(st) / x["source"]["id"] / OWN_MARK).exists():
            fail("아직 받지 않았습니다. 'addon install " + x["id"] + "'을 실행하세요.")
    elif have("claude"):
        ok = mcp_listed(x["mcp_name"]) if x.get("method") == "mcp" else plugin_listed(x["plugin"].split("@")[0])
        if not ok:
            fail("아직 목록에 보이지 않습니다. 설치·등록을 마친 뒤 다시 실행하세요.")
    st["addons"][x["id"]] = "installed"; save_state(st); out(f"✓ {x['id']} 설치 기록")

def cmd_addon_remove(a):
    st = load_state(); x = addon_src(a.id)
    if x.get("method") == "library":
        d = lib_path(st) / x["source"]["id"]
        if (d / OWN_MARK).exists():
            rmtree(d); out(f"✓ 삭제: {d}")
        st["sources"].pop(x["source"]["id"], None); st["addons"][x["id"]] = "skipped"; save_state(st); return
    if x.get("method") == "mcp":
        cmd = ["claude", "mcp", "remove", "--scope", "user", x["mcp_name"]]
    else:
        cmd = ["claude", "plugin", "uninstall", x["plugin"]]
    if have("claude"):
        code, so, se = run(cmd, timeout=300)
        out(("✓ 제거: " if code == 0 else "제거 명령 실패 → 직접 실행: " + " ".join(cmd) + " / ") + last_line(so or se)[:160])
    else:
        out("직접 실행하세요: " + " ".join(cmd))
    st["addons"][x["id"]] = "skipped"; save_state(st)

# ---------- 명령: UI Pattern Atlas 오프라인판 ----------
def offline_site(st):
    x = next((a for a in SOURCES["addons"] if a.get("method") == "library" and a.get("site_dir")), None)
    if not x or not st.get("library"):
        return None
    d = lib_path(st) / x["source"]["id"] / x["site_dir"]
    if direct_mode(st):
        d = vendor_root(st) / x["site_dir"]
    return d if (d / "index.html").exists() else None

def _site_or_fail(a=None):
    if a is not None and getattr(a, "site", None):
        d = expand(a.site)
        if (d / "index.html").exists():
            return d
        fail(f"{d} 에 index.html이 없습니다.")
    d = offline_site(load_state())
    if not d:
        fail("오프라인판이 없습니다. 'sp.py addon install ui-pattern-atlas-offline'로 받으세요.", 2)
    return d

def _catalog(site):
    return json.loads((site / "mcp" / "catalog.json").read_text(encoding="utf-8"))

def _ptext(p):
    g = p.get("guide", {}).get("ko", {})
    parts = [p["slug"], p.get("topic", ""), *p.get("aliases", []), *p.get("tags", []),
             *(p.get("name", {}).values()), *(p.get("summary", {}).values()), *(p.get("description", {}).values()),
             *g.get("whenToUse", [])]
    return " ".join(parts).lower()

def cmd_pattern_find(a):
    site = _site_or_fail(a); pats = _catalog(site)["patterns"]
    q = [w.lower() for w in a.query if w.strip()]
    scored = []
    for p in pats:
        t = _ptext(p); name = " ".join(p.get("name", {}).values()).lower() + " " + p["slug"]
        sc = sum((3 if w in name else 0) + (2 if any(w == al.lower() for al in p.get("aliases", [])) else 0) + (1 if w in t else 0) for w in q)
        if sc:
            scored.append((sc, p))
    scored.sort(key=lambda x: -x[0])
    rows = [{"slug": p["slug"], "name": p.get("name", {}).get("ko", ""), "summary": p.get("summary", {}).get("ko", ""),
             "topic": p.get("topic", "")} for _, p in scored[:a.limit]]
    if a.json:
        out(json.dumps(rows, ensure_ascii=False)); return
    if not rows:
        out("맞는 패턴이 없습니다. 다른 말(한국어 이름·영어 이름·생김새)로 찾아보세요."); return
    for r in rows:
        out(f"- {r['slug']:28} {r['name']} — {r['summary']}")

def cmd_pattern_show(a):
    site = _site_or_fail(a); p = next((x for x in _catalog(site)["patterns"] if x["slug"] == a.slug), None)
    if not p:
        fail(f"없는 패턴: {a.slug} (pattern find로 찾으세요)", 2)
    g = p.get("guide", {}).get("ko", {})
    out(f"{p.get('name', {}).get('ko', '')} ({p.get('name', {}).get('en', '')}) — {p.get('description', {}).get('ko', '')}")
    for label, key in (("쓸 때", "whenToUse"), ("피할 때", "whenNotToUse"), ("접근성", "accessibility")):
        if g.get(key):
            out(f"{label}: " + " / ".join(g[key]))
    if g.get("alternatives"):
        out("대안: " + ", ".join(f"{x['name']}({x['slug']}: {x['reason']})" for x in g["alternatives"]))
    src = site / "mcp" / "sources" / f"{p['slug']}.json"
    out(f"코드: {'sp.py pattern code ' + p['slug'] if src.exists() else '없음 (가이드형 패턴)'}")
    out(f"데모: sp.py pattern serve --slug {p['slug']}  → 브라우저 도구로 열어 확인")

def cmd_pattern_code(a):
    site = _site_or_fail(a); src = site / "mcp" / "sources" / f"{a.slug}.json"
    if not src.exists():
        fail(f"{a.slug} 은 코드 파일이 없습니다.", 2)
    for f in json.loads(src.read_text(encoding="utf-8"))["files"]:
        out(f"===== {f['fileName']} ({f.get('role', '')}) =====\n{f['code']}")

SERVE_FILE = STATE_DIR / "pattern-serve.json"

def _serve_forever(site, port):
    import http.server
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(s, *x, **k):
            super().__init__(*x, directory=str(site), **k)
        def send_head(s):
            path = s.path.split("?")[0].split("#")[0]
            if not os.path.exists(s.translate_path(path)) and "." not in os.path.basename(path):
                s.path = "/en/index.html" if path.startswith("/en") and (site / "en" / "index.html").exists() else "/index.html"
            return super().send_head()
        def log_message(s, *x):
            pass
    http.server.ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()

def _port_open(port):
    import socket
    with socket.socket() as so:
        so.settimeout(0.5)
        return so.connect_ex(("127.0.0.1", port)) == 0

def cmd_pattern_serve(a):
    site = _site_or_fail(a)
    url = f"http://127.0.0.1:{a.port}/" + (f"patterns/{a.slug}" if a.slug else "")
    if a.foreground:
        out(f"열림: {url}  (Ctrl+C로 종료)"); _serve_forever(site, a.port); return
    if _port_open(a.port):
        out(f"이미 열려 있음: {url}"); return
    cmd = [sys.executable, str(Path(__file__).resolve()), "pattern", "serve", "--foreground", "--port", str(a.port), "--site", str(site)]
    kw = {"stdout": subprocess.DEVNULL, "stderr": subprocess.DEVNULL, "stdin": subprocess.DEVNULL}
    if os.name == "nt":
        kw["creationflags"] = 0x00000008 | 0x00000200   # DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP
    else:
        kw["start_new_session"] = True
    pr = subprocess.Popen(cmd, **kw)
    for _ in range(40):
        if _port_open(a.port):
            break
        time.sleep(0.1)
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    SERVE_FILE.write_text(json.dumps({"pid": pr.pid, "port": a.port}), encoding="utf-8")
    out(f"열림: {url}\n브라우저 도구가 있으면 이 주소를 열어 데모를 눌러 보고, 없으면 사용자에게 주소를 알려 주세요. 끝나면 'sp.py pattern stop'.")

def cmd_pattern_stop(a):
    if not SERVE_FILE.exists():
        out("띄워 둔 웹서버가 없습니다."); return
    info = json.loads(SERVE_FILE.read_text(encoding="utf-8"))
    try:
        if os.name == "nt":
            subprocess.run(["taskkill", "/PID", str(info["pid"]), "/F"], capture_output=True)
        else:
            os.kill(info["pid"], 15)
        out(f"✓ 웹서버 종료 (포트 {info['port']})")
    except Exception as e:
        out(f"이미 꺼져 있거나 종료 실패: {e}")
    SERVE_FILE.unlink(missing_ok=True)

# ---------- 명령: 스탠드얼론을 git 기록 없이 묶기 ----------
def _is_git_meta(rel_parts):
    return ".git" in rel_parts

def cmd_pack(a):
    import zipfile
    root = vendor_root() or (expand(a.root) if a.root else None)
    if not root or not _is_standalone_root(root):
        fail("스탠드얼론 폴더(offline 브랜치를 받은 폴더) 안의 sp.py로 실행하세요.", 2)
    empty = [d.name for d in (root / "vendor").iterdir() if d.is_dir() and not any(x.name != ".git" for x in d.iterdir())]
    if empty:
        fail("서브모듈이 비어 있습니다: " + ", ".join(empty) +
             "\n받을 때 --recurse-submodules를 빠뜨렸다면 그 폴더에서: git submodule update --init --remote --depth 1")
    if a.strip:
        n = 0
        for p in sorted(root.rglob(".git"), key=lambda x: len(x.parts), reverse=True):
            rmtree(p) if p.is_dir() else p.unlink(); n += 1
        out(f"✓ git 기록 {n}곳 삭제 → {root} 는 최신 파일만 남았습니다. 이제 git 명령으로 갱신할 수 없으니 새 버전은 새로 받으세요.")
        return
    dest = expand(a.out) if a.out else root.parent / f"{root.name}.zip"
    files = 0; size = 0
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for dp, dns, fns in os.walk(root):
            dns[:] = [d for d in dns if d != ".git" and d not in ("node_modules", "__pycache__")]
            for f in fns:
                if f == ".git":
                    continue
                p = Path(dp) / f
                if p.is_symlink() and not p.exists():
                    continue
                z.write(p, Path(root.name) / p.relative_to(root)); files += 1; size += p.stat().st_size
    out(f"✓ {dest}  ({files:,}개 파일, 원본 {size / 1048576:,.0f}MB → 압축 {dest.stat().st_size / 1048576:,.0f}MB, git 기록 제외)\n"
        f"옮긴 뒤 ~/.claude/skills/ 에 풀면 '{root.name}' 폴더가 생깁니다. 폴더 이름이 skill-picker가 되게 푸세요.")

def main():
    ap = argparse.ArgumentParser(description="skill-picker 도우미")
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("status"); s.add_argument("--json", action="store_true"); s.set_defaults(f=cmd_status)
    s = sub.add_parser("setup"); s.add_argument("--library"); s.add_argument("--vendor"); s.add_argument("--copy", action="store_true"); s.add_argument("--force", action="store_true"); s.set_defaults(f=cmd_setup)
    s = sub.add_parser("sync"); s.add_argument("--force", action="store_true"); s.add_argument("--online", action="store_true"); s.set_defaults(f=cmd_sync)
    s = sub.add_parser("index"); s.set_defaults(f=lambda a: out(f"색인 {len(build_index(load_state()))}개"))
    s = sub.add_parser("find"); s.add_argument("words", nargs="+"); s.add_argument("--limit", type=int, default=10)
    s.add_argument("--json", action="store_true"); s.set_defaults(f=cmd_find)
    for name, fn in (("show", cmd_show), ("used", cmd_used)):
        s = sub.add_parser(name); s.add_argument("id"); s.set_defaults(f=fn)
    s = sub.add_parser("promote"); s.add_argument("id"); s.add_argument("--force", action="store_true"); s.set_defaults(f=cmd_promote)
    pr = sub.add_parser("procedural").add_subparsers(dest="pcmd", required=True)
    s = pr.add_parser("list"); s.set_defaults(f=cmd_proc_list)
    s = pr.add_parser("status"); s.set_defaults(f=lambda a: out(json.dumps({k: load_state()[k] for k in ("procedural", "procedural_pending", "procedural_info")}, ensure_ascii=False)))
    for name, fn in (("install", cmd_proc_install), ("switch", cmd_proc_switch)):
        s = pr.add_parser(name); s.add_argument("id"); s.add_argument("--project"); s.add_argument("--yes", action="store_true")
        s.add_argument("--no-setup", action="store_true"); s.add_argument("--dry-run", action="store_true"); s.set_defaults(f=fn)
    s = pr.add_parser("confirm"); s.add_argument("id"); s.set_defaults(f=cmd_proc_confirm)
    s = pr.add_parser("remove"); s.add_argument("--purge", action="store_true"); s.add_argument("--dry-run", action="store_true"); s.set_defaults(f=cmd_proc_remove)
    so = sub.add_parser("source").add_subparsers(dest="scmd", required=True)
    s = so.add_parser("list"); s.set_defaults(f=cmd_source_list)
    s = so.add_parser("add"); s.add_argument("id"); s.add_argument("repo"); s.add_argument("--include"); s.add_argument("--name")
    s.add_argument("--kind"); s.add_argument("--good-for", dest="good_for"); s.set_defaults(f=cmd_source_add)
    s = so.add_parser("remove"); s.add_argument("id"); s.set_defaults(f=cmd_source_remove)
    s = so.add_parser("restore"); s.add_argument("id"); s.set_defaults(f=cmd_source_restore)
    ad = sub.add_parser("addon").add_subparsers(dest="acmd", required=True)
    s = ad.add_parser("list"); s.add_argument("--json", action="store_true"); s.set_defaults(f=cmd_addon_list)
    for name, fn in (("install", cmd_addon_install), ("skip", cmd_addon_skip), ("confirm", cmd_addon_confirm), ("remove", cmd_addon_remove)):
        s = ad.add_parser(name); s.add_argument("id"); s.set_defaults(f=fn)
    s = sub.add_parser("pack"); s.add_argument("--out"); s.add_argument("--root"); s.add_argument("--strip", action="store_true")
    s.set_defaults(f=cmd_pack)
    pt = sub.add_parser("pattern").add_subparsers(dest="pcmd", required=True)
    s = pt.add_parser("find"); s.add_argument("query", nargs="+"); s.add_argument("--limit", type=int, default=8)
    s.add_argument("--json", action="store_true"); s.add_argument("--site"); s.set_defaults(f=cmd_pattern_find)
    s = pt.add_parser("show"); s.add_argument("slug"); s.add_argument("--site"); s.set_defaults(f=cmd_pattern_show)
    s = pt.add_parser("code"); s.add_argument("slug"); s.add_argument("--site"); s.set_defaults(f=cmd_pattern_code)
    s = pt.add_parser("serve"); s.add_argument("--slug"); s.add_argument("--port", type=int, default=8765); s.add_argument("--site")
    s.add_argument("--foreground", action="store_true"); s.set_defaults(f=cmd_pattern_serve)
    s = pt.add_parser("stop"); s.set_defaults(f=cmd_pattern_stop)
    a = ap.parse_args()
    a.f(a)

if __name__ == "__main__":
    main()
