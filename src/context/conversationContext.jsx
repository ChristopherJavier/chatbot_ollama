import { createContext, useContext, useState } from "react";

const ConversationContext = createContext();

export const ConversationProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isStarted, setIsStarted] = useState(false);

  const startConversation = () => setIsStarted(true);

  const addMessage = (role, content) => {
    setMessages((prev) => [...prev, { role, content }]);
    if (!isStarted) startConversation();
  };

  return (
    <ConversationContext.Provider
      value={{
        messages,
        isStarted,
        addMessage,
      }}>
        {children}
      </ConversationContext.Provider>
  )
};

export const useConversation = () => {
  const context = useContext(ConversationContext);

    if (!context) {
      throw new Error();
    }
    return context;
};
