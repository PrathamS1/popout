function say(text) {
  document.getElementById('status').textContent = text;
}

async function loadPhoto(file) {
  say('Reading the photo');
  const bitmap = await createImageBitmap(file);
  const scale = 1920 / Math.max(bitmap.width, bitmap.height);
  const picture = document.createElement('canvas');
  picture.width = Math.round(bitmap.width * scale);
  picture.height = Math.round(bitmap.height * scale);
  picture.getContext('2d').drawImage(bitmap, 0, 0, picture.width, picture.height);
  say('Loading the depth model. The first time takes a few minutes');
  const library = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0');
  const model = await library.pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', { dtype: 'q8' });
  say('Finding the depth. The page pauses for a moment');
  await new Promise(done => setTimeout(done, 100));
  const result = await model(picture.toDataURL('image/jpeg'));
  window.showPhoto(picture, result.depth.toCanvas());
  say('Your photo is ready');
}

document.getElementById('photo').addEventListener('change', event => {
  const file = event.target.files[0];
  if (file) loadPhoto(file).catch(error => say('Something went wrong: ' + error.message));
});