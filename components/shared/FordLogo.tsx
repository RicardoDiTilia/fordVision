interface Props {
  width?: number;
  className?: string;
}

export default function FordLogo({ width = 250, className = "" }: Props) {
  const height = Math.round(width * 0.36);
  return (
    <img
      src="/ford-logo.svg"
      width={width}
      height={height}
      alt="Ford"
      className={className}
      style={{
        filter:
          "drop-shadow(0 0 24px rgba(0, 104, 214, 0.55)) drop-shadow(0 0 8px rgba(0, 104, 214, 0.3))",
      }}
    />
  );
}
