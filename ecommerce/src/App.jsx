import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Sobre from './pages/sobre';

import './styles/global.css';
import './styles/header.css';
import './styles/home.css';
import './styles/sobre.css';
import './styles/footer.css';

function HomePage() {
  return (
    <>
      <Home />
      <Sobre />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;