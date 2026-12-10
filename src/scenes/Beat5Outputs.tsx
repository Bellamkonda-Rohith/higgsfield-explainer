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

const OUTPUTS = [
  {
    title: "4K COMMERCIALS",
    sub: "Watermark-free, client-ready exports",
    badge: "1080P / 4K",
    color: COLORS.cyan,
    img: "images/hf-card-4.webp",
    delay: 55,
  },
  {
    title: "GENJUTSU ANIME",
    sub: "Video-to-video style & outfit swaps",
    badge: "STYLE TRANSFER",
    color: COLORS.magenta,
    img: "images/hf-card-1.webp",
    delay: 115,
  },
  {
    title: "LIPSYNC STUDIO",
    sub: "Frame-accurate dialogue & audio sync",
    badge: "AUDIO SYNC",
    color: COLORS.amber,
    img: "images/hf-card-2.webp",
    delay: 175,
  },
];

export const Beat5Outputs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat5;

  return (
    <AbsoluteFill>
      <CyberGrid accent={COLORS.magenta} />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/riser.wav")} volume={0.5} />
      </Sequence>
      {OUTPUTS.map((o) => (
        <Sequence key={o.title} from={o.delay}>
          <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.65} />
        </Sequence>
      ))}
      <Sequence from={40}>
        <Audio src={staticFile("audio/sfx/sub-drop.wav")} volume={0.55} />
      </Sequence>

      <CameraHUD label="PRODUCTION OUTPUTS" color={COLORS.magenta} />

      <AbsoluteFill
        style={{
          padding: "104px 100px 175px 100px",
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
              color: COLORS.magenta,
              letterSpacing: 4,
              marginBottom: 10,
            }}
          >
            04 // THE OUTPUTS
          </div>
          <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            <KineticWord text="STUDIO" delay={4} fontSize={86} color={COLORS.white} />
            <KineticWord
              text="DELIVERABLES."
              delay={14}
              fontSize={86}
              gradient={`linear-gradient(90deg, ${COLORS.magenta}, ${COLORS.amber})`}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 32,
            marginTop: 18,
          }}
        >
          {OUTPUTS.map((o) => {
            const spr = spring({
              frame: frame - o.delay,
              fps,
              config: { damping: 14, stiffness: 150 },
            });
            const y = interpolate(spr, [0, 1], [70, 0]);
            const scale = interpolate(spr, [0, 1], [0.9, 1]);
            const imgZoom = interpolate(frame, [o.delay, o.delay + 180], [1.0, 1.12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={o.title}
                style={{
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${o.color}77`,
                  borderRadius: 26,
                  overflow: "hidden",
                  transform: `translateY(${y}px) scale(${scale})`,
                  opacity: spr,
                  boxShadow: `0 24px 64px ${o.color}26`,
                }}
              >
                <div style={{ height: 320, overflow: "hidden", position: "relative" }}>
                  <Img
                    src={staticFile(o.img)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transform: `scale(${imgZoom})`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 18,
                      left: 18,
                      padding: "8px 16px",
                      borderRadius: 999,
                      backgroundColor: "rgba(5,6,10,0.8)",
                      border: `1px solid ${o.color}`,
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: o.color,
                    }}
                  >
                    {o.badge}
                  </div>
                </div>
                <div style={{ padding: "24px 28px 30px" }}>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 34,
                      fontWeight: 800,
                      color: COLORS.white,
                      marginBottom: 8,
                    }}
                  >
                    {o.title}
                  </div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: 22, color: COLORS.muted }}>
                    {o.sub}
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
