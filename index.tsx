export type Question = {
  id: number;
  text: string;
  yes?: boolean;
};

export type Device = "android" | "iphone" | "laptop";

export type DiagnosisResult = {
  title: string;
  explanation: string;
};
