import { useCarrinho } from "../context/CarrinhoContext";
import { useNavigate } from "react-router-dom";
import "../styles/carrinho.css";
import Header from '../components/Header';
import Footer from '../components/Footer';

function Carrinho() {
  const navegar = useNavigate();

  const {
    carrinho,
    removerDoCarrinho,
    alterarQuantidade,
    limparCarrinho,
    totalItens,
    valorTotal,
  } = useCarrinho();

  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return (

    <main className="pagina-carrinho">
      <section className="secao-carrinho">

        <h1>Meu Carrinho</h1>

        <p className="subtitulo-carrinho">
          Confira os produtos que você selecionou.
        </p>

        {carrinho.length === 0 ? (

          <div className="carrinho-vazio">
            <h2>Seu carrinho está vazio!</h2>

            <p>
              Você ainda não adicionou nenhum produto.
            </p>

            <button onClick={() => navegar("/produtos")}>
              Ver produtos
            </button>
          </div>

        ) : (

          <div className="conteudo-carrinho">

            <div className="lista-carrinho">

              {carrinho.map((produto) => (

                <article className="item-carrinho" key={produto.id}>

                  <img
                    src={produto.imagem}
                    alt={produto.nome}
                    className="imagem-carrinho"
                  />

                  <div className="informacoes-carrinho">

                    <span>{produto.categoria}</span>

                    <h3>{produto.nome}</h3>

                    <strong>
                      {formatarPreco(produto.preco)}
                    </strong>

                    <div className="quantidade-carrinho">

                      <button
                        onClick={() =>
                          alterarQuantidade(
                            produto.id,
                            produto.quantidade - 1
                          )
                        }
                        disabled={produto.quantidade <= 1}
                      >
                        -
                      </button>

                      <span>{produto.quantidade}</span>

                      <button
                        onClick={() =>
                          alterarQuantidade(
                            produto.id,
                            produto.quantidade + 1
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                    <p className="subtotal-item">
                      Subtotal:{" "}
                      {formatarPreco(
                        produto.preco * produto.quantidade
                      )}
                    </p>

                  </div>

                  <button
                    className="botao-remover"
                    onClick={() => removerDoCarrinho(produto.id)}
                  >
                    Remover
                  </button>

                </article>

              ))}

            </div>

            <aside className="resumo-carrinho">

              <h2>Resumo do pedido</h2>

              <div className="linha-resumo">
                <span>Quantidade de itens:</span>
                <span>{totalItens}</span>
              </div>

              <div className="linha-resumo">
                <span>Subtotal:</span>
                <span>{formatarPreco(valorTotal)}</span>
              </div>

              <div className="linha-total">
                <strong>Total:</strong>
                <strong>{formatarPreco(valorTotal)}</strong>
              </div>

              <button
                className="botao-finalizar"
                onClick={() => alert("Finalização de pedido em desenvolvimento!")}
              >
                Finalizar pedido
              </button>

              <button
                className="botao-continuar"
                onClick={() => navegar("/produtos")}
              >
                Continuar comprando
              </button>

              <button
                className="botao-limpar"
                onClick={limparCarrinho}
              >
                Limpar carrinho
              </button>

            </aside>

          </div>

        )}

      </section>
    </main>
  
  );
}

export default Carrinho;