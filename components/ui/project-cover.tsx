const palettes = [
  { bg: "#0c1220", ink: "#d7e1ff", line: "#2c4db8" },
  { bg: "#14261c", ink: "#d7ffe8", line: "#1f8a62" },
  { bg: "#1c140c", ink: "#ffe7cf", line: "#c47a32" },
  { bg: "#101828", ink: "#e7e9ff", line: "#6d74d6" },
  { bg: "#241018", ink: "#ffd9e4", line: "#c44b73" },
  { bg: "#101820", ink: "#d5f4ff", line: "#2a8eab" },
  { bg: "#1a1408", ink: "#fff0c9", line: "#c6a15a" },
  { bg: "#0e1a22", ink: "#d9f6f2", line: "#2f8f86" },
  { bg: "#16141f", ink: "#ece7ff", line: "#7a6ad4" },
  { bg: "#12151c", ink: "#e8edf5", line: "#8aa0c2" },
];

export function ProjectCover({
  name,
  tone,
  variant = 0,
}: {
  name: string;
  tone: number;
  variant?: number;
}) {
  const palette = palettes[tone % palettes.length];
  const shift = variant * 28;

  return (
    <svg
      viewBox="0 0 800 520"
      role="img"
      aria-label={`${name} placeholder visual. Replace with project imagery.`}
      className="h-full w-full"
    >
      <rect width="800" height="520" fill={palette.bg} />
      <g fill="none" stroke={palette.line} strokeWidth="1.25" opacity="0.9">
        <circle cx={180 + shift} cy="150" r="90" />
        <circle cx={180 + shift} cy="150" r="150" />
        <path d={`M40 ${360 - shift / 4} H760`} />
        <path d={`M${520 - shift} 40 V480`} />
        <rect x={430 + (shift % 40)} y="180" width="220" height="140" rx="16" />
      </g>
      <text
        x="48"
        y="78"
        fill={palette.ink}
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="22"
        letterSpacing="0.08em"
      >
        PROMPTIS
      </text>
      <text
        x="48"
        y="460"
        fill={palette.ink}
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="28"
      >
        {name}
      </text>
    </svg>
  );
}
