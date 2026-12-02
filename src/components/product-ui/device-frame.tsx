import type { ReactNode } from "react";

export function DeviceFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`product-demo ${className}`}>
      <div className="device-frame">
        <div className="device-frame-sheen" aria-hidden />
        <div className="device-frame-screen">{children}</div>
      </div>
    </div>
  );
}
