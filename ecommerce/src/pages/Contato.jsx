import { Link } from 'react-router-dom';
import Formulario from '../components/Formulario'
import '../styles/Contato.css'

function Contato() {
  return (
    <>
      <div className='container-contato'>
        <h1 className='text-contato'>Contatos</h1>

          <Formulario />

      </div>
    </>
  );
}

export default Contato;