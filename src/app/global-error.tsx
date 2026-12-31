"use client";

export default function GlobalError() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100dvh", margin: 0, padding: 24, textAlign: "center", background: "#edf0f2", color: "#0f2138" }}>
        <main>
          <h1>Jontropati did not load</h1>
          <p>Please check your connection and try again.</p>
          <button type="button" onClick={() => window.location.reload()} style={{ padding: "14px 24px", border: 0, borderRadius: 4, background: "#ffbf1f", color: "#0f2138", font: "inherit", fontWeight: 600 }}>
            Reload the page
          </button>
        </main>
      </body>
    </html>
  );
}
