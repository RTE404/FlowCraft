import { BaseNode } from "./BaseNode";
import { Position } from "reactflow";

export const FilterNode = ({ id }) => {
  return (
    <BaseNode
      title="Filter"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <div>Filters incoming data.</div>
    </BaseNode>
  );
};