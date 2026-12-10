import { useCounter } from "@/hooks/useCounter";
import { useMemo } from "react";

const headyStuff = (iterationNumber: number) => {
  console.time("Heavy_Stuff_Started");

  for (let index = 0; index < iterationNumber; index++) {
    console.log("GO...");
  }

  console.timeEnd("Heavy_Stuff_Started");
  return `${iterationNumber} iteraciones realizadas.`;
};

export const MemoCounter = () => {
  const { counter, increment } = useCounter(40_000);
  const { counter: counter2, increment: increment2 } = useCounter(10);

  const myHeavyValue = useMemo(() => headyStuff(counter), [counter]);

  return (
    <div className="bg-gradient flex flex-col gap-4">
      <h1>Memo - useMemo - {myHeavyValue}</h1>
      <h4>Counter 1: {counter}</h4>
      <h4>Counter 2: {counter2}</h4>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md"
        onClick={increment}
      >
        +1
      </button>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md"
        onClick={increment2}
      >
        +1 c2
      </button>
    </div>
  );
};
