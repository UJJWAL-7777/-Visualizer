import Node3D from '../primitives/Node3D';
import Pointer3D from '../primitives/Pointer3D';

export default function ArrayRenderer({ step }) {
  const array = step?.state?.array || [];
  const eliminated = step?.state?.eliminated || [];
  const foundIndex = step?.state?.foundIndex ?? -1;
  const activeIds = step?.activeIds || [];
  const pointers = step?.pointers || {};
  const spacing = 1.05;
  const offset = ((array.length - 1) * spacing) / 2;

  return (
    <group>
      {array.map((val, idx) => {
        const x = idx * spacing - offset;
        let nodeState = 'default';
        if (idx === foundIndex) nodeState = 'found';
        else if (activeIds.includes(idx)) nodeState = step.type;

        return (
          <Node3D
            key={`${idx}`}
            position={[x, 0, 0]}
            label={val}
            subLabel={`[${idx}]`}
            shape="box"
            radius={0.42}
            state={nodeState}
            dimmed={eliminated.includes(idx)}
          />
        );
      })}

      {Object.entries(pointers).map(([label, idx], pIdx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= array.length) return null;
        const x = idx * spacing - offset;
        return (
          <Pointer3D
            key={label}
            position={[x, 1.05 + (pIdx % 2) * 0.45, 0]}
            label={label}
            color={pIdx === 0 ? '#38bdf8' : pIdx === 1 ? '#a855f7' : '#10b981'}
          />
        );
      })}
    </group>
  );
}
