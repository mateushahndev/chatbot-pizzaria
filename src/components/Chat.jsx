import UserMessage from './UserMessage';
import RobotMessage from './RobotMessage';
import './styles/Chat.css';

export default function Chat({messages}) {
    return (
        <section className="chat">
            {
                messages.map((msg, index) => {
                    if (msg.sender === 'user') {
                        return <UserMessage key={index} message={msg.text} />;
                    } else {
                        return <RobotMessage key={index} message={msg.text} />;
                    }
                })
            }
        </section>
    )
}