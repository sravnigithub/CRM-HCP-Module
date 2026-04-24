# AI-First HCP CRM Dashboard

An intelligent, modern Healthcare Professional (HCP) CRM module designed for field representatives. This application streamlines interaction logging through a combination of structured forms and an AI conversational assistant, ensuring high-quality data capture with minimal effort.

![Preview](https://via.placeholder.com/1200x600.png?text=AI+CRM+HCP+Dashboard+Preview)

## 🚀 Features

- **AI-Powered Interaction Logging**: Log complex meetings simply by chatting with an intelligent agent.
- **Structured Data Entry**: Comprehensive forms for detailed interaction tracking (Materials, Samples, Sentiment, etc.).
- **Professional Dashboard**: A premium, light-themed glassmorphism UI designed for clinical environments.
- **Real-time Synchronization**: Seamless integration between AI suggestions and the structured form.
- **Intelligent Agent**: Built with LangGraph and Groq to handle complex tool calling and data extraction.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19
- **State Management**: Redux Toolkit
- **Animations**: Framer Motion
- **Styling**: Vanilla CSS (Custom Glassmorphism Design System)
- **API Client**: Axios

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLAlchemy 2.0 with SQLite (local)
- **AI Orchestration**: LangGraph & LangChain
- **LLM**: Groq (Llama 3 models)
- **Validation**: Pydantic v2

## 🏗️ Project Overview

This application bridges the gap between natural conversation and structured data logging. The system architecture is designed for low-latency, high-accuracy data extraction and persistence.

![Project Overview](docs/images/project_overview_flowchart_1777024103558.png)


## 🔄 System Architecture

The following sequence diagram illustrates the end-to-end data flow during a typical interaction logging session.

![System Architecture](docs/images/system_architecture_sequence_diagram_1777024119794.png)


## 🗄️ Database Design

We use a flat, performant schema optimized for quick retrieval and easy integration with AI extraction tools.

![Database Design](docs/images/database_design_er_diagram_1777024133382.png)


### Table: `interactions`
| Field | Type | Description |
|-------|------|-------------|
| `id` | Integer | Unique identifier (Primary Key) |
| `hcp_name` | String | Name of the Healthcare Professional |
| `interaction_type` | String | Type of meeting (e.g., F2F, Virtual, Lunch) |
| `attendees` | Text | List of participants |
| `topics` | Text | Key discussion points |
| `materials` | Text | Literature or brochures provided |
| `samples` | Text | Physical product samples distributed |
| `sentiment` | String | HCP's emotional response (Positive/Neutral/Negative) |
| `outcomes` | Text | Results or agreements from the meeting |
| `follow_up` | Text | Action items for future interactions |

## 🛠️ AI Agent Tools

The LangGraph-powered agent utilizes several specialized tools to handle complex CRM tasks:

1.  **`log_tool`**: Uses LLM to extract structured data from raw conversation and automatically persists it to the SQLite database.
2.  **`edit_tool`**: Allows users to modify specific form fields via natural language commands (e.g., "Change the sentiment to positive").
3.  **`history_tool`**: Searches the database for previous interactions with a specific HCP to provide context.
4.  **`suggest_tool`**: Analyzes the current interaction and recommends 3 strategic follow-up actions.
5.  **`summary_tool`**: Generates a concise, 2-3 sentence executive summary of the meeting.

## 🎨 Design Philosophy

- **AI-First Workflow**: Instead of filling forms first, users are encouraged to talk naturally. The AI handles the "busy work" of data entry.
- **Glassmorphism UI**: A modern, premium aesthetic using translucent layers, vibrant gradients, and micro-animations to reduce cognitive load in high-stress clinical environments.
- **Real-time Sync**: The state is synchronized between the AI chat and the structured form, allowing for hybrid interaction.

## 📦 Project Structure

```text
ai-crm-hcp-project/
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # UI Components (Form, Chat, etc.)
│   │   ├── store/          # Redux Toolkit logic
│   │   └── App.js          # Main application entry
│   └── package.json
├── backend/                # FastAPI application
│   ├── app/
│   │   ├── agent/          # LangGraph agent & tools
│   │   ├── db/             # Models & Database config
│   │   └── main.py         # API Endpoints
│   ├── requirements.txt
│   └── .env                # API Keys (Groq)
└── README.md
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- Groq API Key

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables:
   Create a `.env` file based on `.env.example`:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```
5. Run the server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5471` (or your configured port).

## 💡 Usage

1. **Log via Form**: Manually enter HCP details, interaction type, and outcomes.
2. **Log via AI**: Use the chat window to describe your meeting. For example: *"I met Dr. Smith today for 30 minutes, we discussed the new product, and I gave him 2 samples. He was very positive."*
3. **Review & Save**: The AI will automatically fill the form fields for you. Review the data and click "Save Interaction".

---

