import { Link } from "react-router-dom";
import { useCarrinho } from "../context/CarrinhoContext";
import "../styles/cabecalho.css";

function Cabecalho() {
  const { totalItens } = useCarrinho();

  return (
    <header className="cabecalho">
      <Link to="/produtos" className="logo-leferic">
        LEFÉRIC
      </Link>

      <Link to="/carrinho" className="botao-carrinho">
        <span>🛒 Carrinho</span>
        <span className="contador-carrinho">{totalItens}</span>
      </Link>
    </header>
  );
}

export default Cabecalho;