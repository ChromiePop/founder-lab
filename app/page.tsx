"use client";

import { useState } from "react";

export default function Home() {
  const [newIdea, setNewIdea] = useState("");

  const [newDescription, setNewDescription] = useState("");

  const [newDemand, setNewDemand] = useState(5);
const [newDifficulty, setNewDifficulty] = useState(5);
const [newRevenue, setNewRevenue] = useState(5);

  const [ideas, setIdeas] = useState([
  {
    name: "Role Playing Game",
    description: "A game following a similar environment as Fourth Wing",
    demand: 8,
    difficulty: 7,
    revenue: 9,
  },
  {
    name: "Music DJ Game for Kids",
    description:
      "Kids select figurines that represent beats to make up their own songs.",
    demand: 7,
    difficulty: 5,
    revenue: 6,
  },
  {
    name: "Family HQ",
    description: "The app that plans your family's best days",
    demand: 9,
    difficulty: 10,
    revenue: 8,
  },
]);

  return (
    <main style={{ padding: "20px" }}>
      <h1>Idea Vault</h1>
      
      <input
        type="text"
        placeholder="Enter a new idea"
        value={newIdea}
        onChange={(e) => setNewIdea(e.target.value)}
      />

      <input
  type="text"
  placeholder="Enter a description"
  value={newDescription}
  onChange={(e) => setNewDescription(e.target.value)}
/>
<p>Demand (1-10)</p>
<input
  type="number"
  min="1"
  max="10"
  placeholder="Demand (1-10)"
  value={newDemand}
  onChange={(e) => setNewDemand(Number(e.target.value))}
/>
<p>Difficulty (1-10)</p>

<input
  type="number"
  min="1"
  max="10"
  value={newDifficulty}
  onChange={(e) => setNewDifficulty(Number(e.target.value))}
/>
<p>Revenue (1-10)</p>

<input
  type="number"
  min="1"
  max="10"
  value={newRevenue}
  onChange={(e) => setNewRevenue(Number(e.target.value))}
/>

      <button
        onClick={() => {
          if (!newIdea.trim()) return;

          const ideaToAdd = {
  name: newIdea,
  description: newDescription,
  demand: newDemand,
  difficulty: newDifficulty,
  revenue: newRevenue,
};

          setIdeas([...ideas, ideaToAdd]);

          setNewIdea("");
          setNewDescription("");
          setNewDemand(5);
          
setNewDifficulty(5);
setNewRevenue(5);
        }}
      >
        Add Idea
      </button>

      {ideas.map((idea) => {
        const score =
          (idea.demand + idea.revenue + (10 - idea.difficulty)) / 3;
          let verdict = "";
          
let verdictColor = "";

if (score >= 8) {
  verdict = "Build Now";
  verdictColor = "green";
} else if (score >= 5) {
  verdict = "Investigate Further";
  verdictColor = "orange";
} else {
  verdict = "Probably Skip";
  verdictColor = "red";
}

        return (
          <div
            key={idea.name}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h2>{idea.name}</h2>
            <p>{idea.description}</p>

            <p>Demand: {idea.demand}/10</p>
            <p>Difficulty: {idea.difficulty}/10</p>
            <p>Revenue: {idea.revenue}/10</p>

            <p>
              <strong>Overall Score: {score.toFixed(1)}/10</strong>
            </p>
            <p style={{ color: verdictColor }}>
  <strong>Verdict: {verdict}</strong>
</p>

<button
  onClick={() => {
    setIdeas(ideas.filter((i) => i.name !== idea.name));
  }}
>
  Delete
</button>

          </div>
        );
      })}
    </main>
  );
}