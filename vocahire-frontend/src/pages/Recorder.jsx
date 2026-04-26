import React, { useRef, useState } from "react";

const Recorder = () => {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);

  const [recording, setRecording] = useState(false);
  const [text, setText] = useState("");

  let audioChunks = [];

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: true
    });

    videoRef.current.srcObject = stream;

    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;

    audioChunks = [];

    mediaRecorder.ondataavailable = (event) => {
      audioChunks.push(event.data);
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, { type: "audio/webm" });

      const formData = new FormData();
      formData.append("file", audioBlob, "audio.webm");
    //   formData.append("mode", "fast");

      const res = await fetch("http://localhost:8080/api/speech/to-text", {
        method: "POST",
        body: formData
      });

      const result = await res.text();
      setText(result);
    };

    mediaRecorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>AI Interviewer</h2>

      <video ref={videoRef} autoPlay width="400" />

      <br /><br />

      {!recording ? (
        <button onClick={startRecording}>Start</button>
      ) : (
        <button onClick={stopRecording}>Stop</button>
      )}

      <h3>Transcript:</h3>
      <p>{text}</p>
    </div>
  );
};

export default Recorder;