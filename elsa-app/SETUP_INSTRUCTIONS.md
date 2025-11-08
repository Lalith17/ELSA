# ELSA Project - Setup Instructions for New Users

## Prerequisites

- Python 3.9+
- Node.js 18+
- Visual C++ Redistributables: https://aka.ms/vs/17/release/vc_redist.x64.exe
- FinBERT model files (contact project owner)

## Backend Setup

1. **Navigate to backend directory**:

   ```bash
   cd elsa-app/backend
   ```

2. **Create virtual environment**:

   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment**:

   - Windows: `.\venv\Scripts\Activate.ps1`
   - Mac/Linux: `source venv/bin/activate`

4. **Install dependencies**:

   ```bash
   pip install -r requirements.txt
   ```

5. **Install Visual C++ Redistributables** (Windows only):

   - Download: https://aka.ms/vs/17/release/vc_redist.x64.exe
   - Install and restart terminal

6. **Install PyTorch CPU version**:

   ```bash
   pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
   ```

7. **Download spaCy model**:

   ```bash
   pip install https://github.com/explosion/spacy-models/releases/download/en_core_web_trf-3.7.2/en_core_web_trf-3.7.2-py3-none-any.whl
   ```

8. **Download Benepar model**:

   ```bash
   python download_benepar.py
   ```

9. **Configure FinBERT path**:

   - Set `MODEL_DIR` to your FinBERT model path
   - Example: `MODEL_DIR=C:/path/to/finbert`

10. **Run backend**:
    ```bash
    python run.py
    ```
    Backend will be available at: http://localhost:8000

## Frontend Setup

1. **Navigate to frontend directory**:

   ```bash
   cd elsa-app/frontend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run frontend**:
   ```bash
   npm run dev
   ```
   Frontend will be available at: http://localhost:5173

## Troubleshooting

### Windows DLL Errors

- Install Visual C++ Redistributables
- Use CPU version of PyTorch
- Restart terminal after installation

### spaCy Download Issues

- Use the direct wheel URL provided above
- Make sure you're using Python 3.9+

### Port Already in Use

- Backend: Change `API_PORT` in `.env`
- Frontend: Change port in `vite.config.js`

## Project Structure

```
elsa-app/
├── backend/          # FastAPI backend
│   ├── app/
│   ├── models/       # Place FinBERT model here
│   ├── requirements.txt
│   └── run.py
└── frontend/         # React frontend
    ├── src/
    ├── package.json
    └── vite.config.js
```

## Contact

For FinBERT model files or issues, contact the project owner.
