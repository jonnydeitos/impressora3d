import { Router, Request, Response } from 'express';
import { models, downloadedModels, DownloadedModel } from '../data/mock-data';

const router = Router();

router.post('/', (req: Request, res: Response) => {
  const { items } = req.body as { items: number[] };

  if (!items || !Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: 'Carrinho vazio' });
    return;
  }

  items.forEach((itemId) => {
    const model = models.find((m) => m.id === itemId);
    if (model && !downloadedModels.some((d) => d.id === model.id)) {
      const entry: DownloadedModel = {
        id: model.id,
        title: model.title,
        fileSize: '45.0 MB',
        format: 'STL (.zip)',
        date: new Date().toLocaleDateString('pt-BR'),
        image: model.image,
      };
      downloadedModels.push(entry);
    }
  });

  res.json({ success: true, library: downloadedModels });
});

export default router;
