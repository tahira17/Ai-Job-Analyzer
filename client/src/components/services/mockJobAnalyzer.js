const mockJobAnalyzer = async (jobDescription) => {
  if (!jobDescription.trim()) {
    throw new Error("Please enter a job description.");
  }

  // Simulate an API request
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    summary:
      "This role focuses on building and maintaining scalable frontend applications, collaborating with cross-functional teams, and delivering high-quality user experiences.",

    requiredSkills: [
      "JavaScript",
      "React",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Git",
    ],

    preferredSkills: ["TypeScript", "Next.js", "Node.js", "Testing"],

    responsibilities: [
      "Develop reusable frontend components.",
      "Integrate REST APIs.",
      "Optimize application performance.",
      "Collaborate with designers and backend developers.",
      "Maintain code quality and participate in code reviews.",
    ],

    qualifications: [
      "Bachelor's degree in Computer Science or related field.",
      "3+ years of frontend development experience.",
      "Strong understanding of JavaScript and React.",
      "Experience with responsive web development.",
    ],

    interviewQuestions: [
      "Explain the React component lifecycle.",
      "How do you manage state in a React application?",
      "What is the difference between REST and GraphQL?",
      "How do you optimize frontend application performance?",
      "How do you handle API errors in React?",
    ],
  };
};

export default mockJobAnalyzer;
