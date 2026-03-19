export default function ImageSender({sender}) {
    
    return (
        <div style={{width: "7%"}} className="sender-img">
            <img 
                width="100%" 
                src={sender === "user" ? "/user.png" : "/robot.png"} 
                alt="#" 
            />
        </div>
    )
}