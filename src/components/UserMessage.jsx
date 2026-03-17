import Message from './Message';
import ImageSender from './ImageSender';
import './styles/UserMessage.css';

const sender = "user";

export default function UserMessage({message}) {

    return (
        <div className="user-message">
            <Message sender={sender} message={message} />
            <ImageSender sender={sender} />
        </div>
    )
}