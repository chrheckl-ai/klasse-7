import { Composition, Folder } from "remotion";
import { DetailScene } from "./DetailScene";
import { DETAIL_LEN, Intro, OUTRO_LEN, TRANSITION } from "./Intro";
import { OutroScene } from "./OutroScene";
import { FPS, H, W } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Intro"
        component={Intro}
        durationInFrames={DETAIL_LEN + OUTRO_LEN - TRANSITION}
        fps={FPS}
        width={W}
        height={H}
      />
      <Folder name="Szenen">
        <Composition id="WoIstDas" component={DetailScene} durationInFrames={DETAIL_LEN} fps={FPS} width={W} height={H} />
        <Composition id="Abschluss" component={OutroScene} durationInFrames={OUTRO_LEN} fps={FPS} width={W} height={H} />
      </Folder>
    </>
  );
};
