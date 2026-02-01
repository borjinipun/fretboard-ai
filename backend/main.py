from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
from .audio_processor import audio_to_midi, get_midi_notes
from .composer import generate_composition_prompt, mock_get_chords_from_gemini

app = FastAPI(title="Fretboard.ai Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
async def root():
    return {"message": "Welcome to Fretboard.ai API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/analyze")
async def analyze_audio(file: UploadFile = File(...)):
    try:
        file_location = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # 1. Convert to MIDI
        midi_path = audio_to_midi(file_location)
        
        # 2. Extract Notes
        notes = get_midi_notes(midi_path)
        
        # 3. Generate Composition Prompt
        prompt = generate_composition_prompt(notes)
        
        # 4. Get Suggestions (Mocked for now due to network/no-key)
        composition = mock_get_chords_from_gemini(prompt)
        
        return {
            "filename": file.filename,
            "midi_path": midi_path,
            "notes_detected": len(notes),
            "composition": composition
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
