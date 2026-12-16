var e=`import { useEffect, useState } from "react";

import { AudioPlayer } from "@/shared/ui/patterns/audio-player/AudioPlayer";

// A stand-in for an <audio>: it resumes where the episode was left and moves one second per second.
const DURATION = 1520;

export function AudioPlayerDemo() {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(760);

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
    <div className="w-full max-w-80">
      <AudioPlayer
        title="디자인 수다 42화"
        subtitle="좋은 빈 화면 만들기"
        playing={playing}
        onPlayingChange={setPlaying}
        time={time}
        duration={DURATION}
        onSeek={setTime}
        labels={{
          play: "재생",
          pause: "일시정지",
          seek: "재생 위치",
          back: (seconds) => \`\${seconds}초 뒤로\`,
          forward: (seconds) => \`\${seconds}초 앞으로\`,
        }}
      />
    </div>
  );
}
`;export{e as default};