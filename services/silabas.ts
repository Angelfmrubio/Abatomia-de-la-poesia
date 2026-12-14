// Contador de sílabas para versos en español.
// Reglas: núcleos vocálicos con diptongo/hiato, sinalefa entre palabras,
// y ajuste final de verso (aguda +1, esdrújula -1, llana 0).

const FUERTES = 'aeoáéó';
const DEBILES = 'iuüíú';
const DEBIL_ACENTUADA = 'íú';
const VOCALES = 'aeiouáéíóúü';

const limpiar = (palabra: string): string =>
  palabra.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');

const esVocal = (c: string): boolean => VOCALES.includes(c);

type Tipo = 'aguda' | 'llana' | 'esdrujula';

const tipoDePalabra = (palabra: string, nucleos: string[]): Tipo => {
  // 1) Con tilde escrita: la sílaba tónica es la del acento.
  for (let i = nucleos.length - 1; i >= 0; i--) {
    if (/[áéíóú]/.test(nucleos[i])) {
      const restantes = nucleos.length - 1 - i;
      if (restantes === 0) return 'aguda';
      if (restantes === 1) return 'llana';
      return 'esdrujula';
    }
  }
  // 2) Sin tilde: termina en vocal, n o s -> llana; en el resto -> aguda.
  const ultima = palabra[palabra.length - 1] || '';
  return 'aeiouáns'.includes(ultima) || 'áéíóú'.includes(ultima) ? 'llana' : 'aguda';
};

const nucleosDePalabra = (palabra: string): string[] => {
  const grupos = palabra.match(/[aeiouáéíóúü]+/g) || [];
  const nucleos: string[] = [];
  for (const grupo of grupos) {
    let actual = grupo[0];
    for (let i = 1; i < grupo.length; i++) {
      const a = grupo[i - 1];
      const b = grupo[i];
      const aFuerte = FUERTES.includes(a);
      const bFuerte = FUERTES.includes(b);
      const aDebil = DEBILES.includes(a);
      const bDebil = DEBILES.includes(b);
      const tildeEnDebil = DEBIL_ACENTUADA.includes(a) || DEBIL_ACENTUADA.includes(b);
      const diptongo =
        !tildeEnDebil && ((aFuerte && bDebil) || (aDebil && bFuerte) || (aDebil && bDebil));
      if (diptongo) {
        actual += b;
      } else {
        nucleos.push(actual);
        actual = b;
      }
    }
    nucleos.push(actual);
  }
  return nucleos;
};

export const contarSilabas = (verso: string): number => {
  const palabras = verso
    .split(/\s+/)
    .map(limpiar)
    .filter((p) => p.length > 0);
  if (palabras.length === 0) return 0;

  let total = 0;
  let ultimosNucleos: string[] = [];
  let ultimaPalabra = '';

  palabras.forEach((palabra, indice) => {
    const nucleos = nucleosDePalabra(palabra);
    total += nucleos.length;

    if (indice > 0) {
      const anterior = palabras[indice - 1];
      const finAnterior = anterior[anterior.length - 1];
      const empieza = palabra[0];
      const hacheVocal = empieza === 'h' && esVocal(palabra[1] || '');
      if (esVocal(finAnterior) && (esVocal(empieza) || hacheVocal)) {
        total -= 1; // sinalefa
      }
    }

    ultimosNucleos = nucleos;
    ultimaPalabra = palabra;
  });

  // Ajuste final de verso, solo si la última palabra es aguda o esdrújula.
  const tipo = tipoDePalabra(ultimaPalabra, ultimosNucleos);
  if (tipo === 'aguda') total += 1;
  if (tipo === 'esdrujula') total -= 1;

  return Math.max(total, 1);
};

export const contarVerso = (linea: string): number => contarSilabas(linea.trim());
