function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">LEFÉRIC</a>

        <nav className="navigation">
          <a href="/">Início</a>
          <a href="/#sobre">Sobre nós</a>
        </nav>

        <div className="header-actions">
          {/* Espaço reservado para integração do carrinho */}
        </div>
      </div>
    </header>
  );
}

export default Header;