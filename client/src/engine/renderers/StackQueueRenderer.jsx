import Node3D from '../primitives/Node3D';
import Pointer3D from '../primitives/Pointer3D';

export default function StackQueueRenderer({ step }) {
  const items = step?.state?.items || [];
  const mode = step?.state?.mode || 'stack'; // 'stack' | 'queue'
  const activeIds = step?.activeIds || [];
  const pointers = step?.pointers || {};

  return (
    <group>
      {items.map((item, idx) => {
        const pos =
          mode === 'stack'
            ? [0, idx * 0.82 - 1.0, 0]
            : [idx * 1.1 - ((items.length - 1) * 1.1) / 2, 0, 0];

        const isActive = activeIds.includes(idx);
        return (
          <Node3D
            key={`${idx}-${item}`}
            position={pos}
            label={item}
            subLabel={mode === 'stack' ? (idx === items.length - 1 ? 'top' : '') : `[${idx}]`}
            shape="box"
            radius={0.38}
            state={isActive ? step.type : 'default'}
          />
        );
      })}

      {Object.entries(pointers).map(([label, idx], pIdx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= items.length) return null;
        const pos =
          mode === 'stack'
            ? [1.15, idx * 0.82 - 1.0, 0]
            : [idx * 1.1 - ((items.length - 1) * 1.1) / 2, 1.05, 0];
        return (
          <Pointer3D
            key={label}
            position={pos}
            label={label}
            color={pIdx === 0 ? '#38bdf8' : '#a855f7'}
          />
        );
      })}
    </group>
  );
}
