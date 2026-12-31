function addTexture(unit, picture) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

function draw(x, y, zoom, dolly) {
  gl.uniform2f(gl.getUniformLocation(program, 'move'), x, y);
  gl.uniform1f(gl.getUniformLocation(program, 'zoom'), zoom);
  gl.uniform1f(gl.getUniformLocation(program, 'dolly'), dolly);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

function showPhoto(picture, depth) {
  canvas.width = picture.width;
  canvas.height = picture.height;
  gl.viewport(0, 0, canvas.width, canvas.height);
  addTexture(0, picture);
  addTexture(1, depth);
  window.updateWords();
}

addTexture(0, window.sample.photo);
addTexture(1, window.sample.depth);
gl.uniform1i(gl.getUniformLocation(program, 'photo'), 0);
gl.uniform1i(gl.getUniformLocation(program, 'depth'), 1);
