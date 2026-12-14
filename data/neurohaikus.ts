export type NeurohaikuCapitulo = {
  numero: number;
  titulo: string;
  lineas: [string, string, string];
};

// Neurohaikus 6-8-6 de «Una Voz, Dos Mundos», uno por capítulo.
// Cada línea está medida con services/silabas.ts (6 / 8 / 6).
export const NEUROHAIKUS_CAPITULOS: NeurohaikuCapitulo[] = [
  {
    numero: 1,
    titulo: 'Inocencia fragmentada',
    lineas: ['Vendí mis buñuelos', 'La calle enseña a callar', 'Hoy protejo al niño'],
  },
  {
    numero: 2,
    titulo: 'Víctima de la catedral',
    lineas: ['La catedral pesa', 'Manos santas hacen daño', 'Hoy nombro la herida'],
  },
  {
    numero: 3,
    titulo: 'Pisadas oscuras',
    lineas: ['Anduve entre sombras', 'Aprendo de mis pisadas', 'Hoy veo mi rastro'],
  },
  {
    numero: 4,
    titulo: 'Evo depredador',
    lineas: ['Aprendí a morder', 'La herida aprende a rugir', 'Hoy suelto la garra'],
  },
  {
    numero: 5,
    titulo: 'Duele encontrarse',
    lineas: ['Dos hombres en mí', 'El abrazo rompe el tiempo', 'Hoy somos un solo'],
  },
  {
    numero: 6,
    titulo: 'El kintsugi del perdón',
    lineas: ['Rompí mi vasija', 'La herida se vuelve luz', 'Hoy brillo en mis grietas'],
  },
  {
    numero: 7,
    titulo: 'Una Voz, Dos Mundos',
    lineas: ['Dos mundos en mí', 'La voz cruza los dos mundos', 'Hoy mi voz es puente'],
  },
];
