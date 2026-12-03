import './Main.css';

/**
 * Contenedor principal donde se renderizará el contenido de cada vista.
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 */
export function Main({ children }) {
  return <main className="site-main">{children}</main>;
}