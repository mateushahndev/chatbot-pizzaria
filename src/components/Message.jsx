import './styles/Message.css';

export default function Message({sender, message}) {

    return (
        <div className="message">
            <p>{message}</p>
        </div>
    )
}