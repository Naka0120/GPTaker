import os
import re
import uuid
import zipfile
from fastapi import FastAPI, HTTPException, Form
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from openai import OpenAI

app = FastAPI(title="GPT Talk API Web")

# Initialize OpenAI Client
client = OpenAI()

# Create necessary directories
os.makedirs("output", exist_ok=True)
os.makedirs("static", exist_ok=True)

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
def read_root():
    return FileResponse("static/index.html")

@app.post("/api/generate")
def generate_audio(text: str = Form(...), voice: str = Form(...)):
    if not text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")
        
    # Generate safe filename based on first 10 chars
    filename_base = text[:10]
    filename_safe = re.sub(r'[\\/:*?"<>|]', '_', filename_base).strip()
    if not filename_safe:
        filename_safe = "audio"
        
    # Add a short unique ID to avoid overwrites
    unique_id = uuid.uuid4().hex[:4]
    output_filename = f"{filename_safe}_{unique_id}.mp3"
    output_path = os.path.join("output", output_filename)
    
    try:
        # Call OpenAI TTS API
        response = client.audio.speech.create(
            model="tts-1",
            voice=voice,
            input=text
        )
        response.stream_to_file(output_path)
        return {
            "filename": output_filename,
            "message": "Success",
            "url": f"/api/download/{output_filename}"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/download/{filename}")
def download_audio(filename: str):
    file_path = os.path.join("output", filename)
    if os.path.exists(file_path):
        return FileResponse(file_path, media_type="audio/mpeg", filename=filename)
    raise HTTPException(status_code=404, detail="File not found")

@app.get("/api/batch-download")
def batch_download():
    # Gather all mp3 files
    files = [f for f in os.listdir("output") if f.endswith(".mp3")]
    if not files:
        raise HTTPException(status_code=404, detail="No audio files available to download")
        
    zip_path = os.path.join("output", "all_audios.zip")
    with zipfile.ZipFile(zip_path, 'w') as zipf:
        for f in files:
            zipf.write(os.path.join("output", f), arcname=f)
            
    return FileResponse(zip_path, media_type="application/zip", filename="all_audios.zip")
