export default function ImageSender({sender}) {

    return (
        <div style={{width: "7%"}} className="sender-img">
            <img width="100%" src={sender == "user" ?  "../../public/user.png" : "../../public/robot.png"} alt="#" />
        </div>
    )
}