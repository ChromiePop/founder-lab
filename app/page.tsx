export default function Home() {
  const ideas = [
    {
      name: "Role Playing Game",
      description: "A game following a similar environment as Fourth Wing"
    },
    {
      name: "Music DJ Game for Kids",
      description: "Kids select figurines that represent beats to make up their own songs."
    },
    {
      name: "Neighborhood Adventure App",
      description: "Kids complete real-world quests around their neighborhood."
    }
  ];

return (
  <main style={{ padding: "20px" }}>
    <h1>Idea Vault</h1>

    {ideas.map((idea) => (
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
      </div>
    ))}
  </main>
);
}