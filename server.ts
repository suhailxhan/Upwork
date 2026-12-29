import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { createApiApp } from './src/api/createApiApp';

export type {
  User,
  FreelancerProfile,
  Job,
  Proposal,
  Review
} from './src/data/marketplaceStore';

export {
  MarketplaceStore,
  store,
  filterFreelancers,
  filterJobs,
  generateScopeRecommendation
} from './src/data/marketplaceStore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function startServer() {
  const app = createApiApp();
  const PORT = Number(process.env.PORT) || 3000;

  // Mount Vite middleware in development mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[DevPort Full Stack] Server running on http://0.0.0.0:${PORT}`);
  });
}

if (process.env.NODE_TEST_CONTEXT === undefined && import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}
