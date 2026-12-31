const saveButton = document.createElement('button');
saveButton.textContent = 'Save video';
document.getElementById('status').before(saveButton);

function saveVideo() {
  const type = MediaRecorder.isTypeSupported('video/mp4') ? 'video/mp4' : 'video/webm';
  const recorder = new MediaRecorder(canvas.captureStream(30), { mimeType: type, videoBitsPerSecond: 12000000 });
  const parts = [];
  recorder.ondataavailable = event => parts.push(event.data);
  recorder.onstop = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(parts, { type: type }));
    link.download = 'popout.' + type.slice(6);
    link.click();
    saveButton.disabled = false;
    document.getElementById('status').textContent = 'Video saved';
  };
  saveButton.disabled = true;
  document.getElementById('status').textContent = 'Recording for 6 seconds';
  recorder.start();
  setTimeout(() => recorder.stop(), 6283);
}

saveButton.addEventListener('click', saveVideo);