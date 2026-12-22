import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import produtos from "../data/produtos";
import { useCarrinho } from "../context/CarrinhoContext";
import "../styles/detalhesProdutos.css";
import Header from '../components/Header';
import Footer from '../components/Footer';

function DetalhesProduto() {
  const { id } = useParams();
  const navegar = useNavigate();

  const [quantidade, setQuantidade] = useState(1);

  const { adicionarAoCarrinho } = useCarrinho();

  const produto = produtos.find((item) => item.id === Number(id));

  if (!produto) {
    return <h2>Produto não encontrado.</h2>;
  }

  function solicitarOrcamento() {
    const telefone = "5521999999999";

    const mensagem = `Olá! Gostaria de solicitar um orçamento para:
${produto.nome}
Quantidade: ${quantidade}
Valor unitário: R$ ${produto.preco.toFixed(2).replace(".", ",")}`;

    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
  }

  function adicionarProduto() {
    adicionarAoCarrinho(produto, quantidade);
    alert("Produto adicionado ao carrinho!");
  }

  return (
   
    <main className="pagina-detalhes">

      <button
        className="botao-voltar"
        onClick={() => navegar("/produtos")}
      >
        ← Voltar aos produtos
      </button>

      <section className="detalhes-container">

        <img
          src={produto.imagem}
          alt={produto.nome}
          className="detalhes-imagem"
        />

        <div className="detalhes-informacoes">

          <span>{produto.categoria}</span>

          <h1>{produto.nome}</h1>

          <p>{produto.descricao}</p>

          <strong>
            R$ {produto.preco.toFixed(2).replace(".", ",")}
          </strong>

          <div className="controle-quantidade">

            <label>Quantidade:</label>

            <button
              onClick={() =>
                setQuantidade((atual) => Math.max(1, atual - 1))
              }
            >
              -
            </button>

            <span>{quantidade}</span>

            <button
              onClick={() => setQuantidade((atual) => atual + 1)}
            >
              +
            </button>

          </div>

          <button
            className="botao-orcamento"
            onClick={adicionarProduto}
          >
            Adicionar ao carrinho
          </button>

          <button
            className="botao-orcamento"
            onClick={solicitarOrcamento}
          >
            Solicitar orçamento pelo WhatsApp
          </button>

        </div>

      </section>

    </main>
    
  );
}

export default DetalhesProduto;