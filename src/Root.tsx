import { Composition } from "remotion";
import {
  Higgsfield30s,
  TOTAL_30S_FRAMES,
} from "./Higgsfield30s";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
