export default function Logo({ size = 56, variant = "default", className = "" }) {
  const onDark = variant === "light";
  return (
    <span
      className={`inline-flex items-center ${className}`}
      aria-label="Bee Associates home"
      style={{ lineHeight: 0 }}
    >
      <img
        src={`${import.meta.env.BASE_URL}bee-logo.png`}
        alt="Bee Associates logo"
        width={Math.round(size * 2.4)}
        height={size}
        style={{
          height: size,
          width: "auto",
          maxWidth: "100%",
          display: "block",
          objectFit: "contain",
          filter: onDark
            ? "drop-shadow(0 2px 10px rgba(0,0,0,0.35)) brightness(1.08) saturate(1.05)"
            : "drop-shadow(0 1px 1px rgba(15,23,42,0.08))",
        }}
        decoding="async"
      />
    </span>
  );
}
