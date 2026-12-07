import './Footer.css';

/**
 * Pie de página de Shellcore Hardware.
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__meta">
          <span className="site-footer__brand">Shellcore Hardware</span>
          <span>Componentes PC, GPUs y estaciones de trabajo</span>
        </div>
        <div className="site-footer__meta">
          <span>Catálogo conectado a API REST y checkout simulado</span>
          <span>© {new Date().getFullYear()} Shellcore Hardware</span>
        </div>
      </div>
    </footer>
  );
}