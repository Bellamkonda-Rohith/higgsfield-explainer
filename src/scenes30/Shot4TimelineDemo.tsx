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
  BP,
  BlueprintCanvas,
  BlueprintCaptionBar,
  EditorialHeadline,
  FONT_MONO,
  FONT_SANS,
} from "../blueprintTheme";
import manifest from "../audio-manifest-30s.json";

const OUTPUTS = [
  { title: "4K Commercials", badge: "WATERMARK-FREE", img: "images/hf-card-4.webp", delay: 32 },
  { title: "Genjutsu Anime", badge: "STYLE TRANSFER", img: "images/hf-card-1.webp", delay: 56 },
  { title: "Lipsync Studio", badge: "SYNCED AUDIO", img: "images/hf-card-2.webp", delay: 80 },
];

export const Shot4TimelineDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat4;

  const playheadPct = interpolate(frame, [10, 155], [8, 95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlueprintCanvas />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/riser.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={32}>
        <Audio src={staticFile("audio/sfx/sub-drop.wav")} volume={0.6} />
      </Sequence>
      {OUTPUTS.map((o) => (
        <Sequence key={o.title} from={o.delay}>
          <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.55} />
        </Sequence>
      ))}

      {/* Top Headline */}
      <AbsoluteFill style={{ top: 48, alignItems: "center" }}>
        <EditorialHeadline
          parts={[
            { text: "Studio-grade" },
            { text: "outputs", italic: true },
          ]}
          delay={2}
          fontSize={72}
        />
      </AbsoluteFill>

      {/* Light-Mode NLE Timeline Panel with Green Beat Markers */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 160,
          right: 160,
          backgroundColor: BP.white,
          borderRadius: 20,
          padding: "18px 26px",
          boxShadow: "0 20px 50px rgba(4, 10, 36, 0.4)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: BP.navy }}>
            CINEMA STUDIO TIMELINE // EXTEND & EXPORT
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: BP.emerald }}>
            ● 00:30 · 4K 30FPS
          </span>
        </div>

        <div
          style={{
            height: 54,
            borderRadius: 12,
            backgroundColor: "#F1F5F9",
            border: "1px solid #CBD5E1",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            padding: "0 14px",
            gap: 10,
          }}
        >
          {["SHOT 01", "EXTEND +10s", "GENJUTSU", "4K MASTER"].map((seg, i) => (
            <div
              key={seg}
              style={{
                flex: 1,
                height: 36,
                borderRadius: 8,
                backgroundColor: i === 0 ? BP.blueTop : i === 3 ? BP.emerald : "#3B82F6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: BP.white,
              }}
            >
              {seg}
            </div>
          ))}
          {/* Green Beat Markers */}
          {[22, 48, 74].map((pos) => (
            <div
              key={pos}
              style={{
                position: "absolute",
                left: `${pos}%`,
                top: 0,
                bottom: 0,
                width: 3,
                backgroundColor: BP.emerald,
              }}
            />
          ))}
          {/* Playhead */}
          <div
            style={{
              position: "absolute",
              left: `${playheadPct}%`,
              top: 0,
              bottom: 0,
              width: 4,
              backgroundColor: BP.coral,
            }}
          />
        </div>
      </div>

      {/* 3 White-Framed Output Showcase Cards */}
      <AbsoluteFill
        style={{
          padding: "310px 140px 125px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 30,
        }}
      >
        {OUTPUTS.map((o) => {
          const spr = spring({
            frame: frame - o.delay,
            fps,
            config: { damping: 14, stiffness: 160 },
          });
          const zoom = interpolate(frame, [o.delay, o.delay + 120], [1, 1.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={o.title}
              style={{
                backgroundColor: BP.white,
                borderRadius: 24,
                padding: 14,
                boxShadow: "0 24px 60px rgba(4, 10, 36, 0.45)",
                transform: `translateY(${interpolate(spr, [0, 1], [60, 0])}px) scale(${0.92 + 0.08 * spr})`,
                opacity: spr,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ flex: 1, borderRadius: 16, overflow: "hidden", position: "relative" }}>
                <Img
                  src={staticFile(o.img)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${zoom})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    padding: "6px 14px",
                    borderRadius: 999,
                    backgroundColor: BP.amber,
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    color: BP.navy,
                  }}
                >
                  {o.badge}
                </div>
              </div>
              <div
                style={{
                  padding: "16px 10px 8px",
                  fontFamily: FONT_SANS,
                  fontWeight: 800,
                  fontSize: 28,
                  color: BP.navy,
                  textAlign: "center",
                }}
              >
                {o.title}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>

      <BlueprintCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
