import {useState} from "react";
import {Chatbot} from "supersimpledev";
import LoadingSpinner from "../assets/loading-spinner.gif";
import "./ChatInput.css";
import dayjs from "dayjs";

export function ChatInput({chatMessages, setChatMessages}) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }
  async function sendMessage() {
    if (isLoading || inputText === "") {
      return;
    }
    setIsLoading(true);

    setInputText("");

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ];
    setChatMessages(newChatMessages);

    setChatMessages([
      ...newChatMessages,
      {
        message: <img className="loading-img" src={LoadingSpinner} />,
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);

    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ]);
    setIsLoading(false);
  }

  function handleKeyDownEvent(event) {
    if (event.key === "Enter") {
      sendMessage();
    }
    if (event.key === "Escape") {
      setInputText("");
    }
  }

  function handleClear() {
    setChatMessages([]);
  }

  return (
    <div className="container">
      <input
        className="chat-input"
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        disabled={isLoading}
        onKeyDown={handleKeyDownEvent}
      />
      <button className="send-btn" onClick={sendMessage}>
        Send
      </button>
      <button className="clear-btn" onClick={handleClear}>Clear</button>
    </div>
  );
}
