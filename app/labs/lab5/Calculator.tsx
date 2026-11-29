"use client";

import { useState } from "react";

const input = "mx-1 w-24 rounded border border-neutral-300 px-2 py-1";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [output, setOutput] = useState("");
  const symbols: Record<string, string> = {
    add: "+",
    subtract: "-",
    multiply: "×",
    divide: "÷",
  };
  const calculate = async (op: string) => {
    const response = await fetch(
      `/api/lab5/calculator?a=${a}&b=${b}&operation=${op}`,
    );
    const data = await response.json();
    if (!response.ok) {
      setOutput(data.error);
      return;
    }
    setOutput(`${data.a} ${symbols[op]} ${data.b} = ${data.result}`);
  };
  return (
    <div id="wd-next-calculator">
      <h3>Calculator (Next.js Web API)</h3>
      <label>
        A:
        <input
          id="wd-next-calculator-a"
          className={input}
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
      </label>
      <label>
        B:
        <input
          id="wd-next-calculator-b"
          className={input}
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </label>
      <label>
        Operation:
        <select
          id="wd-next-calculator-operation"
          className={input}
          value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </label>
      <button
        type="button"
        id="wd-next-calculator-calculate"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={() => calculate(operation)}
      >
        Calculate
      </button>
      <input
        id="wd-next-calculator-output"
        className="ms-2 rounded border border-neutral-300 px-2 py-1"
        readOnly
        value={output}
      />
      <hr />
    </div>
  );
}
