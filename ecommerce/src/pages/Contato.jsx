import { Link } from 'react-router-dom';
import Formulario from '../components/Formulario'
import '../styles/Contato.css'
import Header from '../components/Header';
import Footer from '../components/Footer';

function Contato() {
  return (
      <div className='container-contato'>
        <h1 className='text-contato'>Contatos</h1>

          <Formulario />

      </div>
      
  );
}

export default Contato;