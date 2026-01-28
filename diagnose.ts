

export function diagnoseAndroid(answers: Record<number, boolean>) {
  if (!answers[1]) {
    return {
      title: "Power Issue Detected",
      description: "The phone may have a battery or power button problem.",
    };
  }

  if (answers[2] && answers[3]) {
    return {
      title: "Performance Issue",
      description: "Battery drain and slow apps indicate performance problems.",
    };
  }

  return {
    title: "No Major Issue",
    description: "Your Android device seems to be working normally.",
  };
}

export function diagnoseIphone(answers: Record<number, boolean>) {
  if (answers[1]) {
    return {
      title: "Overheating Issue",
      description: "The iPhone may be overheating due to heavy usage or background apps.",
    };
  }

  if (answers[2]) {
    return {
      title: "Storage Issue",
      description: "Low storage can affect performance and app behavior.",
    };
  }

  return {
    title: "No Critical Issue",
    description: "Your iPhone appears to be functioning properly.",
  };
}

export function diagnoseLaptop(answers: Record<number, boolean>) {
  if (!answers[1]) {
    return {
      title: "Power Issue",
      description: "The laptop may have power supply or battery problems.",
    };
  }

  if (answers[2]) {
    return {
      title: "Hardware Noise Issue",
      description: "Loud fan noise may indicate overheating or dust buildup.",
    };
  }

  return {
    title: "System Stable",
    description: "No major issues detected on the laptop.",
  };
}
