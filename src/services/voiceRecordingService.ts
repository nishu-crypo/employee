export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  recordingTime: number;
  audioBlob: Blob | null;
  transcription: string | null;
  isTranscribing: boolean;
}

export class VoiceRecordingService {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private stream: MediaStream | null = null;
  private recordingTimer: NodeJS.Timeout | null = null;
  private startTime: number = 0;
  private pausedTime: number = 0;
  private onStateChange: (state: RecordingState) => void;

  private state: RecordingState = {
    isRecording: false,
    isPaused: false,
    recordingTime: 0,
    audioBlob: null,
    transcription: null,
    isTranscribing: false,
  };

  constructor(onStateChange: (state: RecordingState) => void) {
    this.onStateChange = onStateChange;
  }

  static isSupported(): boolean {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }

  static async requestPermission(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (error) {
      console.error('Microphone permission denied:', error);
      return false;
    }
  }

  private updateState(updates: Partial<RecordingState>) {
    this.state = { ...this.state, ...updates };
    this.onStateChange(this.state);
  }

  private startTimer() {
    this.startTime = Date.now() - this.pausedTime;
    this.recordingTimer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      this.updateState({ recordingTime: elapsed });
    }, 1000);
  }

  private stopTimer() {
    if (this.recordingTimer) {
      clearInterval(this.recordingTimer);
      this.recordingTimer = null;
    }
  }

  async startRecording(): Promise<boolean> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
        }
      });

      this.mediaRecorder = new MediaRecorder(this.stream, {
        mimeType: 'audio/webm;codecs=opus'
      });

      this.audioChunks = [];
      this.pausedTime = 0;

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm;codecs=opus' });
        this.updateState({ audioBlob });
      };

      this.mediaRecorder.start(1000); // Collect data every second
      this.startTimer();
      
      this.updateState({ 
        isRecording: true, 
        isPaused: false,
        recordingTime: 0,
        transcription: null,
        audioBlob: null
      });

      return true;
    } catch (error) {
      console.error('Failed to start recording:', error);
      return false;
    }
  }

  pauseRecording() {
    if (this.mediaRecorder && this.state.isRecording && !this.state.isPaused) {
      this.mediaRecorder.pause();
      this.stopTimer();
      this.pausedTime = Date.now() - this.startTime;
      this.updateState({ isPaused: true });
    }
  }

  resumeRecording() {
    if (this.mediaRecorder && this.state.isRecording && this.state.isPaused) {
      this.mediaRecorder.resume();
      this.startTimer();
      this.updateState({ isPaused: false });
    }
  }

  stopRecording() {
    if (this.mediaRecorder && this.state.isRecording) {
      this.mediaRecorder.stop();
      this.stopTimer();
      
      if (this.stream) {
        this.stream.getTracks().forEach(track => track.stop());
        this.stream = null;
      }

      this.updateState({ 
        isRecording: false, 
        isPaused: false 
      });
    }
  }

  async transcribeAudio(): Promise<string | null> {
    if (!this.state.audioBlob) {
      console.error('No audio blob available for transcription');
      return null;
    }

    this.updateState({ isTranscribing: true });

    try {
      // Create FormData for the API request
      const formData = new FormData();
      formData.append('audio', this.state.audioBlob, 'recording.webm');

      // Make request to FastAPI transcription endpoint
      const response = await fetch('/transcribe', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Transcription failed: ${response.statusText}`);
      }

      const result = await response.json();
      const transcription = result.transcription || 'Transcription not available';
      
      this.updateState({ 
        transcription, 
        isTranscribing: false 
      });

      return transcription;
    } catch (error) {
      console.error('Transcription error:', error);
      
      // Fallback: return a mock transcription for development
      const mockTranscription = `Mock transcription of ${Math.floor(this.state.recordingTime / 60)}:${(this.state.recordingTime % 60).toString().padStart(2, '0')} recording`;
      
      this.updateState({ 
        transcription: mockTranscription, 
        isTranscribing: false 
      });

      return mockTranscription;
    }
  }

  getRecordingBlob(): Blob | null {
    return this.state.audioBlob;
  }

  getTranscription(): string | null {
    return this.state.transcription;
  }

  getState(): RecordingState {
    return { ...this.state };
  }

  cleanup() {
    this.stopRecording();
    if (this.recordingTimer) {
      clearInterval(this.recordingTimer);
    }
  }
}