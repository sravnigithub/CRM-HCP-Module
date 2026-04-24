from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.agent.graph import run_agent
from app.db.database import engine, Base

# Create tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/ai")
def ai_route(body: dict):
    text = body.get("input", "")
    context = body.get("context", {})
    result = run_agent(text, context)
    return result

@app.post("/save")
def save_interaction(body: dict):
    from app.db.database import SessionLocal
    from app.db.models import Interaction
    
    db = SessionLocal()
    try:
        interaction = Interaction(
            hcp_name=body.get("hcp"),
            interaction_type="Meeting", 
            attendees=body.get("attendees"),
            topics=body.get("topics"),
            materials=", ".join(body.get("materials", [])),
            samples=", ".join(body.get("samples", [])),
            sentiment=body.get("sentiment"),
            outcomes=body.get("outcomes"),
            follow_up=body.get("follow_up")
        )
        db.add(interaction)
        db.commit()
        return {"status": "success", "id": interaction.id}
    except Exception as e:
        db.rollback()
        return {"status": "error", "message": str(e)}
    finally:
        db.close()