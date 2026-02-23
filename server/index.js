import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { syncToNotion } from './controller.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API Routes
app.post('/api/sync', syncToNotion);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Serve static files from React app in production
// Only serve static files if NOT running on Vercel (Vercel handles static files separately)
if (!process.env.VERCEL) {
    const clientDistPath = path.join(__dirname, '../client/dist');
    app.use(express.static(clientDistPath));

    // Handle SPA routing - return index.html for any unknown route
    app.get('*', (req, res) => {
      // Check if we are checking for API route first to avoid returning html for api 404
      if (req.path.startsWith('/api')) {
        return res.status(404).json({ error: 'API endpoint not found' });
      }
      res.sendFile(path.join(clientDistPath, 'index.html'));
    });
}

// Only start the server if this file is run directly
if (process.argv[1] === __filename) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
