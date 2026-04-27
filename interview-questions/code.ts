// Coding Questions
export const codeQuestions = [
  {
    question: "Write a function in TypeScript to reverse a string.",
    answer: "function reverseString(str: string): string { return str.split('').reverse().join(''); }",
    type: "code"
  },
  {
    question: "Given an array of numbers, return the sum of all even numbers.",
    answer: "function sumEven(numbers: number[]): number { return numbers.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0); }",
    type: "code"
  },
  {
    question: "How would you find a unique element in an array where every other element appears twice?",
    answer: "function findUnique(arr: number[]): number { return arr.reduce((a, b) => a ^ b, 0); }",
    type: "code"
  }
];
