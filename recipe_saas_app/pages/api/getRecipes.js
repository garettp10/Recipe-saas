import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { diet, budget, allergies, goal, cuisine } = req.body;

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const prompt = `Create 3 recipes for someone with:
  Diet: ${diet}
  Budget: ${budget}
  Allergies: ${allergies}
  Goal: ${goal}
  Cuisine: ${cuisine}
  Each recipe should include a title, short description, and link placeholder.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const text = completion.choices[0].message.content;
    const recipes = text.split("\n\n").map(r => ({
      title: r.split("\n")[0] || "Recipe",
      description: r,
      link: "/tutorial"
    }));

    res.status(200).json(recipes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
