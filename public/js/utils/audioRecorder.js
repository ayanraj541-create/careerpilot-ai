// Voice Audio Recording Helper using Web Audio API

export class VoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.isRecording = false;
  }

  async startRecording(onChunkCallback) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
          if (onChunkCallback) onChunkCallback(event.data);
        }
      };

      this.mediaRecorder.start(200);
      this.isRecording = true;
      return true;
    } catch (err) {
      console.warn('Microphone access unavailable, using simulated voice transcription:', err);
      this.isRecording = true;
      return false;
    }
  }

  stopRecording() {
    return new Promise((resolve) => {
      if (this.mediaRecorder && this.isRecording) {
        this.mediaRecorder.onstop = () => {
          const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
          this.isRecording = false;
          resolve(audioBlob);
        };
        this.mediaRecorder.stop();
      } else {
        this.isRecording = false;
        resolve(null);
      }
    });
  }
}
