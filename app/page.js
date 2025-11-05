export default function HomePage() {
  return (
    <main style={{ maxWidth: 760, margin: '40px auto', padding: 24 }}>
      <h1 style={{ margin: 0 }}>Telegram Auto-Reply Agent</h1>
      <p style={{ color: '#444' }}>
        Deployed as a serverless Next.js app. Point your bot webhook to <code>/api/telegram</code>.
      </p>
      <section style={{ marginTop: 28 }}>
        <h2>Setup</h2>
        <ol>
          <li>Set environment variables on Vercel: <code>TELEGRAM_BOT_TOKEN</code>, <code>TELEGRAM_SECRET_TOKEN</code>.</li>
          <li>Set Telegram webhook to <code>https://YOUR_DOMAIN/api/telegram</code> using the provided script.</li>
          <li>Send a message to your bot; it will auto-reply.</li>
        </ol>
      </section>
      <section style={{ marginTop: 28 }}>
        <h2>Health Check</h2>
        <p>GET <code>/api/telegram</code> returns 200. POST expects Telegram update with secret token header.</p>
      </section>
    </main>
  );
}
