import { Handle } from "reactflow";

export const BaseNode = ({
  title,
  children,
  handles = [],
  style = {},
}) => {
  return (
    <div
      style={{
  width: 220,
  minHeight: 100,
  border: "1px solid #d1d5db",
  borderRadius: 12,
  background: "#ffffff",
  padding: 12,
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: 8,
  ...style,
}}
    >
      {/* Render all handles */}
      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}

      {/* Title */}
      <div
  style={{
    fontWeight: 600,
    fontSize: 16,
    marginBottom: 6,
  }}
>
  {title}
</div>

      {/* Custom content */}
      <div>
        {children}
      </div>
    </div>
  );
};