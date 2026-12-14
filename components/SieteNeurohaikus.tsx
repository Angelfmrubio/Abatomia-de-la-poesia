import React from 'react';
import { NEUROHAIKUS_CAPITULOS } from '../data/neurohaikus';

const SieteNeurohaikus: React.FC = () => (
  <div className="animate-fade-in space-y-8">
    {NEUROHAIKUS_CAPITULOS.map((n) => (
      <article key={n.numero} className="border-l-2 border-indigo-200 dark:border-indigo-700 pl-5 text-left">
        <p className="text-xs tracking-widest uppercase text-gray-500 dark:text-gray-400 mb-3">
          Capítulo {n.numero} · {n.titulo}
        </p>
        <div className="font-serif text-lg leading-relaxed text-gray-800 dark:text-gray-100">
          {n.lineas.map((linea, i) => (
            <p key={i} className="m-0">{linea}</p>
          ))}
        </div>
      </article>
    ))}
  </div>
);

export default SieteNeurohaikus;
