import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Contato from './pages/Contato';
import Parceria from './pages/Parceria';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/contato" element={<Contato />} />
        <Route path="/parceria" element={<Parceria />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;