import { Composition } from "remotion";
import { Higgsfield30s, TOTAL_30S_FRAMES } from "./Higgsfield30s";
import { AmaravatiShort, AMARAVATI_TOTAL_FRAMES } from "./AmaravatiShort";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AmaravatiShort"
        component={AmaravatiShort}
        durationInFrames={AMARAVATI_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HiggsfieldExplainer"
        component={Higgsfield30s}
        durationInFrames={TOTAL_30S_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
