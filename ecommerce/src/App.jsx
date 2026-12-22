import { Routes, Route, Navigate } from "react-router-dom";

import Produtos from "./pages/produtos";
import DetalhesProduto from "./pages/DetalhesProduto";
import Carrinho from "./pages/Carrinho";
import Contato from './pages/Contato';
import Parceria from './pages/Parceria';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/produtos" />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/produtos/:id" element={<DetalhesProduto />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/parceria" element={<Parceria />} />
      </Routes>
    </>

  );
}

export default App;