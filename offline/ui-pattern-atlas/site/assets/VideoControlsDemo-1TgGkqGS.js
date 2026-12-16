var e=`import { useEffect, useRef, useState } from "react";

import { VideoControls } from "@/shared/ui/patterns/video-controls/VideoControls";

// A stand-in for a <video>: the time moves one second per second while playing.
const DURATION = 24;

export function VideoControlsDemo() {
  const frame = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = Math.min(time + 1, DURATION);
      setTime(next);
      if (next === DURATION) setPlaying(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [playing, time]);

  return (
    <div
      ref={frame}
      className="relative flex aspect-video w-full max-w-md flex-col justify-between overflow-hidden rounded-lg bg-linear-to-br from-slate-700 to-slate-900"
    >
      <p className="p-3 text-sm font-medium text-white">한강 야경 타임랩스</p>
      <VideoControls
        playing={playing}
        onPlayingChange={(next) => {
          if (next && time === DURATION) setTime(0);
          setPlaying(next);
        }}
        time={time}
        duration={DURATION}
        onSeek={setTime}
        muted={muted}
        onMutedChange={setMuted}
        onFullscreen={() => void frame.current?.requestFullscreen?.()}
        labels={{
          group: "동영상 컨트롤",
          play: "재생",
          pause: "일시정지",
          seek: "재생 위치",
          mute: "음소거",
          unmute: "음소거 해제",
          fullscreen: "전체 화면",
        }}
      />
    </div>
  );
}
`;export{e as default};