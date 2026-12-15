import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';
import { useI18n } from '../i18n';

interface PoemDisplayProps {
  poem: string;
  isLoading: boolean;
  error: string | null;
}

const PoemDisplay: React.FC<PoemDisplayProps> = ({ poem, isLoading, error }) => {
  const { t, lang } = useI18n();
  const [copiado, setCopiado] = useState(false);
  const [falloCopia, setFalloCopia] = useState(false);

  const copiar = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(poem);
        ok = true;
      }
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      try {
        const area = document.createElement('textarea');
        area.value = poem;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.focus();
        area.select();
        ok = document.execCommand('copy');
        document.body.removeChild(area);
      } catch (e) {
        ok = false;
      }
    }
    setCopiado(ok);
    setFalloCopia(!ok);
    if (ok) {
      window.setTimeout(() => setCopiado(false), 2500);
    }
  };

  const etiquetaCopiar = lang === 'es' ? (copiado ? 'Copiado' : 'Copiar el resultado') : (copiado ? 'Copied' : 'Copy the result');

  if (isLoading) {
    return (
        <div className="mt-8 p-6 text-center">
            <LoadingSpinner />
            <p className="mt-4 text-gray-500 dark:text-gray-400 font-serif">{t('display_loading')}</p>
        </div>
    );
  }

  if (error) {
    const errorMessage = lang === 'es' 
        ? 'Hubo un error al comunicarnos con las musas. Por favor, inténtalo de nuevo.'
        : 'There was an error communicating with the muses. Please try again.';

    return (
      <div className="mt-8 p-6 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-400 dark:border-red-500 rounded-r-lg">
        <p className="text-red-700 dark:text-red-300 font-medium">{errorMessage}</p>
      </div>
    );
  }

  if (!poem) {
    return (
        <div className="mt-8 p-10 text-center border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
            <p className="text-gray-400 dark:text-gray-500 font-serif">{t('display_placeholder')}</p>
        </div>
    );
  }

  return (
    <div className="mt-8 animate-fade-in">
        <hr className="my-6 border-gray-200 dark:border-gray-700"/>
        <div className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-lg prose prose-lg dark:prose-invert max-w-none font-serif">
            {poem.split('\n').map((line, index) => (
                <p key={index} className="mb-2 last:mb-0">
                    {line || <>&nbsp;</>}
                </p>
            ))}
        </div>
        <button
            type="button"
            onClick={copiar}
            className="mt-4 w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] transition-colors shadow-lg"
        >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">
                <path d="M7 3.5A1.5 1.5 0 018.5 2h5A1.5 1.5 0 0115 3.5v1h.5A2.5 2.5 0 0118 7v9.5a2.5 2.5 0 01-2.5 2.5h-9A2.5 2.5 0 014 16.5V7a2.5 2.5 0 012.5-2.5H7v-1zM8.5 3.5v1h3v-1h-3zM6 6.5A.5.5 0 006 7v9.5a.5.5 0 00.5.5h9a.5.5 0 00.5-.5V7a.5.5 0 00-.5-.5h-9z" />
            </svg>
            {etiquetaCopiar}
        </button>
        {falloCopia && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 text-center">
                {lang === 'es'
                    ? 'El teléfono no dejó copiar solo. Mantenga pulsado el texto de arriba y elija Copiar.'
                    : 'The phone did not allow the automatic copy. Press and hold the text above and choose Copy.'}
            </p>
        )}
    </div>
  );
};

// Add a simple fade-in animation to tailwind config (or here in a style tag for simplicity)
// In a real project, this would be in tailwind.config.js
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fadeIn 0.8s ease-in-out forwards;
  }
`;
document.head.appendChild(style);


export default PoemDisplay;
