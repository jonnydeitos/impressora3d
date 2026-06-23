import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import modelsRoutes from './routes/models.routes';
import userRoutes from './routes/user.routes';
import checkoutRoutes from './routes/checkout.routes';

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Impressora3D API' });
});

app.use('/api/models', modelsRoutes);
app.use('/api/user', userRoutes);
app.use('/api/checkout', checkoutRoutes);

if (isProduction) {
  const staticPath = path.join(__dirname, '../../frontend/dist/frontend/browser');

  if (fs.existsSync(staticPath)) {
    app.use(express.static(staticPath, { maxAge: '1d', index: false }));

    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) {
        next();
        return;
      }
      res.sendFile(path.join(staticPath, 'index.html'));
    });
  } else {
    console.warn(`Frontend build not found at ${staticPath}. Run npm run build first.`);
  }
}

app.listen(PORT, () => {
  console.log(`Impressora3D API running on http://localhost:${PORT} (${isProduction ? 'production' : 'development'})`);
});
