import { Router, Request, Response } from 'express';
import { models, getNextModelId, ModelCategory, StlModel } from '../data/mock-data';

const router = Router();

function parseDownloads(value: string): number {
  return parseInt(value.replace(/,/g, ''), 10) || 0;
}

function parseRating(value: string): number {
  if (value === 'Nova') return 0;
  return parseFloat(value) || 0;
}

function sortModels(items: StlModel[], sort?: string): StlModel[] {
  const sorted = [...items];
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => parseRating(b.rating) - parseRating(a.rating));
    case 'downloads':
      return sorted.sort((a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads));
    default:
      return sorted;
  }
}

function filterModels(
  category?: string,
  printer?: string,
  search?: string,
  featured?: string,
  supports?: string
): StlModel[] {
  const searchLower = (search || '').toLowerCase();

  return models.filter((item) => {
    const matchesCategory = !category || category === 'todos' || item.category === category;
    const matchesPrinter =
      !printer ||
      printer === 'todas' ||
      (printer === 'fdm' && item.printer.includes('FDM')) ||
      (printer === 'sla' && item.printer.includes('SLA'));
    const matchesSearch =
      !searchLower ||
      item.title.toLowerCase().includes(searchLower) ||
      item.creator.toLowerCase().includes(searchLower) ||
      item.desc.toLowerCase().includes(searchLower);
    const matchesFeatured =
      featured !== 'true' || item.featured === true;
    const matchesSupports =
      !supports ||
      supports === 'todas' ||
      (supports === 'sem' && item.supports.toLowerCase().includes('sem')) ||
      (supports === 'requer' && item.supports.toLowerCase().includes('requer'));

    return matchesCategory && matchesPrinter && matchesSearch && matchesFeatured && matchesSupports;
  });
}

router.get('/', (req: Request, res: Response) => {
  const { category, printer, search, featured, sort, supports } = req.query;
  const filtered = filterModels(
    category as string | undefined,
    printer as string | undefined,
    search as string | undefined,
    featured as string | undefined,
    supports as string | undefined
  );
  res.json(sortModels(filtered, sort as string | undefined));
});

router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(String(req.params.id), 10);
  const model = models.find((m) => m.id === id);
  if (!model) {
    res.status(404).json({ error: 'Modelo não encontrado' });
    return;
  }
  res.json(model);
});

router.post('/', (req: Request, res: Response) => {
  const { title, category, price, printer, supports, desc } = req.body;

  if (!title || !category || price === undefined || !desc) {
    res.status(400).json({ error: 'Campos obrigatórios ausentes' });
    return;
  }

  const newModel: StlModel = {
    id: getNextModelId(),
    title,
    creator: 'Alexandre Silveira (Você)',
    price: parseFloat(price),
    rating: 'Nova',
    downloads: '0',
    category: category as ModelCategory,
    printer: printer || 'FDM & SLA',
    supports: supports || 'Sem Suportes',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    desc,
    infill: '15% Giroide',
    layers: '0.15mm',
    license: 'Apenas Uso Pessoal',
    meshColor: 0x10b981,
    featured: false,
  };

  models.unshift(newModel);
  res.status(201).json(newModel);
});

export default router;
