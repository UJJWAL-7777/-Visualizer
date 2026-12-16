import Node3D from '../primitives/Node3D';
import Edge3D from '../primitives/Edge3D';
import Pointer3D from '../primitives/Pointer3D';

export default function LinkedListRenderer({ step }) {
  const nodes = step?.state?.nodes || [];
  const activeIds = step?.activeIds || [];
  const pointers = step?.pointers || {};
  const spacing = 1.65;
  const offset = ((nodes.length - 1) * spacing) / 2;

  const positions = new Map();
  nodes.forEach((node, idx) => {
    positions.set(node.id, [idx * spacing - offset, 0, 0]);
  });

  return (
    <group>
      {nodes.map((node) => {
        const pos = positions.get(node.id);
        const isActive = activeIds.includes(node.id);
        return (
          <Node3D
            key={node.id}
            position={pos}
            label={node.value}
            subLabel={node.subLabel || ''}
            shape="box"
            radius={0.42}
            state={isActive ? step.type : 'default'}
          />
        );
      })}

      {nodes.map((node) => {
        if (!node.nextId || !positions.has(node.nextId)) return null;
        const start = positions.get(node.id);
        const end = positions.get(node.nextId);
        const edgeActive = activeIds.includes(node.id) && activeIds.includes(node.nextId);
        return (
          <Edge3D
            key={`edge-${node.id}-${node.nextId}`}
            start={start}
            end={end}
            directed
            state={edgeActive ? step.type : 'default'}
          />
        );
      })}

      {Object.entries(pointers).map(([label, targetId], pIdx) => {
        const pos = positions.get(targetId);
        if (!pos) return null;
        return (
          <Pointer3D
            key={label}
            position={[pos[0], 1.15 + (pIdx % 2) * 0.42, 0]}
            label={label}
            color={pIdx === 0 ? '#38bdf8' : '#a855f7'}
          />
        );
      })}
    </group>
  );
}
