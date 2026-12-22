import { Link } from "react-router-dom";
import "../styles/header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          LEFÉRIC
        </a>

        <nav className="navigation">
          <Link to="/">Início</Link>
          <Link to="/sobre">Sobre nós</Link>
          <Link to="/produtos">Produtos</Link>
          <Link to="/parceria">Parceria</Link>
          <Link to="/contato">Contato</Link>
          <Link to="/carrinho">Carrinho</Link>
        </nav>

        <div className="header-actions">
          {/* Espaço reservado para integração do carrinho */}
        </div>
      </div>
    </header>
  );
}

export default Header;
