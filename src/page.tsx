"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-4xl font-extrabold mb-4 text-green-600">
        🍍 Welcome to Fruitopia!
      </h1>
      <p className="text-gray-700 mb-6 text-center max-w-md">
        Explore the freshest fruits in our database. Add new fruits, and watch
        your list grow in real-time with our Flutter + Next.js powered app!
      </p>
      <Link
        href="/fruits"
        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
      >
        Go to Fruits Page
      </Link>
    </main>
  );
}