import React, { useCallback, useRef, useState } from 'react';
import Scene, { type SceneHandle } from './Scene';
import { ringBells } from '../lib/bellSound';

const PlateScene: React.FC = () => {
  const scene = useRef<SceneHandle>(null);
  const [live, setLive] = useState(false);
  const ring = useCallback(() => { ringBells(); scene.current?.ring(); }, []);
  return (
    <div className="brass-stage">
      <Scene kind="brass" handle={scene} onLive={setLive} onBellTap={ring}>
        <picture>
          <source media="(max-width: 860px)" srcSet="/images/3d/brass-phone.webp" />
          <img src="/images/3d/brass.webp" width={1600} height={900} loading="lazy" alt="Two cuffs of brass ankle bells standing on a brass plate" />
        </picture>
      </Scene>
      <div className="btns brass-do">
        <button className="btn btn-sea" onClick={ring}>Ring the bells</button>
        {live && <button className="btn btn-line" onClick={() => scene.current?.turn(5)}>Spin the plate</button>}
      </div>
    </div>
  );
};
export default PlateScene;
