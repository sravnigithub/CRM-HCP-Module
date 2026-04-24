
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setData } from "./redux/interactionSlice";
import "./App.css";
import ChatBox from "./ChatBox";

const API_BASE_URL = "http://localhost:8001";

function App() {
  const dispatch = useDispatch();
  const reduxData = useSelector((state) => state.interaction);
  
  const [form, setForm] = useState({
    hcp: "",
    interaction_type: "Meeting",
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    attendees: "",
    topics: "",
    sentiment: "Neutral",
    outcomes: "",
    follow_up: ""
  });

  const [materials, setMaterials] = useState([]);
  const [samples, setSamples] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [suggestions, setSuggestions] = useState([
    "Schedule follow-up meeting in 2 weeks",
    "Send OncoBoost Phase III PDF",
    "Add Dr. Sharma to advisory board invite list"
  ]);

  // Sync redux state to local form if updated by AI
  useEffect(() => {
    if (Object.keys(reduxData).length > 0) {
      setForm(prev => ({ ...prev, ...reduxData }));
    }
  }, [reduxData]);

  const handleAIData = async (text) => {
    try {
      setChatMessages(prev => [...prev, { sender: 'user', text }]);

      const res = await fetch(`${API_BASE_URL}/ai`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: text, context: form })
      });

      const resData = await res.json();
      const output = resData?.output || {};
      const action = output.action || "log";
      const aiData = output.data;

      if (!aiData) return;

      if (action === "log" || action === "edit") {
        const updatedData = action === "log" ? {
          hcp: aiData.hcp_name || form.hcp,
          interaction_type: aiData.interaction_type || form.interaction_type,
          attendees: aiData.attendees || form.attendees,
          topics: aiData.topics || form.topics,
          sentiment: aiData.sentiment || form.sentiment,
          outcomes: aiData.outcomes || form.outcomes,
          follow_up: aiData.follow_up || form.follow_up
        } : aiData;

        dispatch(setData(updatedData));
        
        if (aiData.materials) {
            setMaterials(aiData.materials.split(",").map(m => m.trim()).filter(Boolean));
        }
        if (aiData.samples) {
            setSamples(aiData.samples.split(",").map(s => s.trim()).filter(Boolean));
        }

        setChatMessages(prev => [...prev, { sender: 'ai', text: `Form updated (${action}).` }]);
      } else if (action === "history" || action === "summary") {
        setChatMessages(prev => [...prev, { sender: 'ai', text: typeof aiData === 'string' ? aiData : JSON.stringify(aiData) }]);
      } else if (action === "suggest") {
        setSuggestions(Array.isArray(aiData) ? aiData : []);
        setChatMessages(prev => [...prev, { sender: 'ai', text: 'New suggestions added below.' }]);
      }

    } catch (err) {
      setChatMessages(prev => [...prev, { sender: 'ai', text: 'Error connecting to AI service.' }]);
    }
  };

  const handleSave = async () => {
    try {
        const res = await fetch(`${API_BASE_URL}/save`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...form, materials, samples })
        });
        const data = await res.json();
        if (data.status === "success") {
            alert("Interaction saved successfully!");
        } else {
            alert("Error saving: " + data.message);
        }
    } catch (err) {
        alert("Failed to connect to backend.");
    }
  };

  return (
    <div className="app-container">
      <header className="page-header">
        <h1>Log HCP Interaction</h1>
      </header>

      <div className="dashboard-layout">
        {/* LEFT COLUMN */}
        <div className="form-column">
          <div className="card main-form">
            <div className="card-header">Interaction Details</div>

            <div className="form-row">
              <div className="form-group flex-2">
                <label>HCP Name</label>
                <input
                  value={form.hcp}
                  onChange={(e) => setForm({ ...form, hcp: e.target.value })}
                  placeholder="Search or select HCP..."
                />
              </div>
              <div className="form-group flex-1">
                <label>Interaction Type</label>
                <select 
                  value={form.interaction_type} 
                  onChange={(e) => setForm({...form, interaction_type: e.target.value})}
                >
                  <option>Meeting</option>
                  <option>Call</option>
                  <option>Email</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={form.date} 
                  onChange={(e) => setForm({...form, date: e.target.value})} 
                />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input 
                  type="time" 
                  value={form.time} 
                  onChange={(e) => setForm({...form, time: e.target.value})} 
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label>Attendees</label>
              <input
                value={form.attendees}
                onChange={(e) => setForm({ ...form, attendees: e.target.value })}
                placeholder="Enter names or search..."
              />
            </div>

            <div className="form-group full-width">
              <label>Topics Discussed</label>
              <textarea
                value={form.topics}
                onChange={(e) => setForm({ ...form, topics: e.target.value })}
                placeholder="Enter key discussion points..."
              />
            </div>

            <button className="voice-note-btn">
              <span>✨</span> Summarize from Voice Note (Requires Consent)
            </button>

            <div className="assets-section">
              <div className="section-subtitle">Materials Shared / Samples Distributed</div>
              
              <div className="asset-box">
                <div className="asset-header">
                  <span>Materials Shared</span>
                  <button className="asset-action-btn">🔍 Search/Add</button>
                </div>
                <div className="asset-list">
                  {materials.length > 0 ? (
                    materials.map((m, i) => <span key={i} className="asset-tag">{m}</span>)
                  ) : (
                    <span className="empty-text">No materials added.</span>
                  )}
                </div>
              </div>

              <div className="asset-box">
                <div className="asset-header">
                  <span>Samples Distributed</span>
                  <button className="asset-action-btn">➕ Add Sample</button>
                </div>
                <div className="asset-list">
                  {samples.length > 0 ? (
                    samples.map((s, i) => <span key={i} className="asset-tag sample">{s}</span>)
                  ) : (
                    <span className="empty-text">No samples added.</span>
                  )}
                </div>
              </div>
            </div>

            <div className="sentiment-section">
              <div className="section-subtitle">Observed/Inferred HCP Sentiment</div>
              <div className="sentiment-options">
                {[
                  { label: "Positive", emoji: "😊", color: "#52c41a" },
                  { label: "Neutral", emoji: "😐", color: "#faad14" },
                  { label: "Negative", emoji: "☹️", color: "#ff4d4f" }
                ].map(s => (
                  <label key={s.label} className={`sentiment-label ${form.sentiment === s.label ? 'active' : ''}`}>
                    <input 
                      type="radio" 
                      name="sentiment" 
                      value={s.label}
                      checked={form.sentiment === s.label}
                      onChange={() => setForm({...form, sentiment: s.label})}
                      style={{ display: 'none' }}
                    />
                    <span className="sentiment-circle" style={{ borderColor: form.sentiment === s.label ? s.color : '#ddd' }}>
                      {form.sentiment === s.label && <div className="dot" style={{ backgroundColor: s.color }} />}
                    </span>
                    <span className="emoji">{s.emoji}</span>
                    <span className="text">{s.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group full-width">
              <label>Outcomes</label>
              <textarea 
                value={form.outcomes} 
                onChange={e => setForm({...form, outcomes: e.target.value})} 
                placeholder="Key outcomes or agreements..."
              />
            </div>

            <div className="form-group full-width">
              <label>Follow-up Actions</label>
              <textarea 
                value={form.follow_up} 
                onChange={e => setForm({...form, follow_up: e.target.value})} 
                placeholder="Enter next steps or tasks..."
              />
            </div>

            <div className="ai-suggestions-list">
                <div className="ai-title">AI Suggested Follow-ups:</div>
                <ul>
                    {suggestions.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
            </div>
            
            <button className="save-btn-large" onClick={handleSave}>Save Interaction</button>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="chat-column">
          <ChatBox onLog={handleAIData} messages={chatMessages} />
        </div>
      </div>
    </div>
  );
}

export default App;
