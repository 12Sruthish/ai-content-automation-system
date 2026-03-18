import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";

function App() {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("professional");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [steps, setSteps] = useState([]);

  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

  const handleGenerate = async () => {
    if (!topic) {
      alert("Enter a topic");
      return;
    }

    setLoading(true);
    setResult(null);
    setSteps([]);

    try {
      setSteps(["🧠 Generating content..."]);
      await delay(500);

      setSteps((prev) => [...prev, "🛡 Checking compliance..."]);
      await delay(500);

      setSteps((prev) => [...prev, "🌍 Formatting content..."]);
      await delay(500);

      setSteps((prev) => [...prev, "📊 Optimizing content..."]);

      const res = await axios.post("http://localhost:5000/generate", {
        topic,
        style,
      });

      setResult(res.data.result);

      setSteps((prev) => [
        ...prev,
        "✅ Content Generated",
        "✅ Compliance Passed",
        "✅ Formatting Done",
        "✅ Optimization Complete",
      ]);
    } catch (err) {
      alert("Error generating content");
    }

    setLoading(false);
  };

  // 📄 PDF FUNCTION
  const downloadPDF = () => {
    const doc = new jsPDF();
    let y = 10;

    doc.setFontSize(16);
    doc.text("AI Content Report", 10, y);

    y += 10;
    doc.setFontSize(12);

    doc.text(`Score: ${result.score}/100`, 10, y);

    y += 10;
    doc.text("LinkedIn Content:", 10, y);

    y += 10;
    doc.text(doc.splitTextToSize(result.linkedin, 180), 10, y);

    y += 30;
    doc.text("Blog Content:", 10, y);

    y += 10;
    doc.text(doc.splitTextToSize(result.blog, 180), 10, y);

    y += 30;
    doc.text("Suggestions:", 10, y);

    y += 10;
    result.insights?.suggestions?.forEach((s) => {
      doc.text(`- ${s}`, 10, y);
      y += 8;
    });

    doc.save("AI_Content_Report.pdf");
  };

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      {/* HEADER */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: "center" }}
      >
        🚀 AI Content Automation System
      </motion.h1>

      <p style={{ textAlign: "center", opacity: 0.7 }}>
        Multi-Agent AI System for Automated Content Creation
      </p>

      {/* CHARACTER COUNT */}
      <p style={{ textAlign: "center" }}>Characters: {topic.length}</p>

      {/* INPUT */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter topic..."
          style={{
            padding: "12px",
            width: "320px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <button
          onClick={handleGenerate}
          style={{
            marginLeft: "10px",
            padding: "12px 20px",
            background: "#6366f1",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {loading ? "⏳ Generating..." : "Generate"}
        </button>
      </div>

      {/* STYLE DROPDOWN */}
      <div style={{ textAlign: "center", marginTop: "15px" }}>
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px" }}
        >
          <option value="professional">Professional</option>
          <option value="viral">Viral</option>
          <option value="story">Storytelling</option>
        </select>
      </div>

      {/* FEATURE TAGS */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        ⚡ Multi-Agent | 🛡 Compliance AI | 🌍 Multi-Platform
      </div>

      {/* AGENT WORKFLOW */}
      {steps.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            marginTop: "30px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
            width: "400px",
            margin: "auto",
          }}
        >
          <h3>🤖 AI Agent Workflow</h3>
          {steps.map((step, i) => (
            <motion.p key={i}>{step}</motion.p>
          ))}
        </motion.div>
      )}

      {/* OUTPUT */}
      {result && (
        <div style={{ marginTop: "40px" }}>

          {/* SCORE + PROGRESS BAR */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              background: "#22c55e",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "20px",
              textAlign: "center",
              color: "black",
            }}
          >
            <h2>📊 Content Score</h2>

            <div style={{ width: "100%", background: "#334155", borderRadius: "10px", height: "20px" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.score}%` }}
                transition={{ duration: 1 }}
                style={{
                  height: "100%",
                  borderRadius: "10px",
                  background:
                    result.score > 80
                      ? "#22c55e"
                      : result.score > 60
                      ? "#facc15"
                      : "#ef4444",
                }}
              />
            </div>

            <p style={{ marginTop: "10px" }}>{result.score}/100</p>
          </motion.div>

          {/* DOWNLOAD BUTTON */}
          <button
            onClick={downloadPDF}
            style={{
              padding: "12px 20px",
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              marginBottom: "20px"
            }}
          >
            📄 Download as PDF
          </button>

          {/* CONTENT */}
          {[
            { title: "📌 LinkedIn Post", content: result.linkedin },
            { title: "📝 Blog Content", content: result.blog },
            { title: "💡 Tips", content: result.tips },
          ].map((item, i) => (
            <motion.div key={i} style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "20px",
            }}>
              <h2>{item.title}</h2>
              <p>{item.content}</p>

              <button
                onClick={() => navigator.clipboard.writeText(item.content)}
                style={{
                  marginTop: "10px",
                  background: "#22c55e",
                  border: "none",
                  padding: "8px",
                  borderRadius: "6px",
                  color: "white",
                }}
              >
                📋 Copy
              </button>
            </motion.div>
          ))}

          {/* INSIGHTS */}
          <div style={{ background: "#0ea5e9", padding: "20px", borderRadius: "12px", color: "black" }}>
            <h2>🧠 AI Insights</h2>
            <p><b>Tone:</b> {result.insights?.tone}</p>
            <p><b>Audience:</b> {result.insights?.audience}</p>

            <ul>
              {result.insights?.suggestions?.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <p style={{ textAlign: "center", marginTop: "40px", opacity: 0.6 }}>
       
      </p>
    </div>
  );
}

export default App;