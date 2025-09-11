import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/profile-1.jpg";
import "./ChatMessage.css";
import dayjs from "dayjs";

export function ChatMessage({message, sender,time}) {
  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && (
        <img
          src={RobotProfileImage}
          alt="robot image"
          className="chat-message-profile"
        />
      )}
      <div className="chat-message-text">
        <span> {message} </span>
        <div className="time-stamp">{dayjs(time).format('h:mma')}</div>
      </div>
      {sender === "user" && (
        <img
          src={UserProfileImage}
          alt="user image"
          className="chat-message-profile"
        />
      )}
    </div>
  );
}
