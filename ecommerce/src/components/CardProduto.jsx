import "../styles/produtos.css";

function CardProduto({ produto }) {
  return (
    <article className="card-produto">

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

      </div>

    </article>
  );
}

export default CardProduto;