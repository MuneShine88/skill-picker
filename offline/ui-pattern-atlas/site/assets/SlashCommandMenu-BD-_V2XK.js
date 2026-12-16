var e=`import { useId, useState, type KeyboardEvent } from "react";

export interface SlashCommand {
  readonly id: string;
  readonly label: string;
  /** One short line under the name. */
  readonly hint: string;
  /** Other words that find it, e.g. ["table", "그리드"]. */
  readonly keywords?: readonly string[];
}

export interface SlashCommandMenuLabels {
  readonly input: string;
  readonly placeholder: string;
  readonly menu: string;
  readonly empty: string;
  readonly count: (count: number) => string;
}

export interface SlashCommandMenuProps {
  readonly commands: readonly SlashCommand[];
  readonly labels: SlashCommandMenuLabels;
  /** Runs the chosen command; the typed "/query" is removed. */
  readonly onCommand: (id: string) => void;
  /** Enter on plain text. */
  readonly onText?: (text: string) => void;
}

export function matchCommands(commands: readonly SlashCommand[], query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return commands;
  return commands.filter((command) =>
    [command.label, ...(command.keywords ?? [])].some((word) =>
      word.toLowerCase().includes(needle),
    ),
  );
}

/**
 * Line input that opens a command list when it starts with "/". Typing after the slash narrows
 * the list, ↑/↓ moves the highlight and Enter runs it in place of the typed text. Escape, or
 * Enter with nothing found, closes the list and leaves what was typed as ordinary text.
 */
export function SlashCommandMenu({ commands, labels, onCommand, onText }: SlashCommandMenuProps) {
  const id = useId();
  const [value, setValue] = useState("");
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(0);
  const open = value.startsWith("/") && !dismissed;
  const matches = open ? matchCommands(commands, value.slice(1)) : [];
  const current = matches[Math.min(active, matches.length - 1)];

  function run(command: SlashCommand) {
    onCommand(command.id);
    setValue("");
    setActive(0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Enter while an IME is composing (typing 표) confirms the syllable, not the command.
    if (event.nativeEvent.isComposing) return;
    if (open && (event.key === "ArrowDown" || event.key === "ArrowUp") && matches.length) {
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + delta + matches.length) % matches.length);
    } else if (open && event.key === "Escape") {
      event.preventDefault();
      setDismissed(true);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (open && current) run(current);
      else if (open) setDismissed(true);
      else if (value.trim()) {
        onText?.(value.trim());
        setValue("");
        setDismissed(false);
      }
    }
  }

  return (
    <div className="relative text-sm">
      <input
        role="combobox"
        aria-label={labels.input}
        aria-expanded={open}
        aria-controls={\`\${id}-menu\`}
        aria-autocomplete="list"
        aria-activedescendant={open && current ? \`\${id}-\${current.id}\` : undefined}
        value={value}
        placeholder={labels.placeholder}
        onChange={(event) => {
          setValue(event.target.value);
          setActive(0);
          if (!event.target.value.startsWith("/")) setDismissed(false);
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => setDismissed(true)}
        onFocus={() => setDismissed(false)}
        className="w-full rounded-md px-2 py-1.5 text-slate-900 placeholder:text-slate-400 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
      />
      <div
        className={\`absolute top-full left-0 z-10 mt-1 w-52 rounded-lg border border-slate-200 bg-white p-1 shadow-lg \${open ? "" : "hidden"}\`}
      >
        <ul id={\`\${id}-menu\`} role="listbox" aria-label={labels.menu}>
          {matches.map((command) => (
            <li
              key={command.id}
              id={\`\${id}-\${command.id}\`}
              role="option"
              aria-selected={command === current}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => run(command)}
              className="flex cursor-pointer items-baseline justify-between gap-2 rounded-md px-2 py-1 aria-selected:bg-slate-100"
            >
              <span className="font-medium text-slate-900">{command.label}</span>
              <span className="truncate text-xs text-slate-500">{command.hint}</span>
            </li>
          ))}
        </ul>
        {matches.length === 0 ? (
          <p className="px-2 py-1 text-xs text-slate-500">{labels.empty}</p>
        ) : null}
      </div>
      <p aria-live="polite" className="sr-only">
        {open ? (matches.length ? labels.count(matches.length) : labels.empty) : ""}
      </p>
    </div>
  );
}
`;export{e as default};