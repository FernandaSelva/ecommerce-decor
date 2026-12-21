import { Routes, Route, Navigate } from "react-router-dom";

import Produtos from "./pages/produtos";
import DetalhesProduto from "./pages/DetalhesProduto";
import Carrinho from "./pages/Carrinho";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/produtos" />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/produtos/:id" element={<DetalhesProduto />} />
        <Route path="/carrinho" element={<Carrinho />} />
      </Routes>
    </>
  );
}

export default App;