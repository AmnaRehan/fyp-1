export default function Logo({ size = 28, color = "#FF8A00" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round">
      <path d="M4 12v4M9 8v12M14 3v22M19 8v12M24 12v4" />
    </svg>
  );
}
