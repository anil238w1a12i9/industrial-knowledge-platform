import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import axios from "axios";

export default function App() {

  const [file, setFile] = useState(null);
  const [uploaded, setUploaded] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const uploadPDF = async () => {

    if (!file) {
      alert("Please choose a PDF.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {

      const res = await axios.post(
        "http://127.0.0.1:5000/upload",
        formData
      );

      setUploaded(file.name);
      setMessages([]);

      alert(res.data.message);

    } catch (err) {

      console.log(err);
      alert("Upload Failed");

    }

    setLoading(false);

  };

  const askQuestion = async (question) => {

    if (!uploaded) {
      alert("Upload a document first.");
      return;
    }

    if (!question.trim()) return;

    setLoading(true);

    try {

      const res = await axios.post(
        "http://127.0.0.1:5000/chat",
        {
          question,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          question,
          answer: res.data.answer,
          sources: res.data.sources || [],
        },
      ]);

    } catch (err) {

      console.log(err);
      alert("Chat Failed");

    }

    setLoading(false);

  };

  const newDocument = () => {

    setUploaded("");
    setFile(null);
    setMessages([]);

  };

  return (

    <div className="app">

      <Sidebar
        uploaded={uploaded}
        setFile={setFile}
        uploadPDF={uploadPDF}
        newDocument={newDocument}
      />

      <ChatWindow
        messages={messages}
        askQuestion={askQuestion}
        loading={loading}
      />

    </div>

  );

}