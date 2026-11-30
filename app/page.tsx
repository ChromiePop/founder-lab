export default function Home() {
  const ideas = [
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
      description:
        "The app that plans your family's best days",
      demand: 9,
      difficulty: 10,
      revenue: 8, 
    }     
  ];

  return (
    <main style={{ padding: "20px" }}>
      <h1>Idea Vault</h1>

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
          </div>
        );
      })}
    </main>
  );
}