import { useState } from 'react';

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    { key: 'diet', q: 'What is your diet preference? (e.g. vegan, keto, none)' },
    { key: 'budget', q: 'What is your budget per meal? (low, medium, high)' },
    { key: 'allergies', q: 'Any allergies?' },
    { key: 'goal', q: 'Do you want to lose, maintain, or gain weight?' },
    { key: 'cuisine', q: 'Favorite cuisine? (Italian, Mexican, Asian, etc.)' }
  ];

  const handleAnswer = (val) => {
    setAnswers({ ...answers, [questions[step].key]: val });
    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      fetch('/api/getRecipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(answers)
      })
      .then(res => res.json())
      .then(data => {
        localStorage.setItem('recipes', JSON.stringify(data));
        window.location.href = '/recipes';
      });
    }
  };

  return (
    <div style={{padding: 40}}>
      <h1>Quiz</h1>
      <p>{questions[step].q}</p>
      <input type="text" onKeyDown={e => e.key === 'Enter' && handleAnswer(e.target.value)} autoFocus />
    </div>
  );
}
