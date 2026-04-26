export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  const mediaRecorder = new MediaRecorder(stream, {
    mimeType: "audio/webm",
  });

  const chunks = [];

  mediaRecorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  const stopRecording = () =>
    new Promise((resolve) => {
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: "audio/webm" });
        console.log("🎧 Audio blob size:", audioBlob.size);

        stream.getTracks().forEach((t) => t.stop());
        resolve(audioBlob);
      };

      mediaRecorder.stop();
    });

  mediaRecorder.start();
  console.log("🎤 Recording started");

  return { mediaRecorder, stopRecording };
}
