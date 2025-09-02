import Link from 'next/link';

export default function Home() {
  return (
    <div style={{padding: 40, fontFamily: 'Arial'}}>
      <h1>🍴 Smart Recipe SaaS</h1>
      <p>Personalized recipes, tutorials & meal planning with AI.</p>
      <Link href="/quiz">Start Quiz</Link>
    </div>
  );
}
