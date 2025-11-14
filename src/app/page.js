"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [person] = useState({
    fullName: "Kenneth Edema",
    bio: "Software developer passionate about React, Next.js and Design.",
    profession: "Software developer",
  });

  const [shows, setShows] = useState(false);
  const [timeSinceMount, setTimeSinceMount] = useState(0);

  // Lifecylce equivalent (componentDidMount + setInterval)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSinceMount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer); //cleanup like componentWillUnmount
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Profile Toggle</h1>

      {/* Toggle Button */}
      <button
        onClick={() => setShows(!shows)}
        className="mb-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
      >
        {shows ? "Hide Profile" : "Show Profile"}
      </button>

      {/* Conditional Rendering */}
      {shows && (
        <div className="bg-gray-200 shadow-lg rounded-lg p-6 text-center w-80">
          <h2 className="font-bold text-xl">{person.fullName}</h2>

          <p className="text-gray-600">{person.profession}</p>

          <p className="mt-2 text-gray-700">{person.bio}</p>
        </div>
      )}

      {/* Time since component mounted */}
      <p className="mt-6 text-gray-700">
        Component mounted {timeSinceMount} second(s) ago.
      </p>
    </main>
  );
}
