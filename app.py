from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import subprocess
import os
import uuid
import shutil

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://127.0.0.1:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/categorize")
async def categorize(file: UploadFile = File(...)):
    file_id = str(uuid.uuid4())
    input_path = f"uploads/{file_id}_input.csv"
    output_path = f"uploads/{file_id}_output.csv"
    
    try:
        # Create uploads directory if it doesn't exist
        os.makedirs("uploads", exist_ok=True)
        
        # Save uploaded file temporarily
        with open(input_path, "wb") as f:
            content = await file.read()
            f.write(content)

        # Run your existing LLM script
        cmd = ["python", "main.py", input_path]
        result = subprocess.run(cmd, check=True, capture_output=True, text=True)
        
        # Check if the default output file was created
        default_output = "Bank_transaction_categorized.csv"
        if os.path.exists(default_output):
            # Move it to our unique output path
            shutil.move(default_output, output_path)
        elif not os.path.exists(output_path):
            # If main.py didn't create the file, try to read it from the same directory
            raise HTTPException(status_code=500, detail=f"Categorization failed. Error: {result.stderr}")

        # Return categorized CSV file
        return FileResponse(
            output_path, 
            media_type="text/csv", 
            filename="Bank_transaction_categorized.csv",
            headers={"Content-Disposition": "attachment; filename=Bank_transaction_categorized.csv"}
        )
    except subprocess.CalledProcessError as e:
        raise HTTPException(status_code=500, detail=f"Categorization failed: {e.stderr}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")
    finally:
        # Clean up input file
        if os.path.exists(input_path):
            os.remove(input_path)
        # Note: output file will be cleaned up after download or can be cleaned up periodically
