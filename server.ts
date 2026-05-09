import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Proxy route for TimeAPI to avoid CORS issues
  app.get("/api/time", async (req, res) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      // Trying TimeAPI.io as it tends to be more stable than WorldTimeAPI
      const response = await fetch('https://timeapi.io/api/Time/current/zone?timeZone=UTC', {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'IREB-Master-App/1.0'
        }
      });
      
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        // Normalizing data to match what the client expects (datetime field)
        return res.json({
          datetime: data.dateTime || data.datetime,
          ...data
        });
      }
      
      throw new Error(`External API returned status ${response.status}`);
    } catch (error: any) {
      clearTimeout(timeoutId);
      
      // Only log if it's not a common network glitch or timeout
      if (error.name !== 'AbortError') {
        console.warn(`Time proxy: External API unavailable (${error.message}). Falling back to system time.`);
      }
      
      const now = new Date();
      res.json({
        datetime: now.toISOString(),
        isFallback: true
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
