import { createContext, useContext, useState } from "react";

const CarrinhoContext = createContext();

export function CarrinhoProvider({ children }) {
  const [carrinho, setCarrinho] = useState([]);

  function adicionarAoCarrinho(produto, quantidade = 1) {
    setCarrinho((atual) => {
      const produtoExistente = atual.find(
        (item) => item.id === produto.id
      );

      if (produtoExistente) {
        return atual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + quantidade }
            : item
        );
      }

      return [...atual, { ...produto, quantidade }];
    });
  }

  function removerDoCarrinho(id) {
    setCarrinho((atual) =>
      atual.filter((produto) => produto.id !== id)
    );
  }

  function alterarQuantidade(id, quantidade) {
    if (quantidade < 1) return;

    setCarrinho((atual) =>
      atual.map((produto) =>
        produto.id === id
          ? { ...produto, quantidade }
          : produto
      )
    );
  }

  function limparCarrinho() {
    setCarrinho([]);
  }

  const totalItens = carrinho.reduce(
    (total, produto) => total + produto.quantidade,
    0
  );

  const valorTotal = carrinho.reduce(
    (total, produto) => total + produto.preco * produto.quantidade,
    0
  );

  return (
    <CarrinhoContext.Provider
      value={{
        carrinho,
        adicionarAoCarrinho,
        removerDoCarrinho,
        alterarQuantidade,
        limparCarrinho,
        totalItens,
        valorTotal,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  return useContext(CarrinhoContext);
}