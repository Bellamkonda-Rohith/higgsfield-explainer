import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  GT,
  GTHeroStat,
  GTShortCaptionBar,
  GTWatermark,
  GT_MONO,
  GT_SANS,
} from "../gtTheme";
import manifest from "../audio-manifest-amaravati.json";

const CITIES = [
  { name: "Government", color: "#3B82F6" },
  { name: "Justice", color: "#8B5CF6" },
  { name: "Finance", color: "#10B981" },
  { name: "Knowledge", color: "#F59E0B" },
  { name: "Health", color: "#EF4444" },
  { name: "Sports", color: "#06B6D4" },
  { name: "Media", color: "#EC4899" },
  { name: "Tourism", color: "#F97316" },
  { name: "Electronics", color: "#6366F1" },
];

export const AmaravatiBeat3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat3;

  const zoom = interpolate(frame, [0, beat.durationFrames], [1.0, 1.1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: GT.dark }}>
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx-pro/click.ogg")} volume={0.7} />
      </Sequence>
      <Sequence from={30}>
        <Audio src={staticFile("audio/sfx-pro/pop.ogg")} volume={0.65} />
      </Sequence>
      <Sequence from={75}>
        <Audio src={staticFile("audio/sfx-pro/tick.ogg")} volume={0.65} />
      </Sequence>

      <Img
        src={staticFile("images/amaravati-city-3d.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,17,32,0.72) 0%, rgba(11,17,32,0.35) 50%, rgba(11,17,32,0.8) 100%)",
        }}
      />

      <GTWatermark />
      <GTHeroStat
        topLabel="60% GREEN & BLUE"
        subLabel="FOSTER + PARTNERS CAPITOL SPINE"
        delay={4}
      />

      {/* 3x3 Theme Cities Grid */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 72,
          right: 72,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 18,
        }}
      >
        {CITIES.map((c, i) => {
          const spr = spring({
            frame: frame - (14 + i * 7),
            fps,
            config: { damping: 14, stiffness: 170 },
          });
          return (
            <div
              key={c.name}
              style={{
                backgroundColor: "rgba(255,255,255,0.95)",
                borderRadius: 20,
                padding: "22px 14px",
                textAlign: "center",
                boxShadow: "0 16px 36px rgba(0,0,0,0.38)",
                borderTop: `6px solid ${c.color}`,
                transform: `scale(${spr})`,
                opacity: spr,
              }}
            >
              <div style={{ fontFamily: GT_MONO, fontSize: 16, color: c.color, fontWeight: 700 }}>
                0{i + 1}
              </div>
              <div style={{ fontFamily: GT_SANS, fontSize: 26, color: GT.dark, fontWeight: 800, marginTop: 4 }}>
                {c.name}
              </div>
            </div>
          );
        })}
      </div>

      <GTShortCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
