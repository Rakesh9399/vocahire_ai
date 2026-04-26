 export function startSpeech(onResult) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser");
    return null;
  }

  let recognition;
  let finalTranscript = "";
  let running = true;

  const start = () => {
    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += text + " ";
        } else {
          interim += text;
        }
      }

      onResult(finalTranscript + interim);
    };

    recognition.onend = () => {
      if (running) {
        try {
          recognition.start();
        } catch { }
      }
    };

    recognition.onerror = () => {
      try {
        recognition.stop();
        recognition.start();
      } catch { }
    };

    recognition.start();
  };

  start();

  return {
    stop() {
      running = false;
      try {
        recognition.stop();
      } catch { }
    }
  };
} 


/* export function startSpeech(onResult) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser");
    return null;
  }

  let recognition;
  let finalTranscript = "";
  let running = true;
  let restartTimeout = null;

  const start = () => {
    recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    // ❗ Important optimizations
    recognition.continuous = false;      // browser bug avoid
    recognition.interimResults = true;    // live typing

    recognition.onstart = () => {
      console.log("🎤 STT started");
    };

    recognition.onresult = (event) => {
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interim += transcript;
        }
      }

      onResult((finalTranscript + interim).trim());
    };

    recognition.onerror = (event) => {
      console.warn("🎤 STT error:", event.error);
      safeRestart();
    };

    recognition.onend = () => {
      if (running) {
        safeRestart();
      }
    };

    recognition.start();
  };

  const safeRestart = () => {
    if (restartTimeout) return;

    restartTimeout = setTimeout(() => {
      restartTimeout = null;
      if (running) {
        try {
          recognition.stop();
        } catch { }
        start();
      }
    }, 300); // small gap = stable restart
  };

  start();

  return {
    stop() {
      running = false;
      try {
        recognition.stop();
      } catch { }
    }
  };
}  */
