"use client";
import { useSearchParams, useRouter } from "next/navigation";

export default function ResultPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const title = searchParams.get("title") || "No Title";
  const description = searchParams.get("desc") || "No Description";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-lg">{description}</p>
      <button
        className="mt-6 px-6 py-3 rounded-lg bg-green-500 text-white hover:bg-green-600"
        onClick={() => router.push("/")}
      >
        Back to Home
      </button>
    </div>
  );
}
