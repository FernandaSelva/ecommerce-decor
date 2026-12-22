import { useState } from "react";
import produtos from "../data/produtos";
import CardProduto from "../components/CardProduto";
import FiltroCategoria from "../components/FiltroCategoria";
import "../styles/produtos.css";
import Header from '../components/Header';
import Footer from '../components/Footer';

function Produtos() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [ordenacao, setOrdenacao] = useState("padrao");

  // Criando as categorias sem repetir
  const categorias = [
    "Todos",
    ...new Set(produtos.map((produto) => produto.categoria))
  ];

  // Filtrando por categoria e pesquisa
  const produtosFiltrados = produtos.filter((produto) => {
    const correspondeCategoria =
      categoriaSelecionada === "Todos" ||
      produto.categoria === categoriaSelecionada;

    const correspondeBusca = produto.nome
      .toLowerCase()
      .includes(busca.toLowerCase());

    return correspondeCategoria && correspondeBusca;
  });

  // Ordenando os produtos
  const produtosOrdenados = [...produtosFiltrados];

  if (ordenacao === "menor-preco") {
    produtosOrdenados.sort((a, b) => a.preco - b.preco);
  }

  if (ordenacao === "maior-preco") {
    produtosOrdenados.sort((a, b) => b.preco - a.preco);
  }

  if (ordenacao === "alfabetica") {
    produtosOrdenados.sort((a, b) =>
      a.nome.localeCompare(b.nome)
    );
  }

  return (
    <>
    
    <main className="pagina-produtos">
      <section className="secao-produtos">

        <h1>Nossos Produtos</h1>

        <p>
          Encontre soluções para transformar e decorar seus ambientes.
        </p>

        {/* Campo de busca */}
        <input
          type="text"
          id="busca-produto"
          name="busca-produto"
          placeholder="Buscar produto..."
          className="campo-busca"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />

        {/* Ordenação */}
        <div className="ordenacao-produtos">
          <label htmlFor="ordenacao">Ordenar por:</label>

          <select
            id="ordenacao"
            value={ordenacao}
            onChange={(evento) => setOrdenacao(evento.target.value)}
          >
            <option value="padrao">Padrão</option>
            <option value="menor-preco">Menor preço</option>
            <option value="maior-preco">Maior preço</option>
            <option value="alfabetica">Ordem alfabética</option>
          </select>
        </div>

        {/* Filtros de categoria */}
        <FiltroCategoria
          categorias={categorias}
          categoriaSelecionada={categoriaSelecionada}
          aoSelecionar={setCategoriaSelecionada}
        />

        {/* Lista de produtos */}
        <div className="lista-produtos">
          {produtosOrdenados.length > 0 ? (
            produtosOrdenados.map((produto) => (
              <CardProduto
                key={produto.id}
                produto={produto}
              />
            ))
          ) : (
            <p className="nenhum-produto">
              Nenhum produto encontrado.
            </p>
          )}
        </div>

      </section>
    </main>
   
    </>
  );
}

export default Produtos;