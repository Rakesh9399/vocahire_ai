import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { submitAnswer, endInterview } from "../api/interviewApi";
import { startSpeech } from "../utils/speechToText";

export default function Interview() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [question, setQuestion] = useState(state.firstQuestion);
  const [questionId, setQuestionId] = useState(state.questionId);
  const [sessionId] = useState(state.sessionId);

  const [answer, setAnswer] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [time, setTime] = useState(0);

  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const chatEndRef = useRef();

  const SILENCE_DELAY = 5000;

  // 🎥 CAMERA
  useEffect(() => {
    const initCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    };

    initCamera();

    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  // ⏱ TIMER
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 🔥 AUTO SUBMIT
  const autoSubmit = async (finalAnswer) => {
    if (!finalAnswer.trim()) return;

    recognitionRef.current?.stop();

    setMessages((prev) => [
      ...prev,
      { type: "user", text: finalAnswer },
    ]);

    try {
      setLoading(true);

      const res = await submitAnswer({
        sessionId,
        questionId,
        answer: finalAnswer,
      });

      setQuestion(res.data.nextQuestion);
      setQuestionId(res.data.nextQuestionId);
      setAnswer("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 MAIN LOGIC (VOICE + STT + AUTO SUBMIT)
  useEffect(() => {
    if (!question) return;

    // ❌ stop previous recognition
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    // 💬 add AI message (avoid duplicate)
    setMessages((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].text === question) {
        return prev;
      }
      return [...prev, { type: "ai", text: question }];
    });

    setAnswer("");

    // 🔊 SPEAK (same as your working code)
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(question);
    utterance.lang = "en-US";

    utterance.onend = () => {
      recognitionRef.current = startSpeech((text) => {
        setAnswer(text);

        // reset silence timer
        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current);
        }

        // ⏱ silence detect
        silenceTimerRef.current = setTimeout(() => {
          autoSubmit(text);
        }, SILENCE_DELAY);
      });
    };

    speechSynthesis.speak(utterance);

  }, [question]);

  // 💬 AUTO SCROLL
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, answer]);

  // 🔴 END INTERVIEW
  const finish = async () => {
    recognitionRef.current?.stop();
    speechSynthesis.cancel();

    streamRef.current?.getTracks().forEach((track) => track.stop());

    await endInterview({ sessionId });
    navigate("/admin/summary", { state: { sessionId } });
  };

  return (
    <div className="min-h-[75vh] flex bg-white rounded-xl text-gray-900 dark:bg-slate-900 dark:text-white">

      {/* LEFT */}
      <div className="w-1/2 p-6 flex flex-col justify-between">

        <div className="bg-gray-100 dark:bg-slate-800 rounded-xl overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full h-[400px] object-cover"
          />
        </div>

        <div className="mt-4 text-center text-indigo-500 font-semibold">
          ⏱ {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
        </div>

        <button
          onClick={finish}
          className="mt-4 bg-red-600 py-2 rounded"
        >
          End Interview
        </button>

      </div>

      {/* RIGHT CHAT */}
      <div className="w-1/2 border-l flex flex-col">

        <div className="p-4 font-semibold">Interview Chat</div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.type === "user" ? "justify-end" : ""}`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs ${
                  msg.type === "ai"
                    ? "bg-gray-200 dark:bg-slate-700"
                    : "bg-indigo-600 text-white"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {answer && (
            <div className="flex justify-end">
              <div className="bg-indigo-400 px-4 py-2 rounded-lg">
                {answer}
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

      </div>

    </div>
  );
}