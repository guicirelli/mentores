import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';

export default function TopRibbon({ message, closeable = true }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const closed = localStorage.getItem('ribbon-closed');
    if (closed === 'true') {
      setIsVisible(false);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    if (closeable) {
      localStorage.setItem('ribbon-closed', 'true');
    }
  };

  if (!isVisible) return null;

  return (
    <div className="bg-brand text-white py-2 px-4 text-center text-sm md:text-base relative">
      <p className="font-medium">{message}</p>
      {closeable && (
        <button
          onClick={handleClose}
          className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-75 transition-opacity"
          aria-label="Fechar"
        >
          <FiX size={20} />
        </button>
      )}
    </div>
  );
}

