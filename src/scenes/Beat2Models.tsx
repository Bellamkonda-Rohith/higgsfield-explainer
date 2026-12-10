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
  COLORS,
  CameraHUD,
  CaptionBar,
  CyberGrid,
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  KineticWord,
} from "../theme";
import manifest from "../audio-manifest.json";

const MODELS = [
  { name: "SEEDANCE", tag: "CHARACTER & MOTION", color: COLORS.cyan, img: "images/hf-card-1.webp", delay: 65 },
  { name: "KLING", tag: "LONG-FORM REALISM", color: COLORS.indigo, img: "images/hf-card-2.webp", delay: 85 },
  { name: "VEO", tag: "NATIVE AUDIO & PHYSICS", color: COLORS.amber, img: "images/hf-card-3.webp", delay: 105 },
  { name: "HIGGSFIELD", tag: "DIRECTORIAL CONTROL", color: COLORS.magenta, img: "images/hf-card-4.webp", delay: 125 },
];

export const Beat2Models: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat2;

  return (
    <AbsoluteFill>
      <CyberGrid accent={COLORS.indigo} />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.55} />
      </Sequence>
      {MODELS.map((m) => (
        <Sequence key={m.name} from={m.delay}>
          <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.55} />
        </Sequence>
      ))}

      <CameraHUD label="MULTI-MODEL ENGINE" color={COLORS.indigo} />

      <AbsoluteFill
        style={{
          padding: "110px 100px 170px 100px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Kinetic Title */}
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              color: COLORS.cyan,
              letterSpacing: 4,
              marginBottom: 12,
            }}
          >
            01 // MULTI-MODEL WORKSPACE
          </div>
          <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            <KineticWord text="ONE STUDIO." delay={6} fontSize={88} color={COLORS.white} />
            <KineticWord
              text="EVERY ENGINE."
              delay={18}
              fontSize={88}
              gradient={`linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.magenta})`}
            />
          </div>
        </div>

        {/* 4 Model Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 28,
            marginTop: 20,
          }}
        >
          {MODELS.map((m, idx) => {
            const spr = spring({
              frame: frame - m.delay,
              fps,
              config: { damping: 13, stiffness: 150 },
            });
            const y = interpolate(spr, [0, 1], [80, 0]);
            const opacity = interpolate(spr, [0, 0.5], [0, 1], {
              extrapolateRight: "clamp",
            });
            const floatY = Math.sin((frame + idx * 18) * 0.06) * 6;

            return (
              <div
                key={m.name}
                style={{
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${m.color}66`,
                  borderRadius: 24,
                  overflow: "hidden",
                  transform: `translateY(${y + floatY}px) scale(${0.92 + 0.08 * spr})`,
                  opacity,
                  boxShadow: `0 24px 60px ${m.color}22`,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ height: 260, overflow: "hidden", position: "relative" }}>
                  <Img
                    src={staticFile(m.img)}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: `linear-gradient(180deg, transparent 30%, ${COLORS.bg} 100%)`,
                    }}
                  />
                </div>
                <div style={{ padding: "20px 24px 28px" }}>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      color: m.color,
                      letterSpacing: 2,
                      marginBottom: 8,
                    }}
                  >
                    {m.tag}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 38,
                      fontWeight: 800,
                      color: COLORS.white,
                    }}
                  >
                    {m.name}
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: FONT_BODY,
                      fontSize: 20,
                      color: COLORS.muted,
                    }}
                  >
                    Ready in 1 click
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      <CaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
