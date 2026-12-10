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

const PILLS = [
  { text: "Cinematic", x: -460, y: -150 },
  { text: "35mm", x: 420, y: -170 },
  { text: "Soul ID", x: -500, y: 60 },
  { text: "Anamorphic", x: 470, y: 40 },
  { text: "Dolly Push", x: -340, y: 210 },
  { text: "4K Ready", x: 350, y: 205 },
  { text: "Genjutsu", x: -200, y: -230 },
  { text: "Lipsync", x: 200, y: -230 },
];

const MODELS = [
  { name: "Seedance", tag: "CHARACTER MOTION", img: "images/hf-card-1.webp" },
  { name: "Kling", tag: "CINEMA REALISM", img: "images/hf-card-2.webp" },
  { name: "Veo", tag: "NATIVE PHYSICS", img: "images/hf-card-3.webp" },
];

export const Shot2MindMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat2;

  const shiftFrame = 92;
  const shiftSpr = spring({
    frame: frame - shiftFrame,
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  const centerX = interpolate(shiftSpr, [0, 1], [0, -340]);
  const pillsBlur = interpolate(shiftSpr, [0, 1], [0, 10]);
  const pillsOpacity = interpolate(shiftSpr, [0, 0.7], [1, 0], {
    extrapolateRight: "clamp",
  });

  // Bezier energy orb progress
  const orbT = interpolate(frame, [shiftFrame + 10, shiftFrame + 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashOffset = interpolate(frame, [shiftFrame, beat.durationFrames], [120, 0]);

  return (
    <AbsoluteFill>
      <BlueprintCanvas />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={shiftFrame}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={shiftFrame + 18}>
        <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.65} />
      </Sequence>

      {/* Top Headline */}
      <AbsoluteFill style={{ top: 68, alignItems: "center" }}>
        <EditorialHeadline
          parts={[
            { text: "One" },
            { text: "directed", italic: true },
            { text: "studio" },
          ]}
          delay={4}
          fontSize={76}
        />
      </AbsoluteFill>

      {/* Orbiting Floating White Style Pills */}
      {pillsOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: pillsOpacity,
            filter: pillsBlur > 0.2 ? `blur(${pillsBlur}px)` : "none",
          }}
        >
          {PILLS.map((p, i) => {
            const spr = spring({
              frame: frame - (8 + i * 4),
              fps,
              config: { damping: 14, stiffness: 160 },
            });
            const floatY = Math.sin((frame + i * 20) * 0.07) * 7;
            return (
              <div
                key={p.text}
                style={{
                  position: "absolute",
                  transform: `translate(${p.x}px, ${p.y + floatY}px) scale(${spr})`,
                  backgroundColor: BP.white,
                  color: BP.navy,
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 26,
                  padding: "14px 28px",
                  borderRadius: 999,
                  boxShadow: "0 16px 38px rgba(4, 10, 36, 0.35)",
                }}
              >
                {p.text}
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* Dashed Bezier Connector + Glowing Orb */}
      {shiftSpr > 0.05 && (
        <svg
          width="1920"
          height="1080"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <path
            d="M 760 560 C 900 560, 920 560, 1050 560"
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="4"
            strokeDasharray="12 12"
            strokeDashoffset={dashOffset}
          />
          {orbT > 0 && orbT < 1 && (
            <circle
              cx={interpolate(orbT, [0, 1], [760, 1050])}
              cy={560}
              r={12}
              fill={BP.white}
            />
          )}
        </svg>
      )}

      {/* Center / Left Higgsfield Hub SaaS Card */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `translateX(${centerX}px)`,
            backgroundColor: BP.white,
            borderRadius: 28,
            padding: "32px 42px",
            width: 360,
            boxShadow: "0 28px 70px rgba(4, 10, 36, 0.45)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Img
              src={staticFile("images/higgsfield-icon.png")}
              style={{ width: 54, height: 54, borderRadius: 14 }}
            />
            <div>
              <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 30, color: BP.navy }}>
                Higgsfield
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: BP.blueMid }}>
                MULTI-MODEL HUB
              </div>
            </div>
          </div>
          {/* Clean SaaS skeleton bars */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10, marginTop: 6 }}>
            <div style={{ height: 12, width: "100%", borderRadius: 6, backgroundColor: "#E2E8F0" }} />
            <div style={{ height: 12, width: "76%", borderRadius: 6, backgroundColor: "#E2E8F0" }} />
          </div>
        </div>
      </AbsoluteFill>

      {/* Right Stacked Model Cards (+ 15 >) */}
      {shiftSpr > 0.05 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingLeft: 560,
            opacity: shiftSpr,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {MODELS.map((m, i) => {
              const cardSpr = spring({
                frame: frame - (shiftFrame + 12 + i * 8),
                fps,
                config: { damping: 14, stiffness: 160 },
              });
              return (
                <div
                  key={m.name}
                  style={{
                    width: 470,
                    backgroundColor: BP.white,
                    borderRadius: 22,
                    padding: 16,
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    boxShadow: "0 20px 50px rgba(4, 10, 36, 0.38)",
                    transform: `translateX(${interpolate(cardSpr, [0, 1], [120, 0])}px)`,
                    opacity: cardSpr,
                  }}
                >
                  <Img
                    src={staticFile(m.img)}
                    style={{ width: 88, height: 72, borderRadius: 14, objectFit: "cover" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: BP.blueMid }}>
                      {m.tag}
                    </div>
                    <div style={{ fontFamily: FONT_SANS, fontWeight: 800, fontSize: 28, color: BP.navy }}>
                      {m.name}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: BP.amber,
                      fontFamily: FONT_MONO,
                      fontWeight: 700,
                      fontSize: 15,
                      color: BP.navy,
                    }}
                  >
                    ACTIVE
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      <BlueprintCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
