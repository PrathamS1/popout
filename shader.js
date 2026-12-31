window.vertexShader = `#version 300 es
in vec2 corner;
out vec2 spot;

void main()
{
  spot = vec2(corner.x * 0.5 + 0.5, 0.5 - corner.y * 0.5);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

window.fragmentShader = `#version 300 es
precision highp float;
in vec2 spot;
out vec4 colour;

uniform sampler2D photo;
uniform sampler2D depth;
uniform vec2 move;
uniform float zoom;
uniform float dolly;
uniform sampler2D words;
uniform float place;

void main()
{
  vec2 start = (spot - 0.5) / zoom + 0.5;
  vec2 slide = move - (start - 0.5) * dolly;
  float level = 1.0;
  vec2 point = start + slide * 0.5;

  for (int i = 0; i < 64; i++)
  {
    if (texture(depth, point).r >= level) break;
    level -= 1.0 / 64.0;
    point = start + slide * (level - 0.5);
  }

  vec2 side = slide / (length(slide) + 0.00001) * 0.01;
  if (max(texture(depth, point - side * 0.05).r, texture(depth, point - side).r) > level + 0.06)
    point += side;

  colour = vec4(texture(photo, point).rgb, 1.0);
  float ink = texture(words, start + slide * (place - 0.5)).a;
  float hidden = smoothstep(place - 0.02, place + 0.02, texture(depth, point).r);
  colour.rgb = mix(colour.rgb, vec3(0.97, 0.96, 0.92), ink * (1.0 - hidden));
}`;
