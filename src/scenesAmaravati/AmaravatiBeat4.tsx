import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  GT,
  GTHeroStat,
  GTPillCallout,
  GTShortCaptionBar,
  GTWatermark,
} from "../gtTheme";
import manifest from "../audio-manifest-amaravati.json";

export const AmaravatiBeat4: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = manifest.beat4;

  const panY = interpolate(frame, [0, beat.durationFrames], [30, -30]);
  const transitDash = interpolate(frame, [0, beat.durationFrames], [800, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: GT.dark }}>
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx-pro/riser.ogg")} volume={0.55} />
      </Sequence>
      <Sequence from={40}>
        <Audio src={staticFile("audio/sfx-pro/pop.ogg")} volume={0.65} />
      </Sequence>

      <Img
        src={staticFile("images/amaravati-city-3d.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(1.16) translateY(${panY}px)`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,17,32,0.68) 0%, transparent 32%, transparent 64%, rgba(11,17,32,0.8) 100%)",
        }}
      />

      {/* Animated Smart Transit Corridor */}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d="M 140 1300 C 340 1080, 680 960, 920 720"
          fill="none"
          stroke={GT.cyan}
          strokeWidth="8"
          strokeDasharray="22 14"
          strokeDashoffset={transitDash}
        />
      </svg>

      <GTWatermark />
      <GTHeroStat
        topLabel="250M ASSEMBLY"
        subLabel="₹661 CR SPIRE · 9 THEME CITIES"
        delay={4}
      />

      <GTPillCallout
        label="250M ICONIC TOWER"
        x={540}
        y={680}
        dotX={540}
        dotY={840}
        delay={18}
      />
      <GTPillCallout
        label="RIVERFRONT PROMENADE"
        x={350}
        y={1140}
        dotX={420}
        dotY={1020}
        delay={45}
      />
      <GTPillCallout
        label="SMART TRANSIT"
        x={760}
        y={920}
        dotX={730}
        dotY={860}
        delay={72}
      />

      <GTShortCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
