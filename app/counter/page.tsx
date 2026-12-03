"use client";

import Link from "next/link";
import { useState } from "react";

function CountButton() {
    const [count, setCount] = useState(0);
    return (
        <>
        <button onClick={() => setCount((previous) => previous + 1)}>
            +1: {count}
        </button>
        </>
    );
}

export default function Page() {
    return (
     <>
        <h1>JSX: The Process</h1>
        <hr/>
        <CountButton  />
        <CountButton />
        <CountButton />     
        <ul>
            <li>JSX looks like HTML.</li>
            <li>That gets transpiled into JavaScript</li>
            <li>That creates React elements (JS objects)</li>
            <li>That ReactDOM uses to create/update DOM nodes.</li>
            <li>That the browser displays as HTML elements</li>
        </ul>
    </>
);
}