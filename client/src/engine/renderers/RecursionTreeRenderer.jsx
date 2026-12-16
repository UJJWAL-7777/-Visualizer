import Node3D from '../primitives/Node3D';
import Edge3D from '../primitives/Edge3D';

export default function RecursionTreeRenderer({ step }) {
  const calls = step?.state?.calls || [];
  const activeIds = step?.activeIds || [];

  const childrenMap = new Map();
  calls.forEach((c) => {
    const pid = c.parentId || '__root__';
    if (!childrenMap.has(pid)) childrenMap.set(pid, []);
    childrenMap.get(pid).push(c);
  });

  const positions = new Map();
  const roots = childrenMap.get('__root__') || [];

  function layout(node, depth, x, spread) {
    positions.set(node.id, [x, 1.9 - depth * 1.15, 0]);
    const kids = childrenMap.get(node.id) || [];
    const stepX = kids.length > 1 ? (spread * 2) / (kids.length - 1) : 0;
    kids.forEach((kid, idx) => {
      const childX = kids.length === 1 ? x : x - spread + idx * stepX;
      layout(kid, depth + 1, childX, Math.max(0.75, spread * 0.52));
    });
  }

  roots.forEach((root, idx) => layout(root, 0, idx * 3, 2.2));

  return (
    <group>
      {calls.map((call) => {
        const pos = positions.get(call.id) || [0, 0, 0];
        let state = call.status || 'default';
        if (activeIds.includes(call.id)) state = step.type;

        return (
          <Node3D
            key={call.id}
            position={pos}
            label={call.label}
            subLabel={call.result !== undefined ? `= ${call.result}` : ''}
            state={state}
            shape="box"
            radius={0.38}
          />
        );
      })}

      {calls.map((call) => {
        if (!call.parentId || !positions.has(call.parentId)) return null;
        const start = positions.get(call.parentId);
        const end = positions.get(call.id);
        const edgeActive = activeIds.includes(call.id);
        return (
          <Edge3D
            key={`rec-edge-${call.parentId}-${call.id}`}
            start={start}
            end={end}
            directed
            state={edgeActive ? step.type : 'default'}
          />
        );
      })}
    </group>
  );
}
