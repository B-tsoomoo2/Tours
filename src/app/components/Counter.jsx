"use client";
import { useState } from "react";

export default function Home() {
  const [num, setNum] = useState(0);

  const increment = () => {
    setNum(num + 1);
  };
  const decrease = () => {
    setNum(num - 1);
  };
  const reset = () => {
    setNum(0);
  };
  return (
    <div className="ml-20">
      <button className="bg-red-500 text-3xl italic flex " onClick={increment}>
        num +
      </button>
      <button
        className="bg-yellow-500 text-3xl italic flex "
        onClick={decrease}
      >
        num -
      </button>
      <button className="bg-black-500 text-3xl italic flex" onClick={reset}>
        num =
      </button>
      <h1>{num}</h1>
    </div>
  );
}
