const SNOWFLAKES = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 4.3 + (index % 3) * 2) % 98}%`,
  size: 10 + (index % 4) * 4,
  duration: 7 + (index % 5) * 2.2,
  delay: -((index * 1.3) % 9),
  opacity: 0.45 + (index % 4) * 0.14
}));

function Snowfall({ enabled }) {
  if (!enabled) return null;

  return (
    <div className="snowfall" aria-hidden="true">
      {SNOWFLAKES.map(flake => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
export default Snowfall;
