import React from "react";
import {
  AbsoluteFill,
  Audio,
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
  FONT_MONO,
  KineticWord,
} from "../theme";
import manifest from "../audio-manifest.json";

export const Beat4DraftExtend: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat4;

  // Timeline extends from 33% -> 100% between frame 145 and 260
  const extendProgress = interpolate(frame, [145, 245], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const secCount = Math.round(
    interpolate(extendProgress, [0.22, 1], [5, 30])
  );

  const cardSpr = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  return (
    <AbsoluteFill>
      <CyberGrid accent={COLORS.emerald} />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={18}>
        <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={145}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={240}>
        <Audio src={staticFile("audio/sfx/chime.wav")} volume={0.6} />
      </Sequence>

      <CameraHUD label="PRO TIP // DRAFT & EXTEND" color={COLORS.emerald} />

      <AbsoluteFill
        style={{
          padding: "110px 110px 180px 110px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              color: COLORS.emerald,
              letterSpacing: 4,
              marginBottom: 12,
            }}
          >
            03 // CINEMA STUDIO WORKFLOW
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <KineticWord text="TEST DRAFT." delay={5} fontSize={92} color={COLORS.white} />
            <KineticWord
              text="THEN EXTEND."
              delay={18}
              fontSize={92}
              gradient={`linear-gradient(90deg, ${COLORS.emerald}, ${COLORS.cyan})`}
            />
          </div>
        </div>

        {/* Interactive-looking Timeline Card */}
        <div
          style={{
            backgroundColor: COLORS.surface,
            border: `1.5px solid ${COLORS.emerald}66`,
            borderRadius: 28,
            padding: "44px 48px",
            transform: `scale(${0.92 + 0.08 * cardSpr})`,
            opacity: cardSpr,
            boxShadow: `0 24px 80px ${COLORS.emerald}1A`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 32,
            }}
          >
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div
                style={{
                  padding: "10px 22px",
                  borderRadius: 12,
                  backgroundColor: frame < 145 ? `${COLORS.amber}2A` : `${COLORS.emerald}2A`,
                  border: `1px solid ${frame < 145 ? COLORS.amber : COLORS.emerald}`,
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: frame < 145 ? COLORS.amber : COLORS.emerald,
                }}
              >
                {frame < 145 ? "⚡ DRAFT MODE (LOW CREDITS)" : "🎬 1080P MASTER EXTENDED"}
              </div>
              <span style={{ fontFamily: FONT_BODY, fontSize: 24, color: COLORS.muted }}>
                Consistent lighting & motion
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 42,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              {secCount}s
            </div>
          </div>

          {/* Animated Timeline Track */}
          <div
            style={{
              height: 86,
              borderRadius: 18,
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              padding: 10,
              position: "relative",
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: `${extendProgress * 100}%`,
                height: "100%",
                borderRadius: 12,
                background: `linear-gradient(90deg, ${COLORS.emerald}, ${COLORS.cyan}, ${COLORS.indigo})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 24px",
                boxShadow: `0 0 32px ${COLORS.cyan}44`,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: COLORS.bg }}>
                SHOT 01
              </span>
              {extendProgress > 0.55 && (
                <span style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: COLORS.bg }}>
                  + EXTEND BACKWARD / FORWARD
                </span>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 22,
              fontFamily: FONT_MONO,
              fontSize: 20,
              color: COLORS.muted,
            }}
          >
            <span>00:00</span>
            <span>00:10</span>
            <span>00:20</span>
            <span style={{ color: COLORS.cyan }}>00:30 MULTI-SCENE</span>
          </div>
        </div>
      </AbsoluteFill>

      <CaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
