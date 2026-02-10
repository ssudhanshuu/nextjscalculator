export const calculateResult = (expression: string): string => {
  try {
    // ⚠️ demo purpose only
    // Production: mathjs ya custom parser use karo
    return eval(expression).toString();
  } catch {
    return "Error";
  }
};
