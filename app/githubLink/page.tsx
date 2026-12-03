"use client";

import Link from "next/link";
import { useState } from "react";


export default function Page() {
    return (
     <>
        <h1>Github Repo</h1>
        <p>Here's a link to my github repo</p>
        <Link href="https://github.com/Jaret-Johnson/NextJS">My github repo</Link>        
    </>
);
}