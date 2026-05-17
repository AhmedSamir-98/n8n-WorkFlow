import React, { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function App() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const WEBHOOK_URL =
    "https://ahmedsamir98.app.n8n.cloud/webhook/research-agent";

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await axios.post(WEBHOOK_URL, {
        topic,
      });

      setResult(response.data);
    } catch (err) {
      setError("an error has occured");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <h1>Research Agent UI</h1>
      <p>input what you want to search about</p>

      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="EX: Artificial Intelligence in Healthcare"
          required
          type="text"
          className="input input-success m-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary my-2"
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            "Search"
          )}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div className="bg-base text-white w-3/4">
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

export default App;
