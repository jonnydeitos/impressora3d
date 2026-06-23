export type ModelCategory = 'figures' | 'cosplay' | 'functional' | 'articulated';

export interface StlModel {
  id: number;
  title: string;
  creator: string;
  price: number;
  rating: string;
  downloads: string;
  category: ModelCategory;
  printer: string;
  supports: string;
  image: string;
  imageSecondary?: string;
  desc: string;
  infill: string;
  layers: string;
  license: string;
  meshColor: number;
  featured?: boolean;
}

export interface DownloadedModel {
  id: number;
  title: string;
  fileSize: string;
  format: string;
  date: string;
  image: string;
}

export let models: StlModel[] = [
  {
    id: 1,
    title: 'Dragão do Vazio Celestial Articulado',
    creator: 'MythicForge',
    price: 24.9,
    rating: '4.9',
    downloads: '2,431',
    category: 'articulated',
    printer: 'FDM & SLA',
    supports: 'Sem Suportes',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
    desc: 'Modelo altamente decorativo, imprimível em uma única peça (Print-in-Place). Não precisa de suportes ou montagem. Perfeito para filamentos do tipo Silk Rainbow.',
    infill: '15% Giroide',
    layers: '0.16mm ou menor',
    license: 'Apenas Uso Pessoal',
    meshColor: 0x10b981,
    featured: true,
  },
  {
    id: 2,
    title: 'Miniatura Guerreiro Viking Valhalla (SLA)',
    creator: 'ArtisanGuild',
    price: 14.9,
    rating: '4.8',
    downloads: '842',
    category: 'figures',
    printer: 'SLA',
    supports: 'Requer Suporte',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    desc: 'Miniatura finamente detalhada para jogos de mesa e RPG. Inclui versão pré-suportada ideal para resinas comuns em impressoras Anycubic/Elegoo.',
    infill: '100% Sólido (Resina)',
    layers: '0.05mm',
    license: 'Pessoal e Comercial',
    meshColor: 0x34d399,
    featured: true,
  },
  {
    id: 3,
    title: 'Capacete Mark VII de Alumínio',
    creator: 'PropsFactory',
    price: 49.9,
    rating: '5.0',
    downloads: '123',
    category: 'cosplay',
    printer: 'FDM',
    supports: 'Requer Suporte',
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=400&q=80',
    desc: 'Capacete completo fatiado para impressão em partes de mesas padrão (220x220mm). Linhas de junção perfeitas para fácil acabamento.',
    infill: '10% Grid',
    layers: '0.20mm (Foco em velocidade)',
    license: 'Apenas Uso Pessoal',
    meshColor: 0x059669,
    featured: true,
  },
  {
    id: 4,
    title: 'Organizador Modular de Bancada Mecânica',
    creator: 'FabLab_Tools',
    price: 9.9,
    rating: '4.7',
    downloads: '1,102',
    category: 'functional',
    printer: 'FDM',
    supports: 'Sem Suportes',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    desc: 'Design modular em favo de mel (honeycomb) para ferramentas, bits e chaves de fenda. Impressão limpa e sem suportes adicionais.',
    infill: '20% Cúbico (Resistência)',
    layers: '0.28mm (Rápida)',
    license: 'Uso Comercial Permitido',
    meshColor: 0x047857,
    featured: true,
  },
  {
    id: 5,
    title: 'Gato Flexi Articulado (Print-in-Place)',
    creator: 'FlexiPets',
    price: 12.9,
    rating: '4.9',
    downloads: '3,210',
    category: 'articulated',
    printer: 'FDM',
    supports: 'Sem Suportes',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
    desc: 'Gato articulado em uma única peça, ideal para filamento Silk ou Rainbow. Movimento suave das patas e cauda.',
    infill: '12% Giroide',
    layers: '0.16mm',
    license: 'Apenas Uso Pessoal',
    meshColor: 0x6ee7b7,
  },
  {
    id: 6,
    title: 'Espada LED Cosplay (Montável)',
    creator: 'NeonProps',
    price: 34.9,
    rating: '4.6',
    downloads: '567',
    category: 'cosplay',
    printer: 'FDM',
    supports: 'Requer Suporte',
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    desc: 'Espada fatiada com canal interno para fita LED. Inclui versão com encaixe para bateria e difusor translúcido.',
    infill: '15% Grid',
    layers: '0.20mm',
    license: 'Apenas Uso Pessoal',
    meshColor: 0x14b8a6,
  },
  {
    id: 7,
    title: 'Suporte de Celular Dobrável Pro',
    creator: 'DeskFlow',
    price: 7.9,
    rating: '4.8',
    downloads: '4,890',
    category: 'functional',
    printer: 'FDM',
    supports: 'Sem Suportes',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    desc: 'Suporte ajustável para mesa e viagem. Ângulos de 15° a 75°, compatível com smartphones de 5" a 7".',
    infill: '25% Cúbico',
    layers: '0.24mm',
    license: 'Uso Comercial Permitido',
    meshColor: 0x0d9488,
  },
  {
    id: 8,
    title: 'Mago Arcano — Miniatura 32mm',
    creator: 'TableTopForge',
    price: 11.9,
    rating: '4.7',
    downloads: '1,340',
    category: 'figures',
    printer: 'SLA',
    supports: 'Requer Suporte',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=400&q=80',
    desc: 'Mago com cajado e capa fluida, escala 32mm para D&D e Warhammer. Pré-suportado para resina.',
    infill: '100% Sólido (Resina)',
    layers: '0.05mm',
    license: 'Pessoal e Comercial',
    meshColor: 0x2dd4bf,
  },
  {
    id: 9,
    title: 'Máscara Oni Samurai (Cosplay)',
    creator: 'EasternProps',
    price: 39.9,
    rating: '4.9',
    downloads: '298',
    category: 'cosplay',
    printer: 'FDM',
    supports: 'Requer Suporte',
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
    desc: 'Máscara Oni fatiada em 6 partes para mesas 220mm. Encaixes ocultos e guia de pintura incluído.',
    infill: '10% Grid',
    layers: '0.20mm',
    license: 'Apenas Uso Pessoal',
    meshColor: 0x059669,
  },
  {
    id: 10,
    title: 'Dino Flexi Rex Chaveiro',
    creator: 'MiniFlex',
    price: 5.9,
    rating: '4.5',
    downloads: '6,120',
    category: 'articulated',
    printer: 'FDM',
    supports: 'Sem Suportes',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    desc: 'T-Rex articulado em escala de chaveiro. Impressão rápida (~45min) e perfeito para brindes.',
    infill: '10% Giroide',
    layers: '0.20mm',
    license: 'Uso Comercial Permitido',
    meshColor: 0x10b981,
  },
  {
    id: 11,
    title: 'Caixa de Ferramentas Compacta',
    creator: 'MakerBox',
    price: 14.9,
    rating: '4.6',
    downloads: '890',
    category: 'functional',
    printer: 'FDM',
    supports: 'Sem Suportes',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=400&q=80',
    desc: 'Estojo modular com divisórias ajustáveis para bits, chaves Allen e conectores. Trava magnética opcional.',
    infill: '20% Cúbico',
    layers: '0.24mm',
    license: 'Uso Comercial Permitido',
    meshColor: 0x047857,
  },
  {
    id: 12,
    title: 'Paladino Radiante — Miniatura Heroica',
    creator: 'ArtisanGuild',
    price: 16.9,
    rating: '5.0',
    downloads: '720',
    category: 'figures',
    printer: 'SLA',
    supports: 'Requer Suporte',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
    imageSecondary: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    desc: 'Paladino com escudo e espada flamejante, pose dinâmica para diorama. Pré-suportado para resinas 8K.',
    infill: '100% Sólido (Resina)',
    layers: '0.03mm',
    license: 'Pessoal e Comercial',
    meshColor: 0x34d399,
  },
];

export let downloadedModels: DownloadedModel[] = [
  {
    id: 1,
    title: 'Dragão do Vazio Celestial Articulado',
    fileSize: '42.5 MB',
    format: 'STL (.zip)',
    date: '22/06/2026',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=400&q=80',
  },
];

export function getNextModelId(): number {
  return models.length > 0 ? Math.max(...models.map((m) => m.id)) + 1 : 1;
}
