import { Link } from 'react-router-dom';
import FormularioParceria from '../components/FormularioParceria'
import '../styles/Parceria.css'
import Header from '../components/Header';
import Footer from '../components/Footer';

function Parceria() {
  return (
    <>
  
      <div className='container-parceria-e-texto'>
        <div className='container-parceria-texto'>
            <p className='text-parceria'>Seja um parceiro da LEFÉRIC</p>
            <p className='text-parceria'>Você arquiteto, engenheiro civil, inscreva-se gratuitamente e conheça nossos modelos de parcerias.</p>
            <p className='text-parceria'>Preencha o formulário abaixo e nossa equipe entrará em contato com você.</p>
        </div>

        <div className='container-parceria'>
            <h1 className='text-parceria'>Parceria</h1>
            
            <FormularioParceria />
        </div>

      </div>
   
    </>
  );
}

export default Parceria;