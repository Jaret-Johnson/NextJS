"use client";

import Link from "next/link";
import { useState } from "react";

function CountButton({step, color}) {
    const [count, setCount] = useState(0);
    const increment = () => setCount(c => (c + step > 10 ? 0 : c + step));
    return (
        <>
        <button onClick={increment} style={{ backgroundColor: color }}>
            +{step}: {count}
        </button>
        <div>{count}</div>
        </>
    );
}

export default function Page() {
    return (
     <>
        <h1>JSX: The Process</h1>
        <hr/>
        <Counter step={1} color="lightblue" />
        <Counter step={2} color="lightgreen" />
    </>
);
}