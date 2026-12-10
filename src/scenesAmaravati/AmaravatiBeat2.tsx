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
  GTPillCallout,
  GTShortCaptionBar,
  GTWatermark,
  GT_MONO,
  GT_SANS,
} from "../gtTheme";
import manifest from "../audio-manifest-amaravati.json";

export const AmaravatiBeat2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat2;

  const panX = interpolate(frame, [0, beat.durationFrames], [-25, 25]);
  const cardSpr = spring({
    frame: frame - 75,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: GT.dark }}>
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx-pro/whoosh.ogg")} volume={0.65} />
      </Sequence>
      <Sequence from={75}>
        <Audio src={staticFile("audio/sfx-pro/pop.ogg")} volume={0.7} />
      </Sequence>

      <Img
        src={staticFile("images/amaravati-satellite.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(1.12) translateX(${panX}px)`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,17,32,0.65) 0%, transparent 30%, transparent 65%, rgba(11,17,32,0.78) 100%)",
        }}
      />

      {/* Multi-Zone GIS Highlight */}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <polygon
          points="180,820 520,760 640,1080 260,1180"
          fill="rgba(250, 204, 21, 0.25)"
          stroke={GT.amber}
          strokeWidth="4"
        />
        <polygon
          points="540,760 900,830 850,1190 650,1080"
          fill="rgba(255, 107, 0, 0.25)"
          stroke={GT.orange}
          strokeWidth="4"
        />
      </svg>

      <GTWatermark />
      <GTHeroStat
        topLabel="34,000+ ACRES"
        subLabel="29 VILLAGES · LAND POOLING SCHEME"
        delay={6}
      />

      <GTPillCallout
        label="29 VILLAGES"
        x={280}
        y={700}
        dotX={360}
        dotY={890}
        delay={25}
      />
      <GTPillCallout
        label="VOLUNTARY POOLING"
        x={770}
        y={720}
        dotX={730}
        dotY={920}
        delay={50}
      />

      {/* Floating Info Pill Card */}
      <div
        style={{
          position: "absolute",
          top: 1210,
          left: 110,
          right: 110,
          backgroundColor: "rgba(255,255,255,0.96)",
          borderRadius: 24,
          padding: "24px 32px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
          transform: `translateY(${interpolate(cardSpr, [0, 1], [40, 0])}px) scale(${0.92 + 0.08 * cardSpr})`,
          opacity: cardSpr,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: GT_MONO, fontSize: 20, color: GT.orange, fontWeight: 700 }}>
            FARMER RETURN MODEL
          </div>
          <div style={{ fontFamily: GT_SANS, fontSize: 32, color: GT.dark, fontWeight: 800 }}>
            Developed Plots + Annuity
          </div>
        </div>
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: GT.emerald,
            fontFamily: GT_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: GT.white,
          }}
        >
          2015 LPS
        </div>
      </div>

      <GTShortCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
