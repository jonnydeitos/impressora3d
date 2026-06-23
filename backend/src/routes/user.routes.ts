import { Router, Request, Response } from 'express';
import { downloadedModels } from '../data/mock-data';

const router = Router();

router.get('/library', (_req: Request, res: Response) => {
  res.json(downloadedModels);
});

export default router;
