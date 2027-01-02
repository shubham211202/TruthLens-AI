import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [databaseStatus, setDatabaseStatus] = useState("Checking...");

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {
          throw new Error("Backend unavailable");
        }

        const data = await response.json();
        setBackendStatus(data.status);
      } catch {
        setBackendStatus("Disconnected");
      }
    }

    async function checkDatabase() {
      try {
        const response = await fetch(`${API_URL}/health/db`);

        if (!response.ok) {
          throw new Error("Database unavailable");
        }

        const data = await response.json();
        setDatabaseStatus(data.status);
      } catch {
        setDatabaseStatus("Disconnected");
      }
    }

    checkBackend();
    checkDatabase();
  }, []);

  return (
    <div className="container">
      <h1>TruthLens AI</h1>

      <p>
        Adaptive Multilayer Digital Media Trust
        Intelligence Platform
      </p>

      <div className="status-card">
        <h2>System Status</h2>

        <p>Frontend: Running</p>
        <p>Backend: {backendStatus}</p>
        <p>Database: {databaseStatus}</p>
      </div>
    </div>
  );
}

export default App;