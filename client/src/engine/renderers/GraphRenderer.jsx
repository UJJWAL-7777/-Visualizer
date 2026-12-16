import Node3D from '../primitives/Node3D';
import Edge3D from '../primitives/Edge3D';

export default function GraphRenderer({ step }) {
  const nodes = step?.state?.nodes || [];
  const edges = step?.state?.edges || [];
  const visitedIds = step?.state?.visitedIds || [];
  const activeIds = step?.activeIds || [];
  const activeEdgeIds = step?.secondaryIds || [];

  const positions = new Map(
    nodes.map((n, idx) => {
      if (typeof n.x === 'number' && typeof n.y === 'number') {
        return [n.id, [n.x, n.y, n.z || 0]];
      }
      const angle = (idx / Math.max(1, nodes.length)) * Math.PI * 2;
      return [n.id, [Math.cos(angle) * 2.6, Math.sin(angle) * 1.8, 0]];
    })
  );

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
            label={node.label ?? node.id}
            subLabel={node.subLabel || ''}
            state={nodeState}
            radius={0.36}
          />
        );
      })}

      {edges.map((edge) => {
        const start = positions.get(edge.from);
        const end = positions.get(edge.to);
        if (!start || !end) return null;
        const edgeId = edge.id || `${edge.from}-${edge.to}`;
        const isEdgeActive = activeEdgeIds.includes(edgeId) || edge.active;

        return (
          <Edge3D
            key={edgeId}
            start={start}
            end={end}
            directed={Boolean(edge.directed)}
            weight={edge.weight}
            state={isEdgeActive ? step.type : 'default'}
          />
        );
      })}
    </group>
  );
}
