import { BaseNode } from "./BaseNode";
import { Position } from "reactflow";

export const ApiNode = ({ id }) => {
  return (
    <BaseNode
      title="API"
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
      <div>Calls an external API.</div>
    </BaseNode>
  );
};