const words = document.createElement('canvas');
addTexture(2, words);
gl.uniform1i(gl.getUniformLocation(program, 'words'), 2);

function updateWords() {
  const text = document.getElementById('text').value.toUpperCase();
  words.width = canvas.width;
  words.height = canvas.height;
  const pen = words.getContext('2d');
  pen.font = 'bold 100px system-ui';
  const size = Math.min(80 * words.width / pen.measureText(text).width, words.height * 0.4);
  pen.font = 'bold ' + size + 'px system-ui';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.fillText(text, words.width / 2, words.height * 0.4);
  gl.activeTexture(gl.TEXTURE2);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, words);
  gl.uniform1f(gl.getUniformLocation(program, 'place'), document.getElementById('place').value / 100);
}

document.getElementById('text').addEventListener('input', updateWords);
document.getElementById('place').addEventListener('input', updateWords);
updateWords();