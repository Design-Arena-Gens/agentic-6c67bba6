export const metadata = {
  title: "Telegram Auto-Reply Agent",
  description: "Serverless Telegram bot webhook running on Vercel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"', margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
