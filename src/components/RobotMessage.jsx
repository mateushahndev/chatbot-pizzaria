// RobotMessage.jsx
import Message from './Message';
import ImageSender from './ImageSender';
import './styles/RobotMessage.css';

const sender = "robot";

export default function RobotMessage({message}) {
    return (
        <div className="robot-message">
            <ImageSender sender={sender} />
            <Message sender={sender} message={message} />
        </div>
    )
}