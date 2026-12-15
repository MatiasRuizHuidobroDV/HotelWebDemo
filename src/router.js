import { useEffect, useState } from 'react';

// Minimal hash router: works on GitHub Pages with no server-side rewrites.
export const ROUTES = [
  { path: '/', label: 'Inicio', title: 'Hotel Brisa | Retiro de Lujo en Mendoza' },
  { path: '/habitaciones', label: 'Habitaciones', title: 'Habitaciones | Hotel Brisa' },
  { path: '/comodidades', label: 'Comodidades', title: 'Comodidades | Hotel Brisa' },
  { path: '/ubicacion', label: 'Ubicación', title: 'Ubicación | Hotel Brisa' },
  { path: '/resenas', label: 'Reseñas', title: 'Reseñas | Hotel Brisa' },
  { path: '/reservas', label: 'Reservas', title: 'Reservas | Hotel Brisa' },
];

const read = () => {
  const path = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES.some((r) => r.path === path) ? path : '/';
};

export function useRoute() {
  const [path, setPath] = useState(read);

  useEffect(() => {
    const onChange = () => setPath(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = ROUTES.find((r) => r.path === path).title;
  }, [path]);

  return path;
}
