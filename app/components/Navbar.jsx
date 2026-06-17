"use client";
import Link from "next/link"; 

const navLink = [
    { label : "HOME" , href:"/" },
    { label : "ABOUT" , href: "/about"},
    { label : "SERVICES" , href:"/services" },
    { label : "PROJECTS" , href:"/projects"},
    { label : "NEWS" ,href:"/news" },
    { label : "CONTACT" ,href:"/contact" },
];
export default function Navbar() {
  return <nav>Navbar</nav>;
}