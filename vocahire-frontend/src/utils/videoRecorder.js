export async function startVideoRecording(onStop) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true,
  });

  const mediaRecorder = new MediaRecorder(stream, {
    mimeType: "video/webm;codecs=vp8,opus",
  });

  const chunks = [];

  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  mediaRecorder.onstop = () => {
    const videoBlob = new Blob(chunks, { type: "video/webm" });
    console.log("🎥 Video size:", videoBlob.size);

    onStop(videoBlob);

    // stop camera + mic
    stream.getTracks().forEach((track) => track.stop());
  };

  mediaRecorder.start();
  console.log("🎥 Video recording started");

  return { mediaRecorder, stream };
}
