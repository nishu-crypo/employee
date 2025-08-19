# Mock Interview Application

A full-stack mock interview application with AI-powered voice transcription and feedback analysis.

## Features

- **Voice Recording**: Real-time audio recording with waveform visualization
- **AI Transcription**: Automatic speech-to-text using OpenAI Whisper
- **Interview Types**: Technical, Behavioral, System Design, and General interviews
- **Dual Modes**: Voice and Chat-based interview modes
- **Progress Tracking**: Real-time progress monitoring and session management
- **Data Persistence**: Interview data saved with detailed analytics

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Router** for navigation
- **Axios** for API communication
- **React Hot Toast** for notifications

### Backend
- **FastAPI** for REST API
- **OpenAI Whisper** for speech recognition
- **Pydantic** for data validation
- **Python 3.8+**

## Setup Instructions

### Backend Setup

1. **Install Python dependencies:**
```bash
pip install -r requirements.txt
```

2. **Start the FastAPI server:**
```bash
python main.py
```

The API will be available at `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`

### Frontend Setup

1. **Install Node.js dependencies:**
```bash
npm install
```

2. **Create environment file:**
```bash
cp .env.example .env
```

3. **Start the development server:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Core Endpoints
- `POST /transcribe` - Transcribe audio using Whisper
- `POST /save-interview` - Save interview data
- `GET /api/employee/mock_interview/summary` - Get interview summary
- `GET /api/employee/mock_interview/{id}` - Get specific interview
- `GET /api/employee/mock_interview/history` - Get interview history
- `DELETE /api/employee/mock_interview/{id}` - Delete interview

### Utility Endpoints
- `GET /` - API status
- `GET /health` - Health check
- `GET /models` - Available Whisper models
- `GET /stats` - Usage statistics

## Data Storage

The application stores data in the following structure:
```
data/
├── audio/          # Temporary audio files (auto-deleted)
├── transcripts/    # Transcription results
└── interviews/     # Interview data (JSON format)
```

## Interview Flow

1. **Type Selection** - Choose interview type (Technical, Behavioral, etc.)
2. **Mode Selection** - Choose Voice or Chat mode
3. **Active Interview** - Answer questions with real-time feedback
4. **Completion** - Processing and transcription
5. **AI Feedback** - Detailed analysis and recommendations

## Voice Recording Features

- **Real-time recording** with MediaRecorder API
- **Waveform visualization** during recording
- **Pause/Resume functionality**
- **Automatic transcription** via Whisper API
- **Browser compatibility** checks
- **Microphone permission** handling

## Development

### Project Structure
```
src/
├── components/         # Reusable UI components
├── pages/             # Page components
│   └── MockInterview/ # Mock interview feature
├── services/          # API services
├── hooks/             # Custom React hooks
└── data/              # Mock data and types
```

### Key Components
- `MockInterview.tsx` - Main interview orchestrator
- `ActiveInterview.tsx` - Interview session management
- `WaveformVisualizer.tsx` - Voice recording interface
- `VoiceRecordingService.ts` - Audio recording logic
- `mockInterviewApi.ts` - API integration

## Configuration

### Environment Variables
- `REACT_APP_API_BASE_URL` - Backend API URL (default: http://localhost:8000)
- `REACT_APP_AUTH_TOKEN_KEY` - Authentication token key

### Whisper Model Configuration
The backend uses the "medium" Whisper model by default. You can change this in `main.py`:
```python
model = whisper.load_model("medium")  # Options: tiny, base, small, medium, large
```

## Browser Support

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Limited (WebM audio may not be supported)

## Troubleshooting

### Common Issues

1. **Microphone not working**
   - Check browser permissions
   - Ensure HTTPS in production
   - Verify microphone hardware

2. **Transcription fails**
   - Check audio file format
   - Verify Whisper model installation
   - Check server logs

3. **CORS errors**
   - Verify API URL in environment
   - Check CORS configuration in FastAPI

### Performance Tips

- Use "base" or "small" Whisper model for faster transcription
- Enable GPU acceleration for Whisper if available
- Implement audio compression for large files

## License

MIT License - see LICENSE file for details.