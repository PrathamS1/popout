const canvas = document.getElementById('stage');
canvas.width = 1920;
canvas.height = 1280;
const gl = canvas.getContext('webgl2');

const program = gl.createProgram();

function addShader(type, text) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, text);
  gl.compileShader(shader);
  gl.attachShader(program, shader);
}

addShader(gl.VERTEX_SHADER, window.vertexShader);
addShader(gl.FRAGMENT_SHADER, window.fragmentShader);

gl.linkProgram(program);

if (gl.getProgramParameter(program, gl.LINK_STATUS) !== true) {
  throw new Error(gl.getProgramInfoLog(program));
}

gl.useProgram(program);

gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

const corner = gl.getAttribLocation(program, 'corner');
gl.enableVertexAttribArray(corner);
gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
