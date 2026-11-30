export default function Home() {
  const ideas = [
    {
      name: "Role Playing Game",
      description: "A game following a similar environment as Fourth Wing"
    },
    {
      name: "Music DJ Game for Kids",
      description: "Kids select figurines that represent beats to make up their own songs."
    }
  ];

  return (
    <main>
      <h1>Idea Vault</h1>

      {ideas.map((idea) => (
        <div key={idea.name}>
          <h2>{idea.name}</h2>
          <p>{idea.description}</p>
        </div>
      ))}
    </main>
  );
}