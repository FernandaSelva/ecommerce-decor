import { useNavigate } from "react-router-dom";

function CardProduto({ produto }) {
  const navegar = useNavigate();

  return (
    <article
      className="card-produto"
      onClick={() => navegar(`/produtos/${produto.id}`)}
    >
      <img
        src={produto.imagem}
        alt={produto.nome}
        className="imagem-produto"
      />

      <div className="informacoes-produto">
        <span className="categoria-produto">
          {produto.categoria}
        </span>

        <h3>{produto.nome}</h3>

        <p>{produto.descricao}</p>

        <strong>
          R$ {produto.preco.toFixed(2).replace(".", ",")}
        </strong>

        <button
          type="button"
          className="botao-detalhes"
          onClick={(evento) => {
            evento.stopPropagation();
            navegar(`/produtos/${produto.id}`);
          }}
        >
          Ver detalhes
        </button>
      </div>
    </article>
  );
}

export default CardProduto;