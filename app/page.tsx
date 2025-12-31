export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <h1 style={{ fontSize: 32, fontWeight: "bold" }}>
        Your money, made human.
      </h1>
      <p style={{ marginTop: 12 }}>
        Saving without stress. Automatic. Rewarding.
      </p>
      <a
        href="/dashboard"
        style={{
          display: "inline-block",
          marginTop: 24,
          padding: "12px 20px",
          background: "black",
          color: "white",
          textDecoration: "none",
        }}
      >
        Join the waitlist
      </a>
    </main>
  );
}
