import { Link } from "react-router-dom";
import '../styles/footer.css';


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>LEFÉRIC</h2>
          <p>
            Design, conforto e elegância
            para transformar ambientes.
          </p>
        </div>

        <div className="footer-column">
          <h3>Navegação</h3>
          <nav className="navigation">
          <Link to="/">Início</Link>
          <Link to="/sobre">Sobre nós</Link>
          <Link to="/produtos">Produtos</Link>
          <Link to="/parceria">Parceria</Link>
          <Link to="/contato">Contato</Link>
          <Link to="/carrinho">Carrinho</Link>
        </nav>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 LEFÉRIC — Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;