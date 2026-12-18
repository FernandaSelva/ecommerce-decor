import { useState } from "react";
import produtos from "../data/produtos";
import CardProduto from "../components/CardProduto";
import FiltroCategoria from "../components/FiltroCategoria";
import "../styles/produtos.css";

function Produtos() {

  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");

  const categorias = [
    "Todos",
    ...new Set(produtos.map((produto) => produto.categoria))
  ];
  console.log("Categorias:", categorias);

  const produtosFiltrados =
    categoriaSelecionada === "Todos"
      ? produtos
      : produtos.filter(
          (produto) => produto.categoria === categoriaSelecionada
        );

  return (
    <main className="pagina-produtos">

      <section className="secao-produtos">

        <h1>Nossos Produtos</h1>

        <p>
          Encontre soluções para transformar e decorar seus ambientes.
        </p>

        <FiltroCategoria
          categorias={categorias}
          categoriaSelecionada={categoriaSelecionada}
          aoSelecionar={setCategoriaSelecionada}
        />

        <div className="lista-produtos">

          {produtosFiltrados.map((produto) => (
            <CardProduto
              key={produto.id}
              produto={produto}
            />
          ))}

        </div>

      </section>

    </main>
  );
}

export default Produtos;