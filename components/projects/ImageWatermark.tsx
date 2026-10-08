/** Visible in screenshots without intercepting clicks on the project card. */
export function ImageWatermark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-10 size-full select-none"
    >
      <g
        transform="rotate(-25 300 200)"
        fill="white"
        fillOpacity="0.4"
        stroke="black"
        strokeOpacity="0.25"
        strokeWidth="1"
        paintOrder="stroke"
        fontFamily="Arial, sans-serif"
        fontSize="28"
        fontWeight="700"
        letterSpacing="4"
        textAnchor="middle"
      >
        {[-60, 70, 200, 330, 460].flatMap((y) =>
          [-60, 120, 300, 480, 660].map((x) => (
            <text key={`${x}-${y}`} x={x} y={y}>
              SRCL
            </text>
          ))
        )}
      </g>
    </svg>
  );
}
