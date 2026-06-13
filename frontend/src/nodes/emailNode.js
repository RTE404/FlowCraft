import { BaseNode } from "./BaseNode";
import { Position } from "reactflow";

export const EmailNode = ({ id }) => {
  return (
    <BaseNode
      title="Email"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-body`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-sent`,
        },
      ]}
    >
      <div>Sends an email.</div>
    </BaseNode>
  );
};