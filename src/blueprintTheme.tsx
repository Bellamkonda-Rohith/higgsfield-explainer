import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInstrumentSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: FONT_SANS } = loadPlusJakarta("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});
export const { fontFamily: FONT_SERIF_ITALIC } = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});
export const { fontFamily: FONT_MONO } = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const BP = {
  blueTop: "#1A56DB",
  blueMid: "#123EA8",
  blueDeep: "#0A1E5E",
  white: "#FFFFFF",
  navy: "#0F172A",
  slate: "#475569",
  emerald: "#10B981",
  amber: "#FACC15",
  coral: "#F97316",
};

export const BlueprintCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const gridShift = (frame * 0.6) % 64;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, ${BP.blueTop} 0%, ${BP.blueMid} 52%, ${BP.blueDeep} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Architectural square grid */}
      <div
        style={{
          position: "absolute",
          inset: -64,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          transform: `translateY(${gridShift}px)`,
        }}
      />
      {/* Diagonal soft light streak */}
      <div
        style={{
          position: "absolute",
          top: -300,
          left: "15%",
          width: 700,
          height: 1800,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
          transform: "rotate(-24deg)",
        }}
      />
    </AbsoluteFill>
  );
};

export const EditorialHeadline: React.FC<{
  parts: { text: string; italic?: boolean }[];
  delay?: number;
  fontSize?: number;
  blurPx?: number;
  scale?: number;
}> = ({ parts, delay = 0, fontSize = 86, blurPx = 0, scale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 170 },
  });
  const y = interpolate(spr, [0, 1], [36, 0]);
  const opacity = interpolate(spr, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        gap: "0 20px",
        transform: `translateY(${y}px) scale(${scale})`,
        opacity,
        filter: blurPx > 0.1 ? `blur(${blurPx}px)` : "none",
        textShadow: "0 8px 30px rgba(6, 18, 58, 0.35)",
      }}
    >
      {parts.map((p, i) => (
        <span
          key={i}
          style={{
            fontFamily: p.italic ? FONT_SERIF_ITALIC : FONT_SANS,
            fontStyle: p.italic ? "italic" : "normal",
            fontWeight: p.italic ? 400 : 800,
            fontSize: p.italic ? fontSize * 1.12 : fontSize,
            color: BP.white,
            letterSpacing: p.italic ? 0 : -2,
            lineHeight: 1.05,
          }}
        >
          {p.text}
        </span>
      ))}
    </div>
  );
};

export const BlueprintCaptionBar: React.FC<{
  text: string;
  audioDurationSec: number;
}> = ({ text, audioDurationSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  const totalAudioFrames = Math.max(1, Math.round(audioDurationSec * fps));
  const activeIdx = Math.min(
    words.length - 1,
    Math.floor((frame / totalAudioFrames) * words.length)
  );

  const chunkSize = 8;
  const chunkIndex = Math.floor(activeIdx / chunkSize);
  const visibleWords = words.slice(
    chunkIndex * chunkSize,
    (chunkIndex + 1) * chunkSize
  );
  const localActive = activeIdx - chunkIndex * chunkSize;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 44,
        left: 140,
        right: 140,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(10, 22, 66, 0.88)",
          border: "1.5px solid rgba(255,255,255,0.22)",
          borderRadius: 999,
          padding: "12px 30px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "6px 12px",
          boxShadow: "0 16px 36px rgba(4, 10, 36, 0.45)",
        }}
      >
        {visibleWords.map((w, i) => {
          const isCurrent = i === localActive;
          return (
            <span
              key={`${chunkIndex}-${i}`}
              style={{
                fontFamily: FONT_SANS,
                fontWeight: isCurrent ? 800 : 500,
                fontSize: 30,
                color: isCurrent
                  ? BP.amber
                  : i < localActive
                  ? BP.white
                  : "rgba(255,255,255,0.6)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
