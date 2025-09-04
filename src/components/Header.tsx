"use client";

export default function Header() {
  return (
    <header className="bg-white/5 backdrop-blur-lg border-b border-white/10 p-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-300 mt-1">Welcome to your workspace</p>
      </div>
    </header>
  );
}