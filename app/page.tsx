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
    <main
  style={{
    padding: "40px",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  }}
>
<h1
  style={{
    fontSize: "40px",
    marginBottom: "10px",
  }}
>
  Idea Vault
</h1>

<p
  style={{
    color: "gray",
    marginBottom: "30px",
  }}
>
  Evaluate and prioritize startup ideas.
</p>

<div
  style={{
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "30px",
    backgroundColor: "#f9f9f9",
    color: "#111827",
  }}
>

  <h2>New Idea</h2>

<p>Idea Name</p>

  <input
  type="text"
  placeholder="Enter a new idea"
  value={newIdea}
  onChange={(e) => setNewIdea(e.target.value)}
  style={{
  width: "100%",
  padding: "12px",
  marginBottom: "16px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
  color: "#111827",
  backgroundColor: "white",
}}
/>

<p>Description</p>

      <input
  type="text"
  placeholder="Enter a description"
  value={newDescription}
  onChange={(e) => setNewDescription(e.target.value)}
  style={{
  width: "100%",
  padding: "12px",
  marginBottom: "16px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
  color: "#111827",
  backgroundColor: "white",
}}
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
</div>  

      <button
      style={{
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "14px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
}}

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
              <div
  style={{
    fontSize: "24px",
    fontWeight: "bold",
    marginTop: "10px",
    marginBottom: "10px",
  }}
>
  ⭐ {score.toFixed(1)}/10
</div>
            </p>
            <span
  style={{
    backgroundColor: verdictColor,
    color: "white",
    padding: "4px 10px",
    borderRadius: "999px",
    fontWeight: "bold",
  }}
>
  {verdict}
</span>

<button
style={{
  backgroundColor: "#dc2626",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "10px",
}}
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