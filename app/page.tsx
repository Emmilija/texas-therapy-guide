import TestQuiz from "./components/TestQuiz";
export const generateMetadata = () => {
  return {
    title: "Texas Therapy Guide | Find the Best Therapy Options",
    description: "Test demo homepage for Texas Therapy Guide. Complete our interactive quiz to see therapy recommendations.",
    openGraph: {
      title: "Texas Therapy Guide | Demo Quiz",
      description: "Test demo homepage for Texas Therapy Guide.",
    },
  };
};

export default function HomePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Welcome to Texas Therapy Guide</h1>
      <p>Select a city to view therapy options.</p>
      <TestQuiz />
    </main>
  );
}
