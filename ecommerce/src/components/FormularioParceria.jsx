import { useState } from 'react';
import '../styles/FormularioParceria.css'

// Marcara para telefone e Registro
function maskTelefone(value) {
  return value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{4})/, '$1-$2')
    .replace(/(\d{4})(\d{1,4})$/, '$1-$2');
}

function maskRegistro(value, profissao) {
  if (!profissao) return ''; // se não escolheu profissão, não aceita nada

  const v = value.toUpperCase();

  if (profissao === 'Arquiteto') {
    // CAU: A + 5 dígitos + - + 1 dígito 
    const digitos = v.replace(/\D/g, '').slice(0, 6);
    let resultado = 'A' + digitos.slice(0, 5);
    if (digitos.length > 5) {
      resultado += '-' + digitos.slice(5, 6);
    }
    return resultado;
  }

  if (profissao === 'Engenheiro') {
    // CREA: até 10 dígitos + / + 1 letra
    const digitos = v.replace(/\D/g, '').slice(0, 10);
    const letras = (v.match(/[A-Z]/) || [''])[0];
    let resultado = digitos;
    if (letras) {
      resultado += '/' + letras;
    }
    return resultado;
  }

  return '';
}

function FormularioParceria() {
    const [nome, setNome] = useState('');
    const [profissao, setProfissao] = useState('');
    const [registro, setRegistro] = useState('');
    const [telefone, setTelefone] = useState('');
    const [email, setEmail] = useState('');
    const [Interesse, setInteresse] = useState('');
    const [erro, setErro] = useState('');
    const [erroRegistro, setErroRegistro] = useState('');
    const [erroTelefone, setErroTelefone] = useState('');
    const [erroEmail, setErroEmail] = useState('');
    const [sucesso, setSucesso] = useState('');

    function handleEnviar(e) {
        e.preventDefault();
        setSucesso('');

        // Validação dos campo

        let valido = true;

        if (!nome.trim() || !profissao.trim() || !registro.trim() || !telefone.trim() || !email.trim() || !Interesse.trim()){
            setErro('Preencha todos os campos.');
            valido = false;
        } else {setErro('')}

        const registroNorm = registro.trim().toUpperCase();
        if (!/^(A\d{5}-\d|\d{6,10}\/[A-Z])$/.test(registroNorm)) {
            setErroRegistro('Registro inválido!');
            valido = false;
        } else {
            setErroRegistro('');
        }

        if (!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(telefone.trim())) {
            setErroTelefone('Telefone inválido!');
            valido = false;
        } else {setErroTelefone('')}

        if (!/\S+@\S+\.\S+/.test(email.trim())){
            setErroEmail('E-mail invalido!');
            valido = false;
        } else {setErroEmail('')}

        if (!valido) {
            return;
        }

        // "Simulação de envio"
        setSucesso('Enviado com sucesso!');
        setNome('');
        setProfissao('');
        setRegistro('');
        setTelefone('');
        setEmail('');
        setInteresse('');
    }

    return (
        <form className='parceria-form' onSubmit={handleEnviar}>
            <div className='form-card-parceria'>  
                <div className='form-lin-parceria'>
                    <label htmlFor="nome">Nome:</label>
                    <input 
                        className="campo-parceria"
                        type="text"
                        id="nome"
                        placeholder='nome'
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        autoComplete="off"
                    />
                </div>

                <div className='form-lin-parceria'>
                    <label htmlFor="profissao">Profissão:</label>
                    <select 
                        className={`profissao-parceria ${profissao === '' ? 'profissao-placeholder' : ''}`}

                        id="profissao"
                        value={profissao}
                        onChange={(e) => {
                            setProfissao(e.target.value);
                            setRegistro('');
                        }}
                        autoComplete="off">
                        <option id='selecione' value="">Selecione</option>
                        <option value="Arquiteto">Arquiteto</option>
                        <option value="Engenheiro">Engenheiro</option>
                    </select>
                    
                </div>

                <div className='form-lin-parceria'>
                    <label htmlFor="registro">Registro:</label>
                    <input 
                        className="campo-parceria"
                        type="text"
                        id="registro"
                        placeholder={
                            profissao === 'Arquiteto' ? 'A00000-0' : 
                            profissao === 'Engenheiro' ? '1234567/D' :
                            'Selecione a profissão primeiro'
                        }
                        value={registro}
                        onChange={(e) => setRegistro(maskRegistro(e.target.value, profissao))}
                        disabled={!profissao}
                        autoComplete="off"
                    />
                    {erroRegistro && <p className='regex-erro-parceria'>{erroRegistro}</p>}
                </div>

                <div className='form-lin-parceria'>
                    <label htmlFor="telefone">Telefone:</label>
                    <input 
                        className="campo-parceria"
                        type="text"
                        id="telefone"
                        placeholder='(00) 00000-0000'
                        value={telefone}
                        onChange={(e) => setTelefone(maskTelefone(e.target.value))}
                        autoComplete="off"
                    />
                    {erroTelefone && <p className='regex-erro-parceria'>{erroTelefone}</p>}
                </div>

                <div className='form-lin-parceria'>
                    <label htmlFor="email">E-mail:</label>
                    <input
                        className="campo-parceria"
                        type="text"
                        id="email"
                        placeholder='email@exemplo.com'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="off"
                    />
                    {erroEmail && <p className='regex-erro-parceria'>{erroEmail}</p>}
                </div>
                
                
                <div className='form-lin-men-parceria'>
                    <label htmlFor="mensagem-Interesse">Interesse na parceria:</label>

                        <textarea
                            id="mensagem-Interesse"
                            placeholder='Fale sobre o tipo de parceria que você tem em mente.'
                            value={Interesse}
                            onChange={(e) => setInteresse(e.target.value)}
                        />

                </div>

                {erro && <p id='p-erro-parceria'>{erro}</p>}
                {sucesso && <p id='p-sucesso-parceria'>{sucesso}</p>}

                <button className='btn-submit' type="submit">Enviar</button>
            </div>
        </form>
    );
}

export default FormularioParceria;