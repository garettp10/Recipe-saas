import { useEffect, useState } from 'react';

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem('recipes');
    if (data) setRecipes(JSON.parse(data));
  }, []);

  return (
    <div style={{padding: 40}}>
      <h1>Your Personalized Recipes</h1>
      {recipes.length === 0 ? (
        <p>No recipes found. Please take the quiz.</p>
      ) : (
        <ul>
          {recipes.map((r, i) => (
            <li key={i}>
              <h2>{r.title}</h2>
              <p>{r.description}</p>
              <a href={r.link}>View Tutorial</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
