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
} from "../blueprintTheme";
import manifest from "../audio-manifest-30s.json";

const CARDS = [
  "images/hf-card-1.webp",
  "images/hf-card-2.webp",
  "images/hf-card-3.webp",
  "images/hf-card-4.webp",
  "images/hero-cinema.jpg",
  "images/hf-card-2.webp",
  "images/hf-card-4.webp",
  "images/hf-card-1.webp",
  "images/hero-cinema.jpg",
  "images/hf-card-3.webp",
  "images/hf-card-1.webp",
  "images/hf-card-4.webp",
];

export const Shot1Grid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat1;

  // At frame 62, headline blurs out with depth-of-field as 3x4 card grid expands forward
  const expandSpr = spring({
    frame: frame - 62,
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  const blurPx = interpolate(expandSpr, [0, 1], [0, 8]);
  const titleScale = interpolate(expandSpr, [0, 1], [1, 0.88]);
  const gridScale = interpolate(expandSpr, [0, 1], [0.55, 1]);
  const gridOpacity = interpolate(expandSpr, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Initial 5-card cross cluster before frame 62
  const crossOpacity = interpolate(frame, [58, 72], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlueprintCanvas />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/sub-drop.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={60}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={70}>
        <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.6} />
      </Sequence>

      {/* Background / Depth-Blurred Headline */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 220,
        }}
      >
        <EditorialHeadline
          parts={[
            { text: "Every single" },
            { text: "prompt", italic: true },
          ]}
          delay={4}
          fontSize={96}
          blurPx={blurPx}
          scale={titleScale}
        />
      </AbsoluteFill>

      {/* Phase 1: 5-Card Cross Cluster */}
      {crossOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 150,
            opacity: crossOpacity,
          }}
        >
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            {[0, 1, 2, 3, 4].map((idx) => {
              const s = spring({
                frame: frame - idx * 5,
                fps,
                config: { damping: 14, stiffness: 170 },
              });
              const offsetY = idx === 2 ? -24 : idx % 2 === 0 ? 18 : -8;
              return (
                <div
                  key={idx}
                  style={{
                    width: 210,
                    height: 150,
                    borderRadius: 18,
                    border: `4px solid ${BP.white}`,
                    overflow: "hidden",
                    backgroundColor: BP.white,
                    boxShadow: "0 20px 50px rgba(4, 10, 36, 0.45)",
                    transform: `translateY(${offsetY}px) scale(${s})`,
                  }}
                >
                  <Img
                    src={staticFile(CARDS[idx])}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2: Expanding 3x4 SaaS Card Matrix */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "130px 140px 110px",
          opacity: gridOpacity,
          transform: `scale(${gridScale})`,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 22,
            width: "100%",
          }}
        >
          {CARDS.map((img, i) => (
            <div
              key={i}
              style={{
                height: 200,
                borderRadius: 20,
                border: `4px solid ${BP.white}`,
                overflow: "hidden",
                backgroundColor: BP.white,
                boxShadow: "0 18px 45px rgba(4, 10, 36, 0.4)",
                position: "relative",
              }}
            >
              <Img
                src={staticFile(img)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 12,
                  padding: "4px 10px",
                  borderRadius: 999,
                  backgroundColor: "rgba(15, 23, 42, 0.85)",
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  color: BP.amber,
                }}
              >
                DRIFT #{i + 1}
              </div>
            </div>
          ))}
        </div>
      </AbsoluteFill>

      <BlueprintCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
