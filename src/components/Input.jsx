import './styles/Input.css';

export default function Input({onChange, onClick, value, onKeyDown}) {

    return (
        <div className="form">
            <input type="text" placeholder="Escreva a Sua Mensagem..." onChange={onChange} value={value} onKeyDown={onKeyDown}/>
            <button type="button" onClick={onClick}>Enviar</button>
        </div>
    )
}