"use client";

import { useState } from "react";

import { calculateResult } from "@/utils/calculate";
import Display from "./DIsplay";
import CalcButton from "./CalcButton";

const buttons: string[] = [
  "7","8","9","/",
  "4","5","6","*",
  "1","2","3","-",
  "0",".","=","+"
];

export default function Calculator() {
  const [value, setValue] = useState<string>("");

  const handleClick = (val: string) => {
    setValue((prev) => prev + val);
  };

  const handleClear = () => setValue("");

  const handleEqual = () => {
    setValue(calculateResult(value));
  };

  return (
    <div style={styles.calculator}>
      <Display value={value} />

      <div style={styles.grid}>
        {buttons.map((btn) => (
          <CalcButton
            key={btn}
            label={btn}
            onClick={() =>
              btn === "=" ? handleEqual() : handleClick(btn)
            }
          />
        ))}
      </div>

      <CalcButton label="Clear" onClick={handleClear} type="clear" />
    </div>
  );
}

const styles = {
  calculator: {
    width: 260,
    padding: 20,
    borderRadius: 10,
    background: "#1e293b",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 10,
  },
};
