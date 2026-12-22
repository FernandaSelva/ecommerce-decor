import { useState } from 'react';
import '../styles/Formulario.css'

function Formulario() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [erro, setErro] = useState('');
    const [erroEmail, setErroEmail] = useState('');
    const [sucesso, setSucesso] = useState('');

    function handleEnviar(e) {
        e.preventDefault();
        setSucesso('');

        // Validação
        let valido = true;

        if (!nome.trim() || !email.trim() || !mensagem.trim()) {
            setErro('Preencha todos os campos.');
            valido = false;
        } else {setErro('');}

        if (!/\S+@\S+\.\S+/.test(email.trim())){
            setErroEmail('E-mail invalido!');
            valido = false;
        } else {setErroEmail('');}

        if (!valido) {
            return;
        }

        // "Simulação de envio"
        setSucesso('Mensagem enviada com sucesso!');
        setNome('');
        setEmail('');
        setMensagem('');
    }

    return (
        <form className='contato-form' onSubmit={handleEnviar}>
            <div className='form-card-contato'>  
                <div className='form-lin-contato'>
                    <label htmlFor="nome">Nome:</label>
                    <input 
                        className="campo-contato"
                        type="text"
                        id="nome"
                        placeholder='nome'
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        autoComplete="off"
                    />
                </div>

                <div className='form-lin-contato'>
                    <label htmlFor="email">E-mail:</label>
                    <input
                        className="campo-contato"
                        type="text"
                        id="email"
                        placeholder='email@exemplo.com'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="off"
                    />
                    {erroEmail && <p id='regex-erro-contato'>{erroEmail}</p>}
                </div>
                
                
                <div className='form-lin-men-contato'>
                    <label htmlFor="mensagem-contato">Mensagem:</label>

                        <textarea
                            id="mensagem-contato"
                            placeholder='Deixe sua mensagem aqui.'
                            value={mensagem}
                            onChange={(e) => setMensagem(e.target.value)}
                        />

                </div>

                {erro && <p id='p-erro'>{erro}</p>}
                {sucesso && <p id='p-sucesso'>{sucesso}</p>}

                <button className='btn-submit' type="submit">Enviar</button>
            </div>
        </form>
    );
}

export default Formulario;   