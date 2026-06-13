import { BaseNode } from "./BaseNode";
import { Position } from "reactflow";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      title="Math"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-a`,
          style: { top: "35%" },
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-b`,
          style: { top: "70%" },
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-result`,
        },
      ]}
    >
      <div>Performs calculations.</div>
    </BaseNode>
  );
};