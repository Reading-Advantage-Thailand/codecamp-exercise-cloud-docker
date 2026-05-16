export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Docker Exercise</h1>
      <p>This Next.js app needs to be containerized with Docker.</p>
      <p>
        Your task: write a <code>Dockerfile</code> and{" "}
        <code>docker-compose.yml</code> to build and run this app.
      </p>
      <h2>Status</h2>
      <ul>
        <li>App: Running</li>
        <li>Environment: {process.env.NODE_ENV}</li>
      </ul>
    </main>
  );
}
