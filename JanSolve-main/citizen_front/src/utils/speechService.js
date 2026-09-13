/**
 * Speech Recognition Service Abstraction for JANsolve
 * Provides unified interface for browser SpeechRecognition (English, Hindi)
 * and portal speech service architecture for Santali.
 */

export const SUPPORTED_VOICE_LANGUAGES = [
  {
    code: "en",
    bcp47: "en-IN",
    label: "English",
    nativeLabel: "English",
    browserSupported: true,
  },
  {
    code: "hi",
    bcp47: "hi-IN",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    browserSupported: true,
  },
  {
    code: "sat",
    bcp47: "sat-IN",
    label: "Santali",
    nativeLabel: "ᱥᱟᱱᱛᱟᱲᱤ",
    browserSupported: false,
    serviceNote: "Voice input for Santali will be supported through the portal's speech service.",
  },
];

export class SpeechService {
  constructor() {
    this.recognition = null;
    this.isRecording = false;
    this.timerInterval = null;
    this.startTime = null;
  }

  /**
   * Check if browser has speech recognition capability
   */
  static isSpeechSupported() {
    return typeof window !== "undefined" &&
      !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  /**
   * Check if a specific language is natively supported by the browser speech engine
   */
  static isLanguageSupported(langCode) {
    const lang = SUPPORTED_VOICE_LANGUAGES.find((l) => l.code === langCode);
    return lang ? lang.browserSupported : false;
  }

  /**
   * Get language config
   */
  static getLanguageConfig(langCode) {
    return SUPPORTED_VOICE_LANGUAGES.find((l) => l.code === langCode) || SUPPORTED_VOICE_LANGUAGES[0];
  }

  /**
   * Start speech recognition
   * @param {Object} options
   * @param {string} options.langCode - 'en', 'hi', or 'sat'
   * @param {Function} options.onResult - (transcript, isFinal) => void
   * @param {Function} options.onError - (errorMessage) => void
   * @param {Function} options.onDurationChange - (durationSeconds) => void
   * @param {Function} options.onEnd - () => void
   */
  start({ langCode = "en", onResult, onError, onDurationChange, onEnd }) {
    if (this.isRecording) {
      this.stop();
    }

    const langConfig = SpeechService.getLanguageConfig(langCode);

    // Santali handling: Do not fake recognition. Explain portal service integration.
    if (!langConfig.browserSupported) {
      if (onError) {
        onError(
          langConfig.serviceNote ||
          "Voice input for Santali will be supported through the portal's speech service."
        );
      }
      if (onEnd) onEnd();
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      if (onError) {
        onError("Speech recognition is not supported in your browser. Please type your description or use Chrome/Edge.");
      }
      if (onEnd) onEnd();
      return;
    }

    try {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = langConfig.bcp47;

      this.recognition.onstart = () => {
        this.isRecording = true;
        this.startTime = Date.now();
        if (onDurationChange) {
          onDurationChange(0);
          this.timerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            onDurationChange(elapsed);
          }, 1000);
        }
      };

      this.recognition.onresult = (event) => {
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const result = event.results[i];
          if (result.isFinal) {
            finalTranscript += result[0].transcript;
          } else {
            interimTranscript += result[0].transcript;
          }
        }

        const combined = (finalTranscript + " " + interimTranscript).trim();
        if (onResult && combined) {
          onResult(combined, finalTranscript.length > 0);
        }
      };

      this.recognition.onerror = (event) => {
        console.warn("Speech recognition error:", event.error);
        let errorMsg = "Speech recognition encountered an issue. Please try again.";

        if (event.error === "not-allowed") {
          errorMsg = "Microphone access was denied. Please grant microphone permission in your browser.";
        } else if (event.error === "no-speech") {
          errorMsg = "No speech was detected. Please tap the microphone and speak again.";
        } else if (event.error === "network") {
          errorMsg = "Speech recognition network error. Please check your connection.";
        } else if (event.error === "audio-capture") {
          errorMsg = "No microphone was found on this device.";
        }

        if (onError) {
          onError(errorMsg);
        }
      };

      this.recognition.onend = () => {
        this.cleanup();
        if (onEnd) {
          onEnd();
        }
      };

      this.recognition.start();
    } catch (err) {
      console.error("Failed to start speech recognition:", err);
      this.cleanup();
      if (onError) {
        onError("Unable to activate speech recognition. Please try again.");
      }
      if (onEnd) onEnd();
    }
  }

  /**
   * Stop speech recognition
   */
  stop() {
    if (this.recognition && this.isRecording) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore if already stopped
      }
    }
    this.cleanup();
  }

  cleanup() {
    this.isRecording = false;
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.startTime = null;
  }
}

export const speechService = new SpeechService();

