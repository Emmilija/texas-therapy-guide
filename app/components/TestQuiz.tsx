'use client';

import { useState } from 'react';

export default function TestQuiz() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<{[key: string]: string}>({});

  const handleAnswer = (question: string, answer: string) => {
    setAnswers({ ...answers, [question]: answer });
    setStep(step + 1);

    console.log("Send to API:", answers);
  };

  if (step === 4) {
    return (
      <div className="p-4 bg-gray-100 rounded shadow">
        <h2 className="text-xl font-bold mb-2">Quiz Complete!</h2>
        <p>Your answers:</p>
        <ul>
          {Object.entries(answers).map(([q, a]) => (
            <li key={q}><strong>{q}:</strong> {a}</li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-100 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Step {step}</h2>
      {step === 1 && (
        <div>
          <p>Question 1: What type of therapy are you interested in?</p>
          <button onClick={() => handleAnswer('Therapy Type', 'CBT')} className="mr-2 mt-2 px-4 py-2 bg-green-500 text-white rounded">CBT</button>
          <button onClick={() => handleAnswer('Therapy Type', 'Mindfulness')} className="mr-2 mt-2 px-4 py-2 bg-green-500 text-white rounded">Mindfulness</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <p>Question 2: Do you prefer online or in-person?</p>
          <button onClick={() => handleAnswer('Format', 'Online')} className="mr-2 mt-2 px-4 py-2 bg-green-500 text-white rounded">Online</button>
          <button onClick={() => handleAnswer('Format', 'In-Person')} className="mr-2 mt-2 px-4 py-2 bg-green-500 text-white rounded">In-Person</button>
        </div>
      )}
      {step === 3 && (
        <div>
          <p>Question 3: Which city are you in?</p>
          <button onClick={() => handleAnswer('City', 'Austin')} className="mr-2 mt-2 px-4 py-2 bg-green-500 text-white rounded">Austin</button>
          <button onClick={() => handleAnswer('City', 'Houston')} className="mr-2 mt-2 px-4 py-2 bg-green-500 text-white rounded">Houston</button>
        </div>
      )}
    </div>
  );
}
