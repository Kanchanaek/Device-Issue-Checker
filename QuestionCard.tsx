"use client";
interface Props {
  question: { id: number; text: string };
  answer: "yes" | "no" | null;
  setAnswer: (id: number, value: "yes" | "no") => void;
}

export default function Question({ question, answer, setAnswer }: Props) {
  return (
    <div className="flex flex-col gap-2 bg-white p-4 rounded shadow-md">
      <p className="font-medium">{question.text}</p>
      <div className="flex gap-4">
        <button
          className={`px-4 py-2 rounded ${
            answer === "yes" ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setAnswer(question.id, "yes")}
        >
          Yes
        </button>
        <button
          className={`px-4 py-2 rounded ${
            answer === "no" ? "bg-red-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setAnswer(question.id, "no")}
        >
          No
        </button>
      </div>
    </div>
  );
}
