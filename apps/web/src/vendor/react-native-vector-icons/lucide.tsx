import type { CSSProperties, ReactNode, SVGProps } from "react";

type LucideIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  color?: string;
  name: string;
  size?: number;
  style?: CSSProperties;
};

const iconPaths: Record<string, ReactNode> = {
  house: (
    <>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 8.83V21h14V8.83" />
    </>
  ),
};

export default function LucideIcon({
  color = "currentColor",
  name,
  size = 24,
  strokeWidth = 2,
  ...props
}: LucideIconProps) {
  const icon = iconPaths[name] ?? null;

  return (
    <svg
      aria-hidden={props["aria-label"] ? undefined : true}
      fill="none"
      height={size}
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      {icon}
    </svg>
  );
}
