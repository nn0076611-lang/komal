"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-xl font-bold text-green-600">NatureLensX</h1>

      <div className="flex gap-6">
        <Link href="/">Gallery</Link>
        <Link href="/about">Photographer</Link>
        <Link href="/contact">Hire</Link>
      </div>
    </nav>
  );
}