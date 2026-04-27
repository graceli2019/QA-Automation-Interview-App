// Example: API Automation Questions
export const apiAutomationQuestions = [
  {
    question: "How do you perform API testing with Playwright?",
    answer: "Playwright provides an APIRequestContext for making HTTP requests and assertions.",
    type: "api-automation"
  },
  {
    question: "How do you validate response status and body in Playwright API tests?",
    answer: "You can use expect(response.status()).toBe(200) and expect(await response.json()).toEqual(expected).",
    type: "api-automation"
  },
  {
    question: "How do you handle authentication in API tests?",
    answer: "You can set authentication headers or tokens in the request context.",
    type: "api-automation"
  }
];
