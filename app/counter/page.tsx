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
        <p>Here's a link to my github repo</p>
        <Link href="https://github.com/Jaret-Johnson/NextJS">My github repo</Link>        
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