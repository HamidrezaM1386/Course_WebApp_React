import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { MessageCircle, X, Send, Loader2, Smile } from "lucide-react";
import { toastError } from "../../utils/showToast";
import { useProfileInfo } from "../../queries/useProfile";
import { useCoursesWithPagination } from "../../queries/useCourses";
import {
  BASE_SYSTEM_PROMPT,
  formatProductsForAI,
} from "../../utils/chatbotKnowledge";
import logoIcon from "../../assets/images/Logo.svg";
import "../../style/App.css";

const openRouterApi = axios.create({
  baseURL: "https://openrouter.ai/api/v1",
  headers: {
    "Content-Type": "application/json",
    "HTTP-Referer": "http://localhost:5173",
    "X-Title": "Academy Chatbot",
  },
});

const EMOJIS = [
  "😊",
  "😂",
  "🤔",
  "👍",
  "🙏",
  "❤️",
  "🔥",
  "🎉",
  "😍",
  "😎",
  "😢",
  "🙌",
];

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: profile } = useProfileInfo();
  const [showEmojis, setShowEmojis] = useState(false);

  const { data: coursesData, isLoading: isLoadingCourses } =
    useCoursesWithPagination({});

  const [knowledgeContext, setKnowledgeContext] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "سلام من دستیار آکادمی بحر هستم. درمورد دوره ها هر سوالی داشتی بپرس",
      timestamp: new Date().toISOString(),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    console.log("دیتای خام دوره ها:", coursesData);
    const coursesList = coursesData?.courses || coursesData;
    console.log("لیست استخراج شده:", coursesList);

    if (Array.isArray(coursesList) && coursesList.length > 0) {
      const formatted = formatProductsForAI(coursesList);
      setKnowledgeContext(formatted);
    }
  }, [coursesData]);

  const formatTime = (isoString) => {
    const data = new Date(isoString);
    return data.toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading || isLoadingCourses) return;

    const userMessage = {
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setShowEmojis(false);
    setIsLoading(true);

    try {
      const finalSystemPrompt = `${BASE_SYSTEM_PROMPT}\n${knowledgeContext}`;

      const apiMessages = newMessages.map(({ role, content }) => ({
        role,
        content,
      }));

      const response = await openRouterApi.post(
        "/chat/completions",
        {
          model: "nvidia/nemotron-3-ultra-550b-a55b:free",
          messages: [
            { role: "system", content: finalSystemPrompt },
            ...apiMessages,
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          },
        },
      );

      const assistantMessage = {
        role: "assistant",
        content: response.data.choices[0].message.content,
        timestamp: new Date().toISOString(),
      };
      setMessages([...newMessages, assistantMessage]);
    } catch (error) {
      toastError(
        "ارتباط با دستیار پشتیبانی برقرار نشد. لطفا دوباره تلاش کنید.",
      );

      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "متاسفانه در حال حاضر مشکلی پیش اومده لطفا دوباره تلاش کن",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const addEmoji = (emoji) => {
    setInput((prev) => prev + emoji);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50" dir="rtl">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-primary text-default-light w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-purple-primary-hover transition-colors"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {isOpen && (
        <div className="absolute bottom-20 left-0 w-80 h-96 bg-dashboard-box-bg rounded-2xl shadow-2xl border border-gray-gray100 flex flex-col overflow-hidden">
          <div className="bg-purple-primary text-white px-4 py-3 flex items-center gap-2 font-[DanaNumberBold]">
            <img
              src={logoIcon}
              alt="Logo"
              className="w-6 h-6 object-contain bg-default-light rounded-full p-0.5"
            />
            پشتیبانی آکادمی بحر
          </div>

          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3 custom-scrollbar bg-background-default">
            {messages.map((msg, index) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={index}
                  className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-gray-gray100 flex items-center justify-center border border-default-black">
                    {isUser ? (
                      profile?.userPicture?.at(-1)?.puctureAddress ? (
                        <img
                          src={profile?.userPicture?.at(-1)?.puctureAddress}
                          alt="User"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-[KalamehNumberBold] text-purple-primary">
                          {profile?.fName?.charAt(0) || "U"}
                        </span>
                      )
                    ) : (
                      <img
                        src={logoIcon}
                        alt="Bot"
                        className="w-full h-full object-contain p-0.5 bg-default-light"
                      />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] p-2.5 rounded-xl text-sm shadow-sm ${
                      isUser
                        ? "bg-purple-primary text-white rounded-br-sm"
                        : "bg-dashboard-box-bg text-default-black border border-gray-gray100 rounded-bl-sm"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    <span
                      className={`block text-[10px] mt-1 ${isUser ? "text-white text-left" : "text-gray-gray400 text-right"}`}
                    >
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="bg-gray-gray100 text-default-black self-start p-2 rounded-xl text-sm flex items-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                در حال نوشتن...
              </div>
            )}
            <div ref={messagesEndRef}></div>
          </div>

          <div className="p-2 border-t border-gray-gray100 bg-dashboard-box-bg relative">
            {showEmojis && (
              <div className="absolute bottom-full left-0 w-full p-2 bg-dashboard-box-bg border-t border-gray-gray100 shadow-inner flex flex-wrap gap-1">
                {EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => addEmoji(emoji)}
                    className="text-xl p-1 hover:bg-gray-gray100 rounded transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
            <div className="flex gap-1">
              <button
                onClick={() => setShowEmojis(!showEmojis)}
                className={`p-2 rounded-lg transition-colors ${showEmojis ? "text-purple-primary bg-purple-primary-bg" : "text-gray-gray400 hover:text-purple-primary"}`}
              >
                <Smile size={20} />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="سوالت رو بپرس..."
                className="flex-1 bg-background-default rounded-lg px-3 py-2 text-sm outline-none border border-gray-gray100 focus:border-purple-primary text-default-black"
              />

              <button
                onClick={sendMessage}
                disabled={isLoading || isLoadingCourses}
                className="bg-purple-primary text-default-light px-3 py-2 rounded-lg text-sm disabled:opacity-50 flex items-center justify-center"
              >
                {isLoadingCourses ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
