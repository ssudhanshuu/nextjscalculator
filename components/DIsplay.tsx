interface DisplayProps {
  value: string;
}

export default function Display({ value }: DisplayProps) {
  return (
    <input
      type="text"
      value={value}
      readOnly
      style={styles.input}
    />
  );
}

const styles = {
  input: {
    width: "100%",
    height: 50,
    marginBottom: 10,
    fontSize: 22,
    textAlign: "right" as const,
    paddingRight: 10,
  },
};
