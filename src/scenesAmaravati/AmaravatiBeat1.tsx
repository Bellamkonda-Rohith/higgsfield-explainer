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

export const AmaravatiBeat1: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = manifest.beat1;

  // Drone aerial zoom-in over satellite terrain
  const zoom = interpolate(frame, [0, beat.durationFrames], [1.18, 1.0], {
    extrapolateRight: "clamp",
  });
  const polyDash = interpolate(frame, [18, 95], [1600, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const riverDash = interpolate(frame, [0, beat.durationFrames], [900, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: GT.dark }}>
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx-pro/impact.ogg")} volume={0.7} />
      </Sequence>
      <Sequence from={45}>
        <Audio src={staticFile("audio/sfx-pro/pop.ogg")} volume={0.65} />
      </Sequence>

      <Img
        src={staticFile("images/amaravati-satellite.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />

      {/* Top/Bottom subtle readability gradient */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,17,32,0.62) 0%, transparent 28%, transparent 65%, rgba(11,17,32,0.75) 100%)",
        }}
      />

      {/* GIS Vector Polygon + Glowing Krishna River Flow Line */}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {/* Translucent Amaravati Capital Territory Polygon */}
        <polygon
          points="210,760 540,660 880,790 830,1180 460,1260 190,1040"
          fill="rgba(16, 185, 129, 0.24)"
          stroke={GT.white}
          strokeWidth="5"
          strokeDasharray="1600"
          strokeDashoffset={polyDash}
        />
        {/* Glowing Cyan River Flow Streak */}
        <path
          d="M -40 520 Q 320 620, 560 560 T 1120 610"
          fill="none"
          stroke={GT.cyan}
          strokeWidth="8"
          strokeDasharray="24 16"
          strokeDashoffset={riverDash}
        />
      </svg>

      <GTWatermark />
      <GTHeroStat
        topLabel="217 SQ KM"
        subLabel="AMARAVATI CAPITAL REGION"
        delay={8}
      />

      <GTPillCallout
        label="KRISHNA RIVER"
        x={300}
        y={460}
        dotX={380}
        dotY={580}
        delay={35}
      />
      <GTPillCallout
        label="SEED CAPITAL"
        x={760}
        y={960}
        dotX={610}
        dotY={940}
        delay={60}
      />

      <GTShortCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
