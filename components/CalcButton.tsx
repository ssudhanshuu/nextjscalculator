interface ButtonProps {
  label: string;
  onClick: () => void;
  type?: "clear";
}
export default function CalcButton({
  label,
  onClick,
  type,
}: ButtonProps) {
    return (
    <button
      onClick={onClick}
      style={{
        ...styles.button,
        background: type === "clear" ? "#ef4444" : "#e5e7eb",
        color: type === "clear" ? "white" : "black",
      }}
    >
      {label}
    </button>
  );
}
const styles = {
  button: {
    height: 45,
    fontSize: 18,
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
};
