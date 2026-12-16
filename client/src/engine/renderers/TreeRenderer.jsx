import Node3D from '../primitives/Node3D';
import Edge3D from '../primitives/Edge3D';

function computeTreeLayout(nodes) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const positions = new Map();
  if (nodes.length === 0) return positions;

  const hasCoords = nodes.every((n) => typeof n.x === 'number' && typeof n.y === 'number');
  if (hasCoords) {
    nodes.forEach((n) => positions.set(n.id, [n.x, n.y, n.z || 0]));
    return positions;
  }

  const root = nodes[0];
  function place(nodeId, depth, x, spread) {
    const node = byId.get(nodeId);
    if (!node || positions.has(nodeId)) return;
    positions.set(nodeId, [x, 1.8 - depth * 1.15, 0]);
    if (node.leftId) place(node.leftId, depth + 1, x - spread, spread * 0.56);
    if (node.rightId) place(node.rightId, depth + 1, x + spread, spread * 0.56);
  }
  place(root.id, 0, 0, 2.4);
  return positions;
}

export default function TreeRenderer({ step }) {
  const nodes = step?.state?.nodes || [];
  const activeIds = step?.activeIds || [];
  const visitedIds = step?.state?.visitedIds || [];
  const positions = computeTreeLayout(nodes);

  return (
    <group>
      {nodes.map((node) => {
        const pos = positions.get(node.id) || [0, 0, 0];
        let nodeState = 'default';
        if (activeIds.includes(node.id)) nodeState = step.type;
        else if (visitedIds.includes(node.id)) nodeState = 'visit';

        return (
          <Node3D
            key={node.id}
            position={pos}
            label={node.value}
            subLabel={node.subLabel || ''}
            state={nodeState}
            radius={0.35}
          />
        );
      })}

      {nodes.map((node) => {
        const start = positions.get(node.id);
        if (!start) return null;
        return [node.leftId, node.rightId].map((childId) => {
          if (!childId || !positions.has(childId)) return null;
          const end = positions.get(childId);
          const edgeActive = activeIds.includes(node.id) && activeIds.includes(childId);
          return (
            <Edge3D
              key={`tree-edge-${node.id}-${childId}`}
              start={start}
              end={end}
              state={edgeActive ? step.type : 'default'}
            />
          );
        });
      })}
    </group>
  );
}
