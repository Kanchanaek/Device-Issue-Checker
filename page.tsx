"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

 
  const deviceColors: Record<string, string> = {
    android: "bg-red-500 hover:bg-green-600",
    iphone: "bg-gray-500 hover:bg-gray-600",
    laptop: "bg-orange-500 hover:bg-orange-600",
  };

  return (
    <div className="min-h-screen bg-gradient-to-center from-red-100 to-green-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-8 text-center">
        Device Issue Checker
      </h1>

      <div className="flex gap-6 justify-center">
        {["android", "iphone", "laptop"].map((device) => (
          <button
            key={device}
            onClick={() => router.push(`/diagnosis/${device}`)}
            className={`${deviceColors[device]} text-white font-semibold px-8 py-4 rounded-lg shadow-md transition transform hover:scale-105`}
          >
            {device.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
