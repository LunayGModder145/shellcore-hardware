import { Header } from './components/Header/Header';
import { Main } from './components/Main/Main';
import { Footer } from './components/Footer/Footer';

export function App() {
  return (
    <div id="top" className="app-shell">
      <Header cartCount={0} />
      <Main>
        <section className="card" style={{ padding: '1.25rem' }}>
          <h1 style={{ marginTop: 0, fontSize: '1.35rem' }}>
            Shellcore Hardware
          </h1>
          <p style={{ marginBottom: 0, color: 'var(--color-text-secondary)' }}>
            Texto de Plantilla, ahora tocará crear los servicios y
            Custom Hooks en la carpeta Services  y Hooks para la API.
          </p>
        </section>
      </Main>
      <Footer />
    </div>
  );
}

export default App;