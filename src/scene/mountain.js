import { createGait } from '../motion/gait';
import { isSideBySide, readingLine } from '../lib/climb';
import { buildTerrain, trailAt } from './terrain';

// Draws the mountain with plain WebGL and walks the hiker down it as the page scrolls.
// The hiker, the signs and the flag are the site's own SVG drawings, placed over the canvas.
const FIELD = Math.tan((36 / 2) * (Math.PI / 180));
const FIRST_STOP = 0.2; // where on the trail the first and the last job stand, with the others evenly between
const LAST_STOP = 0.96;
const WALK_IN = 0.05; // the hiker comes into view this much further up
let terrain; // built once, for every time the climb opens
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (t) => t * t * (3 - 2 * t);
const normalize = (v) => {
  const length = Math.hypot(...v);
  return v.map((part) => part / length);
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const VERTEX = `
attribute vec3 position;
attribute vec3 color;
uniform vec3 eye, right, up, forward;
uniform vec4 lens; // scale x, scale y, shift x, shift y
varying vec3 tint;
varying float depth;
void main() {
  vec3 p = position - eye;
  depth = dot(p, forward);
  tint = color;
  float near = 0.5, far = 140.0;
  gl_Position = vec4(dot(p, right) * lens.x + lens.z * depth, dot(p, up) * lens.y + lens.w * depth,
    (depth * (far + near) - 2.0 * far * near) / (far - near), depth);
}`;

// By day, distance fades into the sky. As a depth map, distance is the colour.
const FRAGMENT = `
precision mediump float;
uniform float focus, night, trail;
varying vec3 tint;
varying float depth;
vec3 ramp(float t) {
  vec3 a = vec3(0.078, 0.043, 0.204), b = vec3(0.29, 0.063, 0.44), c = vec3(0.71, 0.196, 0.31), d = vec3(0.988, 0.647, 0.04);
  return t < 0.4 ? mix(a, b, t / 0.4) : t < 0.75 ? mix(b, c, (t - 0.4) / 0.35) : mix(c, d, (t - 0.75) / 0.25);
}
void main() {
  vec3 sky = vec3(0.859, 0.91, 0.635);
  vec3 day = mix(tint, sky, smoothstep(focus + 8.0, focus + 48.0, depth) * (1.0 - 0.35 * trail));
  float light = dot(tint, vec3(0.3, 0.6, 0.1));
  vec3 map = ramp(clamp(1.0 - (depth - focus + 9.0) / 34.0, 0.0, 1.0)) * (0.8 + 0.3 * light);
  gl_FragColor = vec4(mix(day, mix(map, vec3(0.988, 0.82, 0.48), trail * 0.75), night), 1.0);
}`;

const createProgram = (gl) => {
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Shader failed');
  return program;
};

export const startMountain = (mountain, onLost) => {
  const stage = mountain.querySelector('.stage-3d');
  const canvas = stage.querySelector('canvas');
  const hiker = stage.querySelector('.hiker');
  const flag = stage.querySelector('.flag');
  const signs = [...stage.querySelectorAll('.stop-object')];
  const texts = [...mountain.querySelectorAll('.stop-text')];
  const stops = texts.map((_, index) => mix(FIRST_STOP, LAST_STOP, index / Math.max(texts.length - 1, 1)));
  const site = mountain.closest('.site');
  const scroller = mountain.closest('dialog');

  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) throw new Error('WebGL is not available');
  const program = createProgram(gl);
  const { positions, colors, trailStart, heightAt } = (terrain ??= buildTerrain());
  const count = positions.length / 3;
  gl.useProgram(program);
  [['position', positions], ['color', colors]].forEach(([name, data]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
  });
  const uniform = Object.fromEntries(
    ['eye', 'right', 'up', 'forward', 'lens', 'focus', 'night', 'trail'].map((name) => [name, gl.getUniformLocation(program, name)]),
  );
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  const step = createGait(hiker);
  let size = { width: 1, height: 1, isWide: true };
  let keys = [[0, 0], [1, 1]]; // [scroll position, place on the trail]
  let place = null;
  let facing = 1;
  let frame = 0;
  let lastTime = 0;

  const measure = () => {
    const box = stage.getBoundingClientRect();
    const isWide = isSideBySide();
    size = { width: box.width, height: box.height, isWide };
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);

    const top = mountain.getBoundingClientRect().top + scroller.scrollTop;
    // The hiker reaches a sign as its text reaches this line, and strolls on while it is read.
    const line = readingLine(box.height);
    keys = [[top - window.innerHeight * 0.5, 0]];
    texts.forEach((text, index) => {
      const { top: from, bottom: to } = text.getBoundingClientRect();
      const start = from + scroller.scrollTop - line;
      keys.push([start, stops[index] - 0.012], [Math.max(to + scroller.scrollTop - line - 60, start + 1), stops[index] + 0.012]);
    });
    // The walk ends at the last sign.
    keys.push([top + mountain.offsetHeight, LAST_STOP + 0.012]);
  };

  const target = () => {
    const y = scroller.scrollTop;
    const next = keys.findIndex(([at]) => at > y);
    if (next === 0) return 0;
    if (next === -1) return 1;
    const [[fromY, from], [toY, to]] = [keys[next - 1], keys[next]];
    return mix(from, to, (y - fromY) / (toY - fromY));
  };

  const draw = (walked) => {
    const { width, height, isWide } = size;
    const point = trailAt(place);
    // Starts far enough away to see the whole mountain, then follows the hiker from downhill.
    const near = ease(clamp(place / FIRST_STOP));
    const angle = point.angle + mix(-0.5, 0.12, near);
    const distance = mix(isWide ? 47 : 40, isWide ? (height < 500 ? 12.5 : 15) : 9.3, near);
    const focus = [point.x * near, mix(7.5, point.y + 1.1, near), point.z * near];
    const rise = mix(0.2, 0.36, near);
    const eye = [focus[0] + Math.cos(angle) * distance * Math.cos(rise), focus[1] + distance * Math.sin(rise), focus[2] + Math.sin(angle) * distance * Math.cos(rise)];
    eye[1] = Math.max(eye[1], heightAt(eye[0], eye[2]) + 2.2);
    const forward = normalize(focus.map((part, i) => part - eye[i]));
    const right = normalize(cross(forward, [0, 1, 0]));
    const up = cross(right, forward);
    const lens = [height / width / FIELD, 1 / FIELD, isWide ? 0.42 : mix(0, -0.24, near), isWide ? -0.06 : mix(-0.12, -0.1, near)];

    const project = ([x, y, z]) => {
      const p = [x - eye[0], y - eye[1], z - eye[2]];
      const depth = dot(p, forward);
      return {
        x: (((dot(p, right) * lens[0]) / depth + lens[2] + 1) / 2) * width,
        y: ((1 - (dot(p, up) * lens[1]) / depth - lens[3]) / 2) * height,
        unit: height / (2 * FIELD * depth), // pixels per unit at that distance
        depth,
      };
    };
    // Whether the mountain stands between the camera and a point.
    const isHidden = (at) => {
      for (let i = 1; i < 24; i += 1) {
        const t = i / 24;
        const [x, y, z] = at.map((part, axis) => mix(part, eye[axis], t));
        if (heightAt(x, z) > y + 0.1) return true;
      }
      return false;
    };
    // `tall` is the height of the drawing in units, `natural` in pixels.
    const put = (element, at, tall, natural, turn = 1) => {
      const spot = project(at);
      const scale = (spot.unit * tall) / natural;
      const isShown = spot.depth > 1 && !isHidden([at[0], at[1] + tall * 0.6, at[2]]);
      element.style.transform = `translate(${spot.x.toFixed(1)}px, ${spot.y.toFixed(1)}px) scale(${(scale * turn).toFixed(4)}, ${scale.toFixed(4)})`;
      element.style.opacity = isShown ? 1 : 0;
      element.style.zIndex = Math.round(1000 - spot.depth * 5);
      return spot;
    };

    const spot = put(hiker, [point.x, heightAt(point.x, point.z) + 0.05, point.z], mix(2.6, 1.9, near), 110, facing);
    hiker.style.opacity = 1;
    const next = trailAt(place + 0.004);
    const ahead = project([next.x, next.y, next.z]);
    if (walked !== 0) facing = Math.sign(ahead.x - spot.x) * Math.sign(walked) || facing;
    signs.forEach((sign, index) => {
      // Just behind the hiker, away from the text.
      const post = trailAt(stops[index] - 0.026 / (0.3 + stops[index]));
      const inward = 1 - 1.15 / post.r;
      const [x, z] = [post.x * inward, post.z * inward];
      const at = put(sign, [x, heightAt(x, z), z], 2.7, 156);
      if (isWide && at.x < width * 0.54) sign.style.opacity = 1 - near;
    });
    stage.style.setProperty('--quiet', (0.93 * near).toFixed(3));
    put(flag, [0, heightAt(0, 0), 0], mix(3, 2.2, near), 90);

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3fv(uniform.eye, eye);
    gl.uniform3fv(uniform.right, right);
    gl.uniform3fv(uniform.up, up);
    gl.uniform3fv(uniform.forward, forward);
    gl.uniform4fv(uniform.lens, lens);
    gl.uniform1f(uniform.focus, distance);
    gl.uniform1f(uniform.night, site.classList.contains('is-depth') ? 1 : 0);
    gl.uniform1f(uniform.trail, 0);
    gl.drawArrays(gl.TRIANGLES, 0, trailStart);
    gl.uniform1f(uniform.trail, 1);
    gl.drawArrays(gl.TRIANGLES, trailStart, count - trailStart);
  };

  // Runs only while something moves, and glides to a stop after a quick scroll.
  const tick = (time) => {
    frame = 0;
    const goal = target();
    const before = place ?? Math.max(goal - WALK_IN, 0);
    const elapsed = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    place = Math.abs(goal - before) < 0.00005 ? goal : mix(before, goal, 1 - Math.exp(-elapsed * 6));
    const walked = place - before;
    step(Math.min(Math.abs(walked) * 420, 0.13));
    draw(walked);
    if (place !== goal) request();
  };
  const request = () => {
    if (frame) return;
    frame = requestAnimationFrame(tick);
  };

  const refresh = () => {
    measure();
    request();
  };
  const onContextLost = (event) => {
    event.preventDefault();
    onLost();
  };
  let isNear = false;
  const onScroll = () => isNear && request();
  const visibility = new IntersectionObserver(([entry]) => {
    isNear = entry.isIntersecting;
    onScroll();
  }, { rootMargin: '30% 0px' });
  const resize = new ResizeObserver(refresh);
  const mode = new MutationObserver(request);

  refresh();
  visibility.observe(mountain);
  resize.observe(mountain);
  resize.observe(stage);
  mode.observe(site, { attributes: true, attributeFilter: ['class'] });
  scroller.addEventListener('scroll', onScroll, { passive: true });
  canvas.addEventListener('webglcontextlost', onContextLost);
  stage.classList.add('is-ready');

  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resize.disconnect();
    mode.disconnect();
    scroller.removeEventListener('scroll', onScroll);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    // Browsers allow only a few of these at a time, and the climb can open often.
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
};
