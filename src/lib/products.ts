export interface Product {
  id: string;
  slug: string;
  name: { pt: string; en: string; es: string; it: string };
  description: { pt: string; en: string; es: string; it: string };
  category: 'pastilha' | 'faixa' | 'decorado' | 'mosaico';
  image: string;
  format: string;
  thickness: string;
  materials: string[];
  finish: string[];
  applications: string[];
  certifications: string[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'pastilha-aqua-glass',
    name: {
      pt: 'Pastilha Aqua Glass',
      en: 'Aqua Glass Mosaic Tile',
      es: 'Pastilla Aqua Glass',
      it: 'Mosaico Aqua Glass',
    },
    description: {
      pt: 'Pastilha de vidro com efeito aqua, ideal para piscinas e spas premium. Resistência à água total e cor estável ao cloro. Certificação internacional para ambientes aquáticos.',
      en: 'Glass mosaic tile with aqua effect, ideal for premium pools and spas. Full water resistance and color-stable against chlorine. International certification for aquatic environments.',
      es: 'Pastilla de vidrio con efecto aqua, ideal para piscinas y spas premium. Resistencia total al agua y color estable al cloro.',
      it: 'Piastrella a mosaico in vetro con effetto acqua, ideale per piscine e spa premium. Resistenza totale all\'acqua e colore stabile al cloro.',
    },
    category: 'pastilha',
    image: 'https://images.unsplash.com/photo-1562101210-5a31e2b22f63?w=800&q=80',
    format: '2,5 × 2,5 cm | 5 × 5 cm',
    thickness: '4 mm',
    materials: ['Vidro temperado', 'Resina epóxi'],
    finish: ['Brilhante', 'Iridescente'],
    applications: ['Piscinas', 'Spas', 'Banheiros', 'Fachadas'],
    certifications: ['ISO 13006', 'ABNT NBR 13818', 'CE Mark'],
    featured: true,
  },
  {
    id: '2',
    slug: 'faixa-metropolitana',
    name: {
      pt: 'Faixa Metropolitana',
      en: 'Metropolitan Border',
      es: 'Friso Metropolitano',
      it: 'Listello Metropolitano',
    },
    description: {
      pt: 'Faixa decorativa em porcelana técnica com textura geométrica tridimensional. Linha premium para ambientes de alto padrão. Referência para projetos assinados.',
      en: 'Decorative border in technical porcelain with three-dimensional geometric texture. Premium line for high-end environments. Reference for signature projects.',
      es: 'Friso decorativo en porcelana técnica con textura geométrica tridimensional. Línea premium para ambientes de alto nivel.',
      it: 'Listello decorativo in gres porcellanato tecnico con texture geometrica tridimensionale. Linea premium per ambienti di alto livello.',
    },
    category: 'faixa',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    format: '7,5 × 30 cm | 10 × 60 cm',
    thickness: '9 mm',
    materials: ['Porcelana técnica', 'Pigmentos minerais'],
    finish: ['Acetinado', 'Natural'],
    applications: ['Paredes internas', 'Cozinhas', 'Banheiros', 'Hall de entrada'],
    certifications: ['ISO 13006', 'ABNT NBR 13818'],
    featured: true,
  },
  {
    id: '3',
    slug: 'mosaico-travertino',
    name: {
      pt: 'Mosaico Travertino',
      en: 'Travertine Mosaic',
      es: 'Mosaico Travertino',
      it: 'Mosaico Travertino',
    },
    description: {
      pt: 'Mosaico que replica a estética do travertino italiano com durabilidade superior. Superfície antiderrapante para áreas molhadas. Favorito de arquitetos internacionais.',
      en: 'Mosaic that replicates Italian travertine aesthetics with superior durability. Anti-slip surface for wet areas. International architects\' favorite.',
      es: 'Mosaico que replica la estética del travertino italiano con durabilidad superior. Superficie antideslizante para áreas húmedas.',
      it: 'Mosaico che replica l\'estetica del travertino italiano con durata superiore. Superficie antiscivolo per aree bagnate.',
    },
    category: 'mosaico',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    format: '30 × 30 cm (peças 5 × 5 cm)',
    thickness: '8 mm',
    materials: ['Cerâmica técnica', 'Pigmentos naturais'],
    finish: ['Antiderrapante', 'Natural Stone Look'],
    applications: ['Piscinas', 'Banheiros', 'Áreas externas', 'Varandas'],
    certifications: ['ISO 13006', 'CE Mark', 'ABNT NBR 13818'],
    featured: true,
  },
  {
    id: '4',
    slug: 'decorado-arabesco',
    name: {
      pt: 'Decorado Arabesco',
      en: 'Arabesque Decorative',
      es: 'Decorado Arabesco',
      it: 'Decorato Arabesco',
    },
    description: {
      pt: 'Peça decorada com padrão arabesco em relevo, inspirado nas tradições cerâmicas mediterrâneas. Produção artesanal seriada com consistência industrial.',
      en: 'Decorative piece with arabesque relief pattern, inspired by Mediterranean ceramic traditions. Artisanal serial production with industrial consistency.',
      es: 'Pieza decorada con patrón arabesco en relieve, inspirada en las tradiciones cerámicas mediterráneas.',
      it: 'Pezzo decorato con motivo arabesco in rilievo, ispirato alle tradizioni ceramiche mediterranee.',
    },
    category: 'decorado',
    image: 'https://images.unsplash.com/photo-1615529162924-f8605388461d?w=800&q=80',
    format: '10 × 10 cm | 15 × 15 cm',
    thickness: '7 mm',
    materials: ['Cerâmica esmaltada', 'Esmalte de alta temperatura'],
    finish: ['Brilhante', 'Craquelê'],
    applications: ['Paredes', 'Cozinhas', 'Banheiros', 'Sacadas'],
    certifications: ['ISO 13006', 'ABNT NBR 13818'],
    featured: false,
  },
  {
    id: '5',
    slug: 'pastilha-pedras-naturais',
    name: {
      pt: 'Pastilha Pedras Naturais',
      en: 'Natural Stone Mosaic',
      es: 'Pastilla Piedras Naturales',
      it: 'Mosaico in Pietre Naturali',
    },
    description: {
      pt: 'Composição de pedras naturais selecionadas — quartzo, mármore e ônix — em formato pastilha. Cada placa é única. Para projetos de altíssimo padrão.',
      en: 'Composition of selected natural stones — quartz, marble, and onyx — in mosaic format. Each panel is unique. For ultra-high-end projects.',
      es: 'Composición de piedras naturales seleccionadas — cuarzo, mármol y ónice — en formato pastilla. Cada placa es única.',
      it: 'Composizione di pietre naturali selezionate — quarzo, marmo e onice — in formato mosaico. Ogni pannello è unico.',
    },
    category: 'pastilha',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    format: '30 × 30 cm (peças 2,5 × 2,5 cm)',
    thickness: '6–8 mm',
    materials: ['Quartzo', 'Mármore', 'Ônix'],
    finish: ['Polido', 'Escovado'],
    applications: ['Piscinas premium', 'Spas', 'Hotéis', 'Residências de luxo'],
    certifications: ['ISO 13006', 'CE Mark'],
    featured: true,
  },
  {
    id: '6',
    slug: 'faixa-tropical',
    name: {
      pt: 'Faixa Tropical',
      en: 'Tropical Border',
      es: 'Friso Tropical',
      it: 'Listello Tropicale',
    },
    description: {
      pt: 'Faixa com motivos da flora brasileira em técnica serigráfica de alta precisão. Exclusiva para o mercado internacional — referência do design brasileiro no exterior.',
      en: 'Border with Brazilian flora motifs using high-precision screen printing. Exclusive for the international market — a reference for Brazilian design abroad.',
      es: 'Friso con motivos de la flora brasileña en técnica serigráfica de alta precisión. Exclusivo para el mercado internacional.',
      it: 'Listello con motivi della flora brasiliana in tecnica serigrafica ad alta precisione. Esclusivo per il mercato internazionale.',
    },
    category: 'faixa',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80',
    format: '7,5 × 45 cm',
    thickness: '8 mm',
    materials: ['Porcelana técnica', 'Pigmentos cerâmicos importados'],
    finish: ['Acetinado', 'Serigrafia UV'],
    applications: ['Paredes', 'Fachadas', 'Hotéis', 'Restaurantes'],
    certifications: ['ISO 13006', 'ABNT NBR 13818'],
    featured: false,
  },
];

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
