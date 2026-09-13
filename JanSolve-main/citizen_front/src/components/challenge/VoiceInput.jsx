import { useState, useEffect } from "react";
import { Mic, MicOff, AlertCircle, CheckCircle2, Volume2 } from "lucide-react";
import {
  speechService,
  SUPPORTED_VOICE_LANGUAGES,
} from "../../utils/speechService";

export default function VoiceInput({ onTranscriptReady, currentDescription = "" }) {
  const [selectedLanguage, setSelectedLanguage] = useState("hi"); // default to Hindi for accessible civic reach
  const [isRecording, setIsRecording] = useState(false);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [voiceNotice, setVoiceNotice] = useState("");
  const [voiceError, setVoiceError] = useState("");
  const [liveTranscript, setLiveTranscript] = useState("");

  // Clean up on unmount
  useEffect(() => {
    return () => {
      speechService.stop();
    };
  }, []);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleLanguageChange = (langCode) => {
    if (isRecording) {
      speechService.stop();
      setIsRecording(false);
    }
    setSelectedLanguage(langCode);
    setVoiceError("");
    setLiveTranscript("");

    const langObj = SUPPORTED_VOICE_LANGUAGES.find((l) => l.code === langCode);
    if (langObj && !langObj.browserSupported) {
      setVoiceNotice(
        langObj.serviceNote ||
          "Voice input for Santali will be supported through the portal's speech service."
      );
    } else {
      setVoiceNotice("");
    }
  };

  const handleToggleVoice = () => {
    setVoiceError("");

    if (isRecording) {
      // Stop recording
      speechService.stop();
      setIsRecording(false);
      return;
    }

    const langObj = SUPPORTED_VOICE_LANGUAGES.find((l) => l.code === selectedLanguage);
    if (langObj && !langObj.browserSupported) {
      setVoiceNotice(
        langObj.serviceNote ||
          "Voice input for Santali will be supported through the portal's speech service."
      );
      return;
    }

    setVoiceNotice("");
    setLiveTranscript("");

    speechService.start({
      langCode: selectedLanguage,
      onDurationChange: (secs) => {
        setDurationSeconds(secs);
      },
      onResult: (transcript) => {
        setLiveTranscript(transcript);
        if (onTranscriptReady) {
          // Append to existing description or replace if empty
          const separator = currentDescription.trim() ? " " : "";
          onTranscriptReady(
            currentDescription ? `${currentDescription.trim()}${separator}${transcript}` : transcript
          );
        }
      },
      onError: (errMsg) => {
        setIsRecording(false);
        setVoiceError(errMsg);
      },
      onEnd: () => {
        setIsRecording(false);
        if (liveTranscript || durationSeconds > 0) {
          setVoiceNotice("Your voice has been converted to text. You can edit it before continuing.");
        }
      },
    });

    setIsRecording(true);
  };

  return (
    <div className="voice-input-card">
      <div className="voice-input-header">
        <div className="voice-input-title-wrap">
          <span className="voice-icon-badge">
            <Volume2 size={16} />
          </span>
          <div>
            <strong>Voice Input / आवाज़ से बोलें</strong>
            <p className="voice-subtitle">
              Speak naturally in your preferred language to describe the problem.
            </p>
          </div>
        </div>

        {/* Language selector chips */}
        <div className="voice-lang-selector" role="group" aria-label="Select voice language">
          {SUPPORTED_VOICE_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              className={`voice-lang-btn ${
                selectedLanguage === lang.code ? "is-selected" : ""
              }`}
              onClick={() => handleLanguageChange(lang.code)}
              disabled={isRecording}
            >
              <span>{lang.nativeLabel}</span>
              <small>({lang.label})</small>
            </button>
          ))}
        </div>
      </div>

      {/* Voice Controls & Recording State */}
      <div className="voice-controls-bar">
        <button
          type="button"
          className={`voice-action-btn ${
            isRecording ? "is-recording" : "is-idle"
          }`}
          onClick={handleToggleVoice}
          aria-live="polite"
        >
          {isRecording ? (
            <>
              <span className="recording-dot" aria-hidden="true" />
              <MicOff size={18} />
              <span>Stop Recording ({formatTimer(durationSeconds)})</span>
            </>
          ) : (
            <>
              <Mic size={18} />
              <span>Start Voice Input</span>
            </>
          )}
        </button>

        {isRecording && (
          <div className="voice-recording-indicator">
            <span className="voice-pulse-ring" />
            <span className="voice-pulse-text">Listening... Speak now</span>
          </div>
        )}
      </div>

      {/* Live transcript preview if recording */}
      {isRecording && liveTranscript && (
        <div className="voice-live-preview">
          <small>Recognized speech:</small>
          <p>"{liveTranscript}"</p>
        </div>
      )}

      {/* Success notice after speech conversion */}
      {voiceNotice && !isRecording && (
        <div className="voice-notice voice-notice-info">
          {voiceNotice.includes("Santali") ? (
            <AlertCircle size={16} className="voice-notice-icon" />
          ) : (
            <CheckCircle2 size={16} className="voice-notice-icon" />
          )}
          <span>{voiceNotice}</span>
        </div>
      )}

      {/* Error notice */}
      {voiceError && !isRecording && (
        <div className="voice-notice voice-notice-error">
          <AlertCircle size={16} className="voice-notice-icon" />
          <span>{voiceError}</span>
        </div>
      )}
    </div>
  );
}
