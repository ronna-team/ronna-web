/* Signal (owner, 2026-12-22: "the R was drawn differently before"): the first Signal's living threads of light, brought back.
   Threads flow -> fall into a vortex -> part into four streams -> the red ones bend into the stem of the R, the white ones draw its body.
   Source: ~/ronna/concepts/c-signal (kept as it was). New here: today's words, no cut edges, the R stays on screen, dashes dim behind text. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
const Q = new URLSearchParams(location.search), pin = Q.get('p'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = matchMedia('(max-width: 760px)').matches || matchMedia('(pointer: coarse)').matches;
const N_RIBBONS = MOBILE ? 200 : 440, SEGS = MOBILE ? 96 : 150, ATLAS = 2048, ROWS = 64, ROW_H = ATLAS / ROWS;
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = x => x * x * (3 - 2 * x), clamp01 = cl, sm = (a, b, x) => ss(cl((x - a) / (b - a)));
const band = (x, a, b, c, d) => x < a || x > d ? 0 : x < b ? ss(cl((x - a) / (b - a))) : x <= c ? 1 : 1 - ss(cl((x - c) / (d - c)));
const WORD = document.documentElement.dataset.opening === 'word';   // no stream, no scenes: the word gathers as soon as the page opens
const CODE = ["buyurtma qabul qilindi", "to'lov tushdi", "hisobot tayyor", "mijozga javob yuborildi", "ombor qoldig'i yangilandi", "kuryer yo'lga chiqdi", "ariza ko'rib chiqildi", "shartnoma imzolandi", "xodimga vazifa berildi", "yangi mijoz qo'shildi", "navbat yangilandi", "chek yuborildi", "savolga javob topildi", "hujjat o'qildi", "tizim ishlayapti", "zaxira nusxa olindi", "eslatma yuborildi", "narx yangilandi", "bron tasdiqlandi", "dars jadvali tayyor"];
const KW = new Set(['tayyor', 'tasdiqlandi', 'tushdi', 'ishlayapti', 'imzolandi', 'topildi']);
function buildAtlas(){
  const cv = document.createElement('canvas'); cv.width = cv.height = ATLAS;
  const g = cv.getContext('2d');
  g.clearRect(0,0,ATLAS,ATLAS);
  const FS = 19;
  g.font = `500 ${FS}px "JetBrains Mono", ui-monospace, Menlo, monospace`;
  g.textBaseline = 'middle';
  const rx = /(\/\/.*$)|("[^"]*")|(@[A-Za-z]+)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$']*)|(\s+)|([^\sA-Za-z_$\d"@\/]+|\/)/g;
  let li = Math.floor(Math.random()*CODE.length);
  for(let r=0;r<ROWS;r++){
    let x = 8 + Math.random()*30; const y = r*ROW_H + ROW_H/2 + 1;
    while(x < ATLAS){
      const line = CODE[li++ % CODE.length]; let m; rx.lastIndex = 0;
      while((m = rx.exec(line)) !== null){
        const tok = m[0]; let col, a = 0.92;
        if(m[1]){ col = '#00ff00'; a = 0.42; }               // comment: dim
        else if(m[2]){ col = '#80ff80'; a = 0.95; }          // string: mint
        else if(m[3]){ col = '#ffffff'; a = 0.95; }          // annotation: white
        else if(m[4]){ col = '#80ff80'; a = 0.95; }          // number: mint
        else if(m[5]){ col = KW.has(tok) ? '#ffffff' : '#00ff00'; a = KW.has(tok) ? 1 : 0.8; }
        else { col = '#00ff00'; a = 0.55; }
        if(!m[6]){ g.globalAlpha = a; g.fillStyle = col; g.fillText(tok, x, y); }
        x += g.measureText(tok).width;
        if(x > ATLAS) break;
      }
      x += FS * 2.4;
    }
  }
  g.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true; tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

const LOGO_SAMPLES = 256;
// <html data-belgi="soz">: the threads draw the whole word with Galaktika's moon-rim "o" instead of the R (owner, 2026-12-23)
const NUR = document.documentElement.hasAttribute('data-nur');   // the finished word keeps its glow and breathes softly (owner, 2026-12-24)
/* the pointer over the big Ronna (owner, 2026-12-26: "let every piece move, like the old Signal strands"): the grains part around it, are drawn along behind it and come back. The same piece for both looks */
const TEG = { uMp: { value: new THREE.Vector2(99, 99) }, uMv: { value: new THREE.Vector2() }, uMa: { value: 0 } };
const UMO = { value: new THREE.Vector2(99, 99) }, TEGU = 'uniform vec2 uMp, uMv; uniform float uMa; vec2 qoch(vec2 p, vec4 s, float t){ vec2 d = p - uMp; float l = length(d) + 1e-4, f = exp(-l*l*1.5)*uMa; return f*(d/l*(.34 + .5*s.w*s.w) + vec2(-d.y, d.x)/l*(.1 + .3*s.x)*sin(t*(.7 + .9*s.z) + s.y*6.3) + uMv*(.35 + 1.1*s.z)); }';
const SOZ = document.documentElement.dataset.belgi === 'soz', MW = SOZ ? 480 : 104, MARK_S = SOZ ? 0.0215 : 0.042;   // mark is 104 x 120 units -> world units
// The mark is rasterised into a mask. Grey/white ribbons become horizontal scanlines across the
// bowl+leg (the fragment shader masks them to the shape); red ribbons become vertical lines that
// fill the thin red stem.
function markMask(){
  const K = 4, P = 4, c = document.createElement('canvas'); c.width = (MW + 2*P)*K; c.height = (120 + 2*P)*K;
  const g = c.getContext('2d'); g.setTransform(K,0,0,K,P*K,P*K); g.fillStyle = '#fff';
  g.fill(new Path2D('M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z'));
  g.fill(new Path2D('M50 60H76L104 120H76Z'));
  g.fillRect(-0.4, 0, 12.8, 120);
  if (SOZ) {
    const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const h = o.getContext('2d'); h.setTransform(K,0,0,K,P*K,P*K);
    const gr = h.createLinearGradient(126,36,210,120); gr.addColorStop(0,'#fff'); gr.addColorStop(.5,'rgba(255,255,255,.95)'); gr.addColorStop(.85,'rgba(255,255,255,.4)'); gr.addColorStop(1,'rgba(255,255,255,.12)');
    h.fillStyle = gr; h.beginPath(); h.arc(168,78,42,0,7); h.fill(); h.globalCompositeOperation = 'destination-out'; h.fillStyle = '#000'; h.beginPath(); h.arc(175.5,85.5,37,0,7); h.fill();
    g.save(); g.setTransform(1,0,0,1,0,0); g.drawImage(o,0,0); g.restore();
    g.strokeStyle = '#fff'; g.lineWidth = 15; for (const d of ['M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120','M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120','M472.5 36V120']) g.stroke(new Path2D(d)); g.beginPath(); g.arc(438,78,34.5,0,7); g.stroke();
  }
  if (SOZ) { const D = g.getImageData(0, 0, c.width, c.height).data; markMask.al = (x, y) => { const i = ((Math.round((y + P)*K)*c.width + Math.round((x + P)*K))*4 + 3); return (D[i] || 0)/255; }; }
  const tex = new THREE.CanvasTexture(c); tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const toW = (x,y) => [(x-MW/2)*MARK_S, -(y-60)*MARK_S];
  const [x0,y1] = toW(-P,-P), [x1,y0] = toW(MW+P, 120+P);
  return { tex, box: new THREE.Vector4(x0,y0,x1,y1),
    line:(red, f) => red ? [toW(0.5 + f*11, 120), toW(0.5 + f*11, 0)] : [toW(20.5, f*120), toW(MW+.5, f*120)] };
}
function resample(pts, n){
  const seg = [0]; for(let i=1;i<pts.length;i++){ seg.push(seg[i-1] + Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1])); }
  const L = seg[seg.length-1], out = [];
  for(let k=0;k<n;k++){
    const d = L*k/(n-1); let i = 1; while(i < seg.length-1 && seg[i] < d) i++;
    const f = (d - seg[i-1]) / Math.max(1e-6, seg[i]-seg[i-1]);
    out.push([pts[i-1][0] + (pts[i][0]-pts[i-1][0])*f, pts[i-1][1] + (pts[i][1]-pts[i-1][1])*f]);
  }
  return {out, L};
}

const ribbonVS = /* glsl */`
${TEGU}
uniform float uTime, uP, uMouseAmt, uLogoRows;
uniform vec3 uMouse;
uniform sampler2D uLogo;
attribute vec4 aSeed;   // randoms
attribute vec4 aInfo;   // x chan, y atlas row, z width, w text speed
attribute vec4 aLogo;   // x path row, y unused, z red flag, w path length
varying vec2 vUv; varying float vA, vSide, vT, vDepth, vChan, vSplit, vSeed, vLogo, vRed, vK3;
varying vec2 vMask, vClip; varying vec3 vG; uniform vec4 uBox;
float k1, k2, k3, k4;

vec3 flowP(float t){
  vec4 s = aSeed;
  float x = mix(-18.0, 18.0, t);
  float spread = mix(1.2, 7.0, 0.5 + 0.5*sin(x*0.11 + s.w*1.7 + uTime*0.12));
  float y = sin(x*0.17 + uTime*0.22 + s.z*0.9)*1.5 + sin(x*0.05 - uTime*0.07 + 1.3)*1.1 + (s.x - 0.5)*spread;
  float z = (s.y - 0.5)*9.0 - 2.5 + cos(x*0.13 + s.z*2.0 + uTime*0.15)*1.2;
  return vec3(x, y - 0.4, z);
}
vec3 vortexP(float t){
  vec4 s = aSeed;
  float z = mix(9.0, -74.0, pow(t, 0.72));
  float r = mix(5.0 + s.x*7.0, 0.55, pow(t, 0.42));
  float ang = s.y*6.2831 + t*(4.0 + s.z*3.0) + uTime*(0.22 + 0.12*s.w);
  return vec3(cos(ang)*r, sin(ang)*r, z);
}
vec3 splitP(float t){
  vec4 s = aSeed; float c = aInfo.x;
  float x = mix(-19.0, 17.0, t);
  float laneY = (1.5 - c)*1.45 + 0.33;
  float fan = smoothstep(-15.0, -4.5, x);
  float dir = mod(c, 2.0)*2.0 - 1.0;
  float ang = s.y*6.2831 + x*0.5*dir + uTime*(0.45 + 0.3*s.w)*dir;
  float rad = (0.08 + 0.36*sqrt(s.x))*(0.25 + 0.75*fan);
  float wave = sin(x*0.2 + c*1.3 + uTime*0.45)*0.2*fan;
  return vec3(x, mix(0.0, laneY, fan) + sin(ang)*rad + wave, -2.0 + cos(ang)*rad*1.5);
}
vec3 logoP(float t){
  vec4 s = aSeed;
  float u = clamp(t, 0.0, 1.0);
  vec2 q = texture2D(uLogo, vec2(u*(${LOGO_SAMPLES-1}.0/${LOGO_SAMPLES}.0) + 0.5/${LOGO_SAMPLES}.0, (aLogo.x + 0.5)/uLogoRows)).xy;
  return vec3(q.x, q.y, (s.y - 0.5)*0.35 + sin(uTime*0.8 + s.w*6.28)*0.05);
}
vec3 posAt(float t){
  vec3 p = k1 < 1.0 ? flowP(t) : vec3(0.0);
  if (k1 > 0.0 && k2 < 1.0) p = mix(p, vortexP(t), k1);
  if (k2 > 0.0 && k3 < 1.0) p = mix(p, splitP(t), k2);
  if (k3 > 0.0) p = mix(p, logoP(t), k3);
  if (k4 > 0.0) {
    vec2 d = p.xy + (aSeed.xy - 0.5)*0.6;
    float e = k4*k4;
    p.xy += normalize(d + 1e-4)*e*(18.0 + 14.0*aSeed.z);
    p.z += e*(10.0 + 10.0*aSeed.w);
  }
  return p;
}
void main(){
  float t = position.x, side = position.y;
  float d = aSeed.w*0.05 + t*0.045;
  k1 = smoothstep(0.10, 0.31, uP - d);
  k2 = smoothstep(0.37, 0.52, uP - d);
  k3 = smoothstep(0.67, 0.81, uP - d*0.55);
  k4 = smoothstep(0.885, 0.985, uP - aSeed.w*0.02);
  float e = 0.004;
  vec3 p = posAt(t);
  vec3 tg = t < 0.99 ? posAt(t + e) - p : p - posAt(t - e);
  tg = length(tg) < 1e-6 ? vec3(1.0, 0.0, 0.0) : normalize(tg);

  // cursor field: streams part around the pointer
  vec2 dm = p.xy - uMouse.xy;
  float f = exp(-dot(dm, dm)*0.38)*uMouseAmt*(1.0 - k3)*(1.0 - k1*(1.0 - k2));
  p.xy += normalize(dm + 1e-4)*f*0.75;
  p.z += f*0.6;
  p.xy += k3*qoch(p.xy, vec4(aSeed.x, aSeed.y, .5, .6), uTime);

  vec3 view = normalize(cameraPosition - p);
  vec3 sideV = cross(view, tg);
  sideV = length(sideV) < 1e-5 ? vec3(0.0, 1.0, 0.0) : normalize(sideV);
  float w = mix(aInfo.z, mix(0.05 + 0.02*aSeed.x, 0.07, aLogo.z)*${SOZ ? (innerWidth < innerHeight ? '0.95' : '0.74') : '1.0'}, k3)*(1.0 - 0.35*k1*(1.0 - k2));
  w *= mix(1.9, 1.0, k3); vG = vec3(0., side*w*0.5, w); p += sideV*side*w*0.5;

  float L = mix(mix(mix(36.0, 70.0, k1), 36.0, k2), aLogo.w, k3);
  vG.x = t*L - uTime*(.25 + aInfo.w*6.)*(1. - k3) + aSeed.w*50.;
  float rowsPerUnit = 1.0/(aInfo.z*${ATLAS/ROW_H}.0);
  vUv = vec2(t*L*rowsPerUnit - uTime*aInfo.w, 1.0 - (aInfo.y + 1.0 - (side*0.5 + 0.5))/${ROWS}.0);

  float ends = smoothstep(0.0, 0.08, t)*(1.0 - smoothstep(0.86, 1.0, t)*(1.0 - k3));
  ends = mix(ends, 1.0, k3*(1.0 - k4));
  float vort = k1*(1.0 - k2);
  float gain = mix(mix(mix(0.32, 1.0, k1), 0.2, k2), 0.3, k3);
  vA = gain*ends*mix(1.0, smoothstep(1.0, 0.7, t), vort)*(1.0 - 0.7*smoothstep(0.55, 1.0, k4));
  vRed = aLogo.z; vSide = side; vT = t; vChan = aInfo.x; vSplit = k2*(1.0 - k3); vSeed = aSeed.z; vLogo = k3*(1.0 - k4); vK3 = k3;
  { vec2 q = texture2D(uLogo, vec2(clamp(t,0.0,1.0)*(${LOGO_SAMPLES-1}.0/${LOGO_SAMPLES}.0) + 0.5/${LOGO_SAMPLES}.0, (aLogo.x + 0.5)/uLogoRows)).xy; vMask = (q - uBox.xy)/(uBox.zw - uBox.xy); }
  vec4 mv = viewMatrix*vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix*mv; vClip = gl_Position.xy / max(gl_Position.w, .01);
}`;

const ribbonFS = /* glsl */`
uniform sampler2D uAtlas;
uniform float uTime, uIntensity;
uniform vec3 uWhite, uGrey, uRed;
varying vec2 vUv; varying float vA, vSide, vT, vDepth, vChan, vSplit, vSeed, vLogo, vRed, vK3;
varying vec2 vMask, vClip; varying vec3 vG; float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); } uniform sampler2D uMask; uniform float uKind, uQol; uniform vec4 uZone; uniform float uZk;
const float FINE = ${SOZ ? '0.36' : '0.6'};   // the finished mark is drawn with much finer dust than the stream
float grain(float z){ float g = 0.; for (int k = 0; k < 2; k++) { float cs = (k == 0 ? .05 : .11)*z; vec2 q = vG.xy/cs, id = floor(q), fr = fract(q) - .5; float a = h2(id + float(k)*17.), b = h2(id + 3.7 + float(k)*9.), n = h2(id*1.7 + 11.); vec2 o = vec2(a - .5, b - .5)*.62; float r = (k == 0 ? .15 : .1)*(.5 + n); float d = length(fr - o); g += step(k == 0 ? .30 : .72, n)*(1. - smoothstep(0., r*1.7, d))*(.35 + 1.3*n*n)*(.72 + .28*sin(uTime*(1. + 3.*a) + b*40.)); } return g; }
void main(){
  vec4 tx = texture2D(uAtlas, vUv);
  // star dust instead of letters: soft grains scattered along the thread, two sizes
  float g = vK3 < .01 ? grain(1.) : mix(grain(1.), grain(FINE)*1.15, vK3); g *= 1. - smoothstep(.55, 1., abs(vSide))*(1. - vK3); g *= 1.9;
  // identifiers: soft grey-white, strings: red, keywords: bright white
  float tn = h2(vec2(floor(vG.x/.05), vSeed*91.)); vec3 col = mix(uGrey*1.3, uWhite, step(.45, tn)); col = mix(col, uRed*1.7, step(.8, tn));
  vec3 cc = vChan < 0.5 ? uWhite : vChan < 1.5 ? uGrey : vChan < 2.5 ? uRed*1.4 : vec3(0.95, 0.88, 0.80);
  col = mix(col, col*0.35 + cc*0.8, vSplit);
  col = mix(col, uRed*1.8 + vec3(0.12, 0.0, 0.0), vRed);
  float pulse = pow(0.5 + 0.5*sin(vT*13.0 - uTime*2.0 + vSeed*40.0), 16.0);
  float core = 1.0 - abs(vSide);
  vec3 hi = mix(uRed*2.0, uWhite, 0.25);
  vec3 c = col*g*(0.6 + 1.2*pulse) + hi*g*pulse*0.6;
  vec3 coreCol = mix(mix(uWhite*0.6, cc, vSplit), uRed*1.5, vRed);
  c += coreCol*core*core*(0.012 + 0.06*pulse + 0.10*vLogo + 0.25*vRed*vLogo)*(1.0 - 0.75*vSplit);
  c *= 1.0 + vSplit*0.6*g;
  float fog = 1.0 - smoothstep(16.0, 88.0, vDepth)*0.88;
  float nearF = smoothstep(0.5, 3.2, vDepth);
  float a = vA*fog*nearF*uIntensity*mix(1.0, 1.6, vRed);
  a *= mix(1.0, texture2D(uMask, clamp(vMask, 0.0, 1.0)).a, vK3);
  a *= 1. - vK3*step(.5, uKind)*step(.262, vMask.x)*step(vMask.x, .442); a *= mix(1., mix(uQol, (.3 + .42*pow(.5 + .5*sin(vMask.y*5. - uTime*1.9), 6.)), step(.5, vRed)), smoothstep(.55, 1., vK3));   // the red stem keeps its full threads: bright, with light running up it
  vec2 zd = (vClip - uZone.xy)/uZone.zw; zd *= zd; a *= mix(1.0, .06 + .94*smoothstep(.7, 1.5, sqrt(sqrt(zd.x*zd.x + zd.y*zd.y))), uZk);
  gl_FragColor = vec4(c*a, 1.0);
}`;


const cv = document.getElementById('cv'), stage = document.getElementById('stage'), story = document.getElementById('story'), boot = document.getElementById('boot'), bootDone = () => window.RonnaBoot && RonnaBoot.done();
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); renderer.debug.checkShaderErrors = false; } catch (e) { document.documentElement.classList.add('no-gl'); bootDone(); const tone = () => { story.dataset.theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'; }; tone(); document.addEventListener('ronna:theme', tone); if (document.documentElement.dataset.xiz === '4') import('./signs.js'); throw e; }   // no graphics card: the services still get their signs, as ready pictures (signs-still.js)
let q01 = 1; const DPR = Math.min(devicePixelRatio || 1, 1.5);
renderer.setClearColor(0x000000, 1); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, .1, 300);
if (document.fonts && !WORD) { await Promise.race([document.fonts.load('500 19px "JetBrains Mono"').catch(() => {}), new Promise(r => setTimeout(r, 1200))]); }
const atlas = WORD ? null : buildAtlas(); if (atlas) atlas.anisotropy = renderer.capabilities.getMaxAnisotropy(); const MARK = markMask();
// logo data texture
const logoData = new Float32Array(LOGO_SAMPLES*N_RIBBONS*4);

// ribbon geometry: strip in (t, side), instanced per ribbon
const base = new THREE.InstancedBufferGeometry();
const pos = new Float32Array((SEGS+1)*2*3), idx = [];
for(let i=0;i<=SEGS;i++){ const t=i/SEGS; pos.set([t,-1,0, t,1,0], i*6); if(i<SEGS){ const a=i*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); } }
base.setAttribute('position', new THREE.BufferAttribute(pos,3));
base.setIndex(idx);
const aSeed = new Float32Array(N_RIBBONS*4), aInfo = new Float32Array(N_RIBBONS*4), aLogo = new Float32Array(N_RIBBONS*4);
const rnd = (()=>{ let s = 1337; return ()=>{ s = (s*16807)%2147483647; return (s-1)/2147483646; }; })();
for(let i=0;i<N_RIBBONS;i++){
  aSeed.set([rnd(),rnd(),rnd(),rnd()], i*4);
  const w = 0.1 + Math.pow(rnd(),2.6)*0.3;
  aInfo.set([i%4, Math.floor(rnd()*ROWS), w, (0.02 + rnd()*0.08) * (0.6 + 0.12/w*0.2)], i*4);
  // ~9% of ribbons are red (brand accent); in the finale they become the red slit of the mark
  const red = i % 11 === 0;
  const nA = Math.ceil(N_RIBBONS/11), row = red ? (i/11)/nA : (i - Math.floor(i/11) - 1)/(N_RIBBONS - nA);
  const line = resample(MARK.line(red, Math.min(0.999, Math.max(0.001, row + (rnd()-0.5)*3/N_RIBBONS))), LOGO_SAMPLES);
  line.out.forEach(([x,y],k)=>{ const o = (i*LOGO_SAMPLES + k)*4; logoData[o]=x; logoData[o+1]=y; logoData[o+3]=1; });
  aLogo.set([i, 0, red ? 1 : 0, line.L], i*4);
}
const logoTex = new THREE.DataTexture(logoData, LOGO_SAMPLES, N_RIBBONS, THREE.RGBAFormat, THREE.FloatType);
logoTex.minFilter = logoTex.magFilter = THREE.NearestFilter; logoTex.needsUpdate = true;
base.setAttribute('aSeed', new THREE.InstancedBufferAttribute(aSeed,4));
base.setAttribute('aInfo', new THREE.InstancedBufferAttribute(aInfo,4));
base.setAttribute('aLogo', new THREE.InstancedBufferAttribute(aLogo,4));
base.instanceCount = N_RIBBONS;

const ribbonMat = new THREE.ShaderMaterial({
  vertexShader: ribbonVS, fragmentShader: ribbonFS,
  uniforms: {
    ...TEG, uTime:{value:0}, uP:{value:0}, uMouse:{value:new THREE.Vector3(99,99,0)}, uMouseAmt:{value:0},
    uKind:{value:0}, uQol:{value:SOZ ? .2 : 1}, uLogo:{value:logoTex}, uMask:{value:MARK.tex}, uBox:{value:MARK.box}, uLogoRows:{value:N_RIBBONS}, uAtlas:{value:atlas},
    uIntensity:{value:0}, uZone:{value:new THREE.Vector4(0,0,1,1)}, uZk:{value:0}, uWhite:{value:new THREE.Color(0xF2F1EE)}, uGrey:{value:new THREE.Color(0x8a8986)}, uRed:{value:new THREE.Color(0xE10014)},
  },
  transparent:true, depthWrite:false, depthTest:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide,
});
const ribbons = new THREE.Mesh(base, ribbonMat); ribbons.frustumCulled = false; scene.add(ribbons);

// dust / speed particles
const NP = MOBILE ? 700 : 1800;
const pp = new Float32Array(NP*3), ps = new Float32Array(NP);
for(let i=0;i<NP;i++){ pp.set([(rnd()-0.5)*44, (rnd()-0.5)*26, -84 + rnd()*94], i*3); ps[i] = rnd(); }
const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp,3)); pg.setAttribute('aS', new THREE.BufferAttribute(ps,1));
const dustMat = new THREE.ShaderMaterial({
  uniforms:{ uTime:{value:0}, uWarp:{value:0}, uDpr:{value:DPR}, uO:{value:1} },
  vertexShader:`uniform float uTime,uWarp,uDpr; attribute float aS; varying float vA;
    void main(){ vec3 p = position; p.z = mod(p.z + 84.0 + uTime*(0.4 + aS*0.6) + uWarp*uTime*0.0, 94.0) - 84.0;
      vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
      gl_PointSize = (1.0 + aS*2.2)*uDpr*(14.0/max(1.0,-mv.z));
      vA = (0.25 + 0.75*aS)*smoothstep(90.0, 20.0, -mv.z)*smoothstep(0.5, 4.0, -mv.z); }`,
  fragmentShader:`uniform float uO; varying float vA; void main(){ vec2 q = gl_PointCoord-0.5; float d = length(q); float a = smoothstep(0.5,0.0,d);
      gl_FragColor = vec4(vec3(0.95,0.94,0.92)*a*vA*0.45*uO, 1.0); }`,
  transparent:true, depthWrite:false, depthTest:false, blending:THREE.AdditiveBlending,
});
const dust = new THREE.Points(pg, dustMat); dust.frustumCulled = false; scene.add(dust);

// singularity: photon ring + warm accretion glow
const singMat = new THREE.ShaderMaterial({
  uniforms:{ uTime:{value:0}, uO:{value:0} },
  vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader:`uniform float uTime,uO; varying vec2 vUv;
    void main(){ vec2 q = vUv - 0.5; float r = length(q)*2.0; float a = atan(q.y, q.x);
      float ring = exp(-(r - 0.26)*(r - 0.26)/0.00078);
      float disk = exp(-(r - 0.30)*(r - 0.30)/0.0144);
      float dopp = 0.45 + 0.55*pow(0.5 + 0.5*sin(a + uTime*0.5), 2.0);
      float streaks = 0.7 + 0.3*sin(a*24.0 - uTime*3.0 + r*40.0);
      vec3 warm = vec3(0.9, 0.02, 0.05), hot = vec3(1.0, 0.82, 0.8), cream = vec3(0.95, 0.94, 0.92);
      vec3 c = hot*ring*(0.7 + 1.6*dopp) + warm*disk*0.75*dopp*streaks + cream*exp(-(r-0.55)*(r-0.55)/0.0625)*0.10;
      c *= smoothstep(1.0, 0.75, r) * smoothstep(0.12, 0.22, r);
      gl_FragColor = vec4(c*uO, 1.0); }`,
  transparent:true, depthWrite:false, depthTest:false, blending:THREE.AdditiveBlending,
});
const sing = new THREE.Mesh(new THREE.PlaneGeometry(1,1), singMat);
sing.visible = !WORD; sing.position.set(0,0,-76); sing.scale.setScalar(26); scene.add(sing);


// the finished stem: a soft bar of light behind its threads, and a breath of red around it
const barMat = new THREE.ShaderMaterial({ uniforms: { o: { value: 0 }, t: { value: 0 } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform float o, t; void main(){ vec2 p = (v - .5)*vec2(9.6, 8.); vec2 d = max(abs(p) - vec2(.25, 2.52), 0.); float r = length(d), c = 1. - smoothstep(0., .02, r), g = exp(-r*1.5)*.085 + exp(-r*6.)*.12; float up = smoothstep(-2.6, 2.6, p.y - (o*2. - 1.)*5.2); vec3 k = vec3(.72, .0, .012)*c*(.75 + .25*exp(-p.x*p.x*60.)) + vec3(.5, 0., .01)*g*(1. - c)*(.9 + .1*sin(t)); float e = (1. - smoothstep(3.4, 4.6, abs(p.x)))*(1. - smoothstep(3., 4., abs(p.y))); gl_FragColor = vec4(k*(1. - up)*o*e, 1.); }' });
const bar = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 8), barMat); bar.position.set((6 - MW / 2) * MARK_S, 0, -.3); if (SOZ) bar.position.z = 0; bar.scale.setScalar(MARK_S / .042); bar.renderOrder = -1; scene.add(bar);
const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera)); const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .7, .22, .32); composer.addPass(bloom); composer.addPass(new OutputPass());
/* the light look (owner, 2026-12-25: "in the light version the main animation stays black"): the same dust as ink on paper. White grains turn black, red stays red; uOq goes 0 -> 1 when the page changes its colour */
const rang = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uOq: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', fragmentShader: 'uniform sampler2D tDiffuse; uniform float uOq; varying vec2 v; vec3 siyoh(vec3 c){ float m = max(c.r, max(c.g, c.b)), s = (m - min(c.r, min(c.g, c.b)))/max(m, .001); vec3 t = (c - (m - s*m))/max(s*m, .001); return mix(vec3(.043, .04, .045), t*vec3(.88, .42, .3) + vec3(0., 0., .07*t.r), smoothstep(.2, .5, s)); } float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); } void main(){ vec3 c = texture2D(tDiffuse, v).rgb, o = 1. - (1. - c)*(1. - vec3(.02, .02, .024)); if (uOq > 0.) { vec2 e = 1./vec2(textureSize(tDiffuse, 0)); vec3 n = texture2D(tDiffuse, v + vec2(e.x, 0.)).rgb + texture2D(tDiffuse, v - vec2(e.x, 0.)).rgb + texture2D(tDiffuse, v + vec2(0., e.y)).rgb + texture2D(tDiffuse, v - vec2(0., e.y)).rgb; c = max(vec3(0.), c + .55*(c - n*.25)); float a = smoothstep(.05, .46, max(c.r, max(c.g, c.b))); o = mix(o, mix(vec3(.949, .945, .933), siyoh(c), a), uOq); } gl_FragColor = vec4(o + (h(gl_FragCoord.xy) - .5)/255., 1.); }' }); composer.addPass(rang);
const yorug = () => document.documentElement.dataset.theme === 'light', rangla = () => { story.dataset.theme = yorug() ? 'light' : 'dark'; }; rangla(); rang.uniforms.uOq.value = +yorug(); document.addEventListener('ronna:theme', rangla);

/* the finished word is made of single grains of star dust, as fine as the stream of the first scene (owner, 2026-12-24); the threads bring it and fade.
   Its "o" is a body from space: 0 moon rim (own grains), 1 eclipse, 2 black hole, 3 ringed planet, 4 sun, 5 galaxy, 6 sunrise behind a planet */
const BELGI = window.RonnaBelgi = window.RonnaBelgi || { o: 0, sh: 0 }; let dona = null, jism = null, kun = null, harf = null; const ustki = new THREE.Scene();
if (SOZ) {
  const N = MOBILE ? 52000 : 120000, P = new Float32Array(N*3), Sd = new Float32Array(N*4), F = new Float32Array(N*2), gs = () => (rnd() + rnd() + rnd() - 1.5)*.82; let n = 0;
  while (n < N) { const x = rnd()*MW, y = rnd()*120, al = markMask.al(x, y); if (rnd() > al) continue; const far1 = rnd() < .07 ? 5.5 : .55, red = x < 13 ? 1 : 0, X = x + gs()*far1*(red ? .6 : 1), Y = y + gs()*far1;
    P.set([(X - MW/2)*MARK_S, -(Y - 60)*MARK_S, (rnd() - .5)*.12], n*3); Sd.set([rnd(), rnd(), rnd(), rnd()], n*4); F.set([red, x > 122 && x < 214 ? 1 : 0], n*2); n++; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('s', new THREE.BufferAttribute(Sd, 4)); g.setAttribute('f', new THREE.BufferAttribute(F, 2));
  dona = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { ...TEG, uP: { value: 0 }, uTime: { value: 0 }, uPx: { value: 1 }, uI: { value: 1 }, uKind: { value: 0 } },
    vertexShader: TEGU + `uniform float uP, uTime, uPx, uKind; attribute vec4 s; attribute vec2 f; varying vec3 vC; varying float vA;
    void main(){ float q = smoothstep(.675 + s.x*.05, .785 + s.x*.05, uP), c = floor(s.y*4.), h = fract(s.y*4.), e = 1. - q;
      vec3 a = vec3(mix(-15., 15., s.z), (1.5 - c)*1.45 + .33 + sin(s.z*6. + c*1.3 + uTime*.45)*.2 + (h - .5)*.8, -2.), p = mix(a, position, q);
      p += vec3(sin(s.w*40. + q*5.), cos(s.w*31. + q*4.), sin(s.x*25.))*sin(q*3.1416)*vec3(.5, .75, 1.2);
      p.xy += q*.007*vec2(sin(uTime*(.6 + s.x) + s.y*40.), cos(uTime*(.5 + s.w) + s.z*40.)); p.xy += q*qoch(p.xy, s, uTime);
      vec4 mv = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*mv; float big = pow(s.w, 9.);
      gl_PointSize = (1.05 + .75*s.z + 2.3*big)*uPx;
      float tw = .62 + .38*sin(uTime*(1.2 + 3.*s.x) + s.y*60.), oq = .72 + .28*sin(position.x*1.15 - uTime*1.1 + sin(position.y*2.4 + uTime*.6)*1.2);   // light runs through the grains, like the stream
      vC = f.x > .5 ? mix(vec3(1., .0, .03), vec3(1., .2, .14), step(.9, s.z)) : s.x > .84 ? vec3(1., .2, .16) : s.x > .45 ? vec3(1., .93, .89) : vec3(.72, .62, .6);
      vA = (.16 + .84*s.w*s.w*s.w + 2.6*big)*tw*oq*smoothstep(0., .35, q)*(1. - f.y*step(.5, uKind))*(f.x > .5 ? 1.1 + 1.3*pow(.5 + .5*sin(position.y*2.1 - uTime*1.9), 6.) : 1.); }`,
    fragmentShader: `uniform float uI; varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vC*vA*uI*smoothstep(.5, .12, d), 1.); }` })); dona.frustumCulled = false; dona.renderOrder = 2; scene.add(dona);
  jism = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { uMa: TEG.uMa, uMo: UMO, t: { value: 0 }, o: { value: 0 }, kind: { value: 0 }, px: { value: .02 }, oq: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v = (uv - .5)*7.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }',
    fragmentShader: `varying vec2 v; uniform float t, o, kind, px, oq; uniform vec2 uMo; uniform float uMa; vec2 lin(vec2 v){ vec2 d = v - uMo; return v - d*.62*uMa*exp(-dot(d, d)*1.3); }
    float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
    float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    float fb(vec2 p){ float a = 0., k = .5; for (int i = 0; i < 4; i++) { a += k*ns(p); p = p*2.07 + 7.3; k *= .5; } return a; }
    float chang(vec2 p){ float g = 0.; for (int k = 0; k < 2; k++) { float cs = max(px*2., .034)*(k == 0 ? 1. : 1.9); vec2 q = p/cs, id = floor(q); float a = h(id + float(k)*17.), b = h(id + 3.7), n = h(id*1.7 + 11. + float(k)); vec2 c = fract(q) - .5 - vec2(a - .5, b - .5)*.5; g += step(k == 0 ? .2 : .72, n)*(1. - smoothstep(.1, .5, length(c)))*(.3 + 1.6*n*n)*(.65 + .35*sin(t*(1. + 3.*a) + b*40.)); } return g; }
    mat2 R(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
    float g2(float x, float w){ x /= w; return exp(-x*x); }
    float yulduz(vec2 d, float L){ float r = length(d); return exp(-r*9.)*1.6 + (exp(-abs(d.y)*46.)*exp(-abs(d.x)*L) + exp(-abs(d.x)*46.)*exp(-abs(d.y)*L*1.5))*.9; }
    const vec3 OQ = vec3(1., .95, .9), QZ = vec3(1., .07, .06), OL = vec3(1., .42, .2);
    void main(){
      vec2 p = lin(v); float r = length(p), a = atan(p.y, p.x), D = .34 + 1.05*chang(p); vec3 c = vec3(0.);
      if (kind < 1.5) {   // eclipse: a black disc, the corona all round, one diamond of light
        vec2 yn = p/max(r, .001); float nur = fb(yn*2.6 + vec2(9., t*.1)) + .45*pow(ns(yn*7. + t*.12), 3.), x = r - .82; float K = smoothstep(0., .02, x);
        c = OQ*g2(x - .03, .035)*2.4 + K*(mix(OQ, QZ, smoothstep(0., .5, x))*exp(-x*(6.6 - 3.6*nur))*(.25 + 1.5*nur)) + QZ*K*exp(-x*2.6)*.16; c *= D;
        vec2 d = p - vec2(cos(.9), sin(.9))*.84; c += mix(OQ, OL, .25)*yulduz(R(-.5)*d, 3.2)*(1.5 + .3*sin(t*1.7));
      } else if (kind < 2.5) {   // black hole: the shadow, the light bent round it, the disc in front
        vec2 q = R(.2)*p; float dop = 1. + .55*clamp(-q.x, -1., 1.), e = length(vec2(q.x, q.y/.17)), str = .55 + .7*fb(vec2(e*9., atan(q.y/.17, q.x)*2. - t*1.6/max(e, .5)));
        float ring = g2(r - .7, .02)*2.2, halo = smoothstep(.69, .74, r)*exp(-(r - .72)*7.)*1.9*(.6 + .5*fb(vec2(a*3. - t*.8, r*14.)));
        float disk = smoothstep(.72, .86, e)*(1. - smoothstep(1.12, 1.44, e))*str*1.9; disk *= q.y < 0. ? 1. : smoothstep(.66, .72, r);
        c = OQ*ring*dop + mix(OQ, QZ, smoothstep(.72, 1.02, r))*halo*dop + mix(OQ, mix(OL, QZ, .5), smoothstep(.8, 1.3, e))*disk*dop; c *= D; c += QZ*exp(-abs(r - .8)*4.)*.07;
      } else if (kind < 3.5) {   // a planet with rings
        vec2 q = R(.42)*p; float R0 = .66, e = length(vec2(q.x, q.y/.27)); vec3 s = vec3(p, sqrt(max(0., R0*R0 - r*r)))/R0; float L = max(0., dot(s, normalize(vec3(-.55, .6, .55)))), in1 = 1. - smoothstep(R0 - .015, R0 + .01, r);
        float yo = .72 + .28*sin(q.y*17. + fb(q*4.)*2.4); c = in1*(mix(OL, OQ, smoothstep(.1, .8, L))*(.03 + 1.25*L*L)*yo + QZ*pow(1. - s.z, 3.)*.5);
        float hq = smoothstep(.86, .9, e)*(1. - smoothstep(1.36, 1.42, e))*(1. - .85*g2(e - 1.14, .025))*(.55 + .6*ns(vec2(e*34., 1.))), old = q.y < 0. ? 1. : 1. - in1; c = mix(c, vec3(0.), hq*in1*step(q.y, 0.)*.85); c += mix(QZ, OQ, smoothstep(1.3, .95, e)*.75)*hq*old*1.25*(1.05 - .35*q.x); c *= D*1.15; c += OL*exp(-max(0., r - R0)*4.5)*.05;
      } else if (kind < 4.5) {   // the sun
        float R0 = .74, x = r - R0, z = sqrt(max(0., R0*R0 - r*r))/R0; vec2 s = p/(z*.7 + .55); float k = fb(s*4.5 + vec2(t*.08, -t*.05) + fb(s*3. - t*.06)*1.6), in1 = 1. - smoothstep(-.01, .015, x);
        c = in1*mix(QZ*.75, mix(OL, OQ, smoothstep(.5, .72, k)), smoothstep(.28, .62, k))*(.55 + 1.3*pow(1. - z, 1.6) + .55*k); float al = fb(p/max(r, .001)*3.4 + vec2(x*3. - t*.2, t*.1));
        c += smoothstep(-.02, .02, x)*(mix(OL, QZ, smoothstep(0., .35, x))*exp(-x*(9.5 - 9.*al))*(.5 + 1.2*al)); vec2 m = p - vec2(cos(.8), sin(.8))*R0; c += OL*g2(length(m*vec2(1., 1.)) - .2, .022)*smoothstep(0., .05, x)*1.3; c *= D*1.1; c += QZ*exp(-max(0., x)*3.4)*.12;
      } else if (kind < 5.5) {   // a spiral galaxy
        vec2 q = R(-.5)*p; q.y /= .72; float e = length(q), b = atan(q.y, q.x), ar = pow(max(0., .5 + .5*cos(2.*b - 6.2*log(e + .12) - t*.35)), 2.2), n = fb(q*5. + 3.);
        c = mix(OQ, mix(OL, QZ, .6), smoothstep(.25, 1.05, e))*ar*(.35 + 1.5*n)*exp(-e*1.05)*(1. - smoothstep(1., 1.42, e))*2.3*smoothstep(.1, .32, e); c += QZ*exp(-e*2.)*.16*(1. - smoothstep(1., 1.5, e)); c *= .15 + 1.5*chang(p); c += mix(OQ, OL, smoothstep(.0, .3, e))*exp(-e*8.5)*2.2;
      } else {   // sunrise behind a planet
        vec2 S = vec2(cos(2.3), sin(2.3)); float R0 = .84, x = r - R0, w = dot(p/max(r, .001), S), nz = pow(max(0., .5 + .5*w), 5.), out1 = smoothstep(-.012, .012, x), k = smoothstep(-.75, .45, sin(t*.7)), kn = mix(.16, 1., k);   // the picked look; the sun sinks into the planet's shadow and rises again (about 9 s), its rays barely there
        c = mix(QZ, OQ, nz)*g2(x, .02 + .03*nz)*(.55 + 3.*nz*kn) + out1*mix(QZ, OL, nz)*exp(-x*(11. - 7.5*nz))*(.22 + 1.5*nz*kn); c += (1. - out1)*mix(QZ, OL, nz)*exp(x*(13. - 6.*nz))*(.1 + 1.1*nz*kn)*(.5 + fb(p*7.)); c *= D;
        vec2 d = p - S*(R0 + mix(-.24, .015, k)), e = R(-.75)*d; float ld = length(d), nur = exp(-abs(e.y)*46.)*exp(-abs(e.x)*3.4) + exp(-abs(e.x)*46.)*exp(-abs(e.y)*5.); c += (mix(OQ, OL, .2)*(exp(-ld*9.)*2.4 + nur*.42) + OL*exp(-ld*2.8)*.34*out1)*k*mix(out1, 1., smoothstep(.55, 1., k));
      }
      c = mix(c, min(c, vec3(1.1))*vec3(1., .2, .06), oq); gl_FragColor = vec4(c*o*(1. - smoothstep(2.6, 3.4, r)), 1.); }` }));
  jism.position.set((168 - MW/2)*MARK_S, -(78 - 60)*MARK_S, 0); jism.scale.setScalar(7*42*MARK_S); jism.renderOrder = 3; jism.visible = false; scene.add(jism);
  /* the same planet for the light look (owner, 2026-12-26: "the o is smeared with red"): a ball of black dust, the sun coming up behind it. Drawn over the finished picture, because the ink pass can only make things darker */
  kun = new THREE.Mesh(jism.geometry, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, premultipliedAlpha: true, uniforms: { uMa: TEG.uMa, uMo: UMO, t: { value: 0 }, o: { value: 0 }, px: { value: .02 } }, vertexShader: jism.material.vertexShader,
    fragmentShader: `varying vec2 v; uniform float t, o, px; uniform vec2 uMo; uniform float uMa; vec2 lin(vec2 v){ vec2 d = v - uMo; return v - d*.62*uMa*exp(-dot(d, d)*1.3); }
    float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
    float dona(vec2 p, float zich){ float bo = 1.; for (int k = 0; k < 5; k++) { float f = float(k), cs = max(px*1.7, .0105)*(1. + .16*f), b = .6 + f*1.13; vec2 q = mat2(cos(b), sin(b), -sin(b), cos(b))*p/cs + f*7.3, id = floor(q); float n = h(id + f*17.1); vec2 c = fract(q) - .5 - (vec2(h(id + 3.7), h(id + 9.1)) - .5)*.6; bo *= 1. - step(n, zich)*(1. - smoothstep(.3, .56, length(c))); } return 1. - bo; }
    void ust(inout vec4 c, vec3 rang, float a){ a = clamp(a, 0., 1.); c = vec4(rang*a + c.rgb*(1. - a), a + c.a*(1. - a)); }
    void main(){ vec2 p = lin(v), S = vec2(cos(2.3), sin(2.3)); float R0 = .86, r = length(p), x = r - R0, w = dot(p/max(r, .001), S), k = smoothstep(-.75, .45, sin(t*.7)), kn = mix(.62, 1., k);
      vec2 d = p - S*(R0 + mix(-.16, .03, k)); float l = length(d), yon = pow(max(0., .5 + .5*w), 4.), tash = smoothstep(-.012, .012, x); vec4 c = vec4(0.);
      vec3 QZ = vec3(.88, .0, .08), OL = vec3(1., .36, .1), SR = vec3(1., .72, .3);
      float nur = exp(-max(0., l - .12)*3.7)*kn; vec3 rg = mix(QZ, OL, smoothstep(.34, .8, nur)); 
      ust(c, rg, (nur*.2 + nur*nur*.75)*tash); ust(c, rg, dona(p*1.25, max(0., nur - .05)*.95)*tash*.9);                                        // the glow: soft light first, dust in it
      ust(c, mix(OL, SR, smoothstep(.26, .12, l)), (1. - smoothstep(.13, .3, l))*kn*tash); ust(c, vec3(1., .96, .86), (1. - smoothstep(.07, .15, l))*k*tash);   // the sun itself
      float kich = smoothstep(.009, .014, px), z = sqrt(max(0., 1. - r*r/(R0*R0))), zich = mix(.16, .02, smoothstep(.4, .9 - .08*kich, z)) + (.3 + .1*kich)*(1. - smoothstep(.36 + .18*kich, .74 + .06*kich, z));   // small on a phone: a fuller ring
      ust(c, vec3(.043, .04, .045), dona(p + 3., zich)*(1. - smoothstep(-.006, .02, x + (h(floor(p/.02)) - .5)*.03)));      // the ball
      float chet = exp(-pow((x + .012)/(.014 + .042*yon), 2.)); ust(c, mix(QZ, mix(OL, SR, smoothstep(.75, 1., yon)), smoothstep(.3, .8, yon*kn)), chet*smoothstep(.04, .4, yon*(.5 + .5*kn)));   // its lit edge
      gl_FragColor = c*o*(1. - smoothstep(2.4, 3.2, r)); }` }));
  kun.position.copy(jism.position); kun.scale.copy(jism.scale); kun.frustumCulled = false; ustki.add(kun);
  /* the letters of the light look (owner, 2026-12-26: "make the dust of the word like the other parts, it is blurred"): small even grains inside a clean edge, as in the signs of the services. The same path as the dark grains */
  const HARF_Q = .24, harfDon = Q => { const pos = [], sd = [], fl = [], R = Math.random, ich = (x, y) => markMask.al(x, y) > .5;
    for (let y = 0; y < 120; y += Q) for (let x = 0; x < MW; x += Q) { const X = x + (R() - .5)*Q*1.1, Y = y + (R() - .5)*Q*1.1; if (!ich(X, Y)) continue; const e = MOBILE ? 1.9 : 1.3, chet = !(ich(X - e, Y) && ich(X + e, Y) && ich(X, Y - e) && ich(X, Y + e)); if (R() < (X < 13 ? .04 : chet ? .12 : .2)) continue;
      pos.push((X - MW/2)*MARK_S, -(Y - 60)*MARK_S, 0); sd.push(R(), R(), R(), R()); fl.push(X < 13 ? 1 : 0, X > 122 && X < 214 ? 1 : 0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(sd, 4)); g.setAttribute('f', new THREE.Float32BufferAttribute(fl, 2)); return g; };
  // one standard word for every screen: the same grains, their size tied to the size of the word, so it only scales, like a picture (owner, 2026-12-26)
  {
    harf = new THREE.Points(harfDon(HARF_Q), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { ...TEG, uP: { value: 0 }, uTime: { value: 0 }, uPx: { value: 1 }, uI: { value: 0 }, uOr: { value: 0 }, uCh: { value: new THREE.Vector2((6.5 - MW / 2) * MARK_S, 6.5 * MARK_S) } },
      vertexShader: TEGU + `uniform float uP, uTime, uPx, uOr; uniform vec2 uCh; attribute vec4 s; attribute vec2 f; varying vec3 vC; varying float vA;
      void main(){ float q = smoothstep(.675 + s.x*.05, .785 + s.x*.05, uP), c = floor(s.y*4.), h = fract(s.y*4.), e = 1. - q;
        vec3 a = vec3(mix(-15., 15., s.z), (1.5 - c)*1.45 + .33 + sin(s.z*6. + c*1.3 + uTime*.45)*.2 + (h - .5)*.8, -2.), p = mix(a, position, q);
        p += vec3(sin(s.w*40. + q*5.), cos(s.w*31. + q*4.), sin(s.x*25.))*sin(q*3.1416)*vec3(.5, .75, 1.2);
        p.xy += q*.005*vec2(sin(uTime*(.6 + s.x) + s.y*40.), cos(uTime*(.5 + s.w) + s.z*40.)); p.xy += q*qoch(p.xy, s, uTime);
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); gl_PointSize = max(1.3, (2.2 + .5*s.z)*uOr);
        float ch = abs(position.x - uCh.x)/uCh.y, nf = .5 + .5*sin(uTime*(1.4 + 3.*s.x) + s.y*60.), ol = .5 + .5*sin(position.y*1.7 - uTime*1.5 + s.z*.9), qizg = (1. - smoothstep(.1, .95, ch + .35*(s.w - .5)))*(.62 + .38*ol);   // the red bar burns as in the dark look: an ember core, pure red at the sides (owner, 2026-12-26); the black letters are left as they were
        vC = f.x > .5 ? mix(vec3(.96, .0, .05), mix(vec3(1., .3, .16), vec3(1., .74, .6), nf*nf), qizg) : s.w > .95 ? vec3(.88, .0, .08) : vec3(.012, .012, .016);
        vA = (.95 + .05*sin(uTime*(1.2 + 3.*s.x) + s.y*60.))*smoothstep(0., .35, q)*(1. - f.y); }`,
      fragmentShader: `uniform float uI; varying vec3 vC; varying float vA; void main(){ float a = vA*uI*(1. - smoothstep(.34, .52, length(gl_PointCoord - .5))); if (a < .01) discard; gl_FragColor = vec4(vC, a); }` }));
    harf.userData.q = HARF_Q; harf.frustumCulled = false; harf.renderOrder = -1; ustki.add(harf);
    const nur = new THREE.Mesh(new THREE.PlaneGeometry(133, 240), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { uI: harf.material.uniforms.uI, uP: harf.material.uniforms.uP, uTime: harf.material.uniforms.uTime }, vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }',
      fragmentShader: 'uniform float uI, uP, uTime; varying vec2 v; void main(){ vec2 d = max(abs(v) - vec2(5., 58.), 0.); float l = length(d), n = .86 + .14*sin(uTime*1.3), a = (.42*exp(-l*l/60.) + .2*exp(-l/13.))*n*(1. - smoothstep(36., 60., l)); gl_FragColor = vec4(.95, .0, .05, a*uI*smoothstep(.76, .84, uP)); }' }));
    nur.position.set((6.5 - MW / 2) * MARK_S, 0, 0); nur.scale.setScalar(MARK_S); nur.renderOrder = -2; harf.add(nur); }   // the light around the burning bar
}

/* scroll (0..1) -> the original story time; the end holds on the finished R instead of blowing it apart */
const MAP = [[0, 0], [.17, .1], [.32, .3], [.45, .385], [.55, .55], [.62, .65], [.8, .845], [1, .865]];
const story2 = f => { for (let i = 1; i < MAP.length; i++) if (f <= MAP[i][0]) { const a = MAP[i - 1], b = MAP[i]; return a[1] + (b[1] - a[1]) * (f - a[0]) / (b[0] - a[0]); } return MAP[MAP.length - 1][1]; };
const KEYS = [[0, 0, 0, 10, 0, 0, 0, 0], [.09, 0, 0, 10, 0, 0, 0, 0], [.28, 0, 0, 6.5, 0, 0, -60, .35], [.4, 0, 0, 4.5, 0, 0, -60, .9], [.53, -2.4, .8, 11, .6, 0, -2, 0], [.66, -1.8, .5, 10, .6, 0, -2, 0], [.81, 0, 0, 10.5, 0, 0, 0, 0], [.87, 0, 0, 9.9, 0, 0, 0, 0]];
const camAt = p => { let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++; const a = KEYS[i], b = KEYS[i + 1], f = ss(cl((p - a[0]) / (b[0] - a[0]))); return a.map((x, j) => x + (b[j] - x) * f); };
const PAN = SOZ && innerWidth > innerHeight ? [[0, .06, .12], [.2, .06, .12], [.32, -.12, .08], [.46, -.12, .08], [.55, 0, 0], [.62, 0, .06], [.72, 0, .13], [1, 0, .13]] : innerWidth > innerHeight ? [[0, .06, .12], [.2, .06, .12], [.32, -.12, .08], [.46, -.12, .08], [.55, 0, 0], [.62, -.1, 0], [.7, -.17, 0], [.79, -.17, 0], [.87, .17, 0], [1, .17, 0]] : [[0, 0, .16], [1, 0, .16]];
const panAt = f => { for (let i = 1; i < PAN.length; i++) if (f <= PAN[i][0]) { const a = PAN[i - 1], b = PAN[i], t = sm(a[0], b[0], f); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; } return PAN[PAN.length - 1].slice(1); };

/* ---------- words: one stage of text per stage of the picture ---------- */
const eOut = x => 1 - Math.pow(1 - x, 3), eIn = x => x * x * x;
const STG = [...document.querySelectorAll('.stg')].map(el => ({ el, w: el.dataset.w.split(',').map(Number), fx: el.dataset.fx, lns: [...el.querySelectorAll('.ln')], vis: null, key: '' }));
function line(fx, i, n, e, x) { const st = .32, span = 1 + st * (n - 1), ei = cl(e * span - st * i), xi = cl(x * span - st * i); if (RM) return ['', ei * (1 - xi)]; const k = 1 - eOut(ei), o = eIn(xi), mid = i - (n - 1) / 2; let tx = 0, ty = 0, sx = 1;
  if (fx === 'flow') { tx = -90 * k + 220 * o; } else if (fx === 'speed') { tx = 300 * k - 420 * o; sx = 1 + .6 * k + .7 * o; } else if (fx === 'gather') { ty = mid * 90 * k - mid * 20 * o; tx = -120 * k - 90 * o; } else ty = 26 * k;
  return [`translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${sx.toFixed(3)},1)`, ei * (1 - o)]; }
function zones() { const B = stage.getBoundingClientRect(); for (const S of STG) { const keep = S.lns.map(l => l.style.transform); S.lns.forEach(l => l.style.transform = 'none'); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const rg = document.createRange();
  S.el.querySelectorAll('h1,h2,.sub').forEach(e => { rg.selectNodeContents(e); for (const r of rg.getClientRects()) { if (r.width < 2) continue; x0 = Math.min(x0, r.left); x1 = Math.max(x1, r.right); y0 = Math.min(y0, r.top); y1 = Math.max(y1, r.bottom); } }); S.lns.forEach((l, i) => l.style.transform = keep[i]);
  S.z = [((x0 + x1) / 2 - B.left) / B.width * 2 - 1, 1 - ((y0 + y1) / 2 - B.top) / B.height * 2, (x1 - x0) / B.width + .02, (y1 - y0) / B.height + .03]; } }
let t0 = 0;
function words(f, now) { let zk = 0; if (!t0 || (window.RonnaBoot && !RonnaBoot.open)) t0 = now; const intro = RM ? 1 : cl((now - t0) / 1500);
  for (const S of STG) { const [a, b, c, d] = S.w, e = a < 0 ? intro : cl((f - a) / (b - a)), x = cl((f - c) / (d - c)), key = e.toFixed(3) + x.toFixed(3); { const o = Math.min(1, e * 1.6) * (1 - x); if (o > zk && S.z) { zk = o; ribbonMat.uniforms.uZone.value.set(...S.z); } } if (key === S.key) continue; S.key = key; let any = false;
    S.lns.forEach((ln, i) => { const [t, o] = line(S.fx, i, S.lns.length, e, x); ln.style.opacity = o.toFixed(3); ln.style.transform = t; if (o > .01) any = true; }); if (any !== S.vis) { S.vis = any; S.el.style.visibility = any ? 'visible' : 'hidden'; } S.el.classList.toggle('live', any && e > .9 && x < .1); } ribbonMat.uniforms.uZk.value = zk * (f > .8 ? .0 : 1); }


/* the four streams carry the four kinds of work */
const LB = (WORD ? [] : ["Sun'iy intellekt", 'ERP va CRM', 'Web va mobil', 'Kiberxavfsizlik']).map(t => { const e = document.createElement('div'); e.className = 'lane'; e.textContent = t; stage.appendChild(e); return e; });
/* the words gather from dust, as the headlines do (owner, 2026-12-24); place and arrival stay as they were */
if (window.RonnaYulduz && RonnaYulduz.qosh) LB.forEach(e => RonnaYulduz.qosh(e));
let wordB = -99, W_ = 1, H_ = 1, top = 0, len = 1, far = 1;
function measure() { top = story.getBoundingClientRect().top + scrollY; len = Math.max(1, story.offsetHeight - innerHeight); }
function size() { const r = stage.getBoundingClientRect(); W_ = r.width; H_ = r.height; const asp = W_ / H_, pr = DPR * q01; camera.aspect = asp; camera.fov = asp < 1.6 ? Math.min(64, 2 * Math.atan(Math.tan(22.5 * Math.PI / 180) * 1.6 / asp) * 180 / Math.PI) : 45; far = asp < 1 ? Math.max(1.0001, .75 / asp) : 1; renderer.setPixelRatio(pr); renderer.setSize(W_, H_, false); composer.setPixelRatio(pr); composer.setSize(W_, H_); measure(); zones(); }
/* the word gathers by the clock: f runs from the scattered grains to the finished word */
let born = 0; const wordAt = dt => { born += dt; const u = cl(born / 2.1); return .645 + .255 * (1 - Math.pow(1 - u, 1.7)); };
let at = 0, last = 0, time = 0, dustT = 0, inten = 0, vis = true, mA = 0, n = 0, slow = 0; const mN = new THREE.Vector2(), mS = new THREE.Vector2(), ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 2), hit = new THREE.Vector3(), v = new THREE.Vector3();
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mN.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); mA = 1; }, { passive: true });
new IntersectionObserver(([e]) => { vis = e.isIntersecting; last = 0; }).observe(story);
const yer = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), mT = new THREE.Vector2(), nq = new THREE.Vector3(); let ust = false;
if (matchMedia('(hover:hover)').matches && !RM) { addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = cv.getBoundingClientRect(); mT.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ust = true; }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => { ust = false; }); addEventListener('blur', () => { ust = false; }); }
function tegish(dt) {   // where the pointer is on the word, and how fast it goes
  const m = TEG.uMp.value, w = TEG.uMv.value; let on = 0; ray.setFromCamera(mT, camera);
  if (ust && SOZ && born > 2 && ray.ray.intersectPlane(yer, nq) && Math.abs(nq.y) < 2.1 && Math.abs(nq.x) < MW * MARK_S / 2 + .9) { on = 1; if (TEG.uMa.value < .02) m.set(nq.x, nq.y); const k = 1 - Math.exp(-dt * 13), x = (nq.x - m.x) * k, y = (nq.y - m.y) * k; m.x += x; m.y += y; const e = 1 - Math.exp(-dt * 7), c = q => Math.max(-.7, Math.min(.7, q)); w.x += (c(x / dt * .09) - w.x) * e; w.y += (c(y / dt * .09) - w.y) * e; } else w.multiplyScalar(Math.exp(-dt * 5));
  TEG.uMa.value += (on - TEG.uMa.value) * (1 - Math.exp(-dt * (on ? 7 : 2.6)));   // back to its place more slowly than it parted
  if (jism) UMO.value.set((m.x - jism.position.x) / (42 * MARK_S), (m.y - jism.position.y) / (42 * MARK_S));
}
function frame(now) {
  requestAnimationFrame(frame); if (!vis || document.hidden || last && now - last < 9.6) return; const raw = last ? (now - last) / 1000 : 1 / 60, dt = Math.min(.05, raw); last = now; if (!RM) time += dt;
  const tg = pin !== null ? +pin : cl((scrollY - top) / len); if (WORD && pin === null) at = RM ? .9 : wordAt(dt); else at = RM || pin !== null ? tg : at + (tg - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(tg - at) < 1e-5) at = tg;
  const f = at, p = story2(f), U = ribbonMat.uniforms, R = sm(.72, .84, p); inten += ((WORD ? .34 * sm(.79, .86, p) : .34) - inten) * (1 - Math.exp(-dt * 2.4)); ribbons.visible = inten > .002;
  U.uTime.value = time; U.uP.value = p; let yarq = Math.exp(-Math.pow((f - .85) / .046, 2)); if (NUR && f > .85) yarq = Math.max(yarq, .66 + (RM ? 0 : .07 * Math.sin(now / 1150))); U.uIntensity.value = inten * (1 + (SOZ ? (far > 1 ? 4.6 : 2.7) : 1.0) * R + 2.2 * yarq); if (!RM) dustT += dt * (1 + band(p, .12, .24, .36, .46) * 16); dustMat.uniforms.uTime.value = dustT; singMat.uniforms.uTime.value = time; singMat.uniforms.uO.value = band(p, .14, .26, .4, .5) * 1.4; barMat.uniforms.o.value = sm(.825, .862, p) * (.55 + .8 * yarq); barMat.uniforms.t.value = time;
  if (dona) { const J = jism.material.uniforms, d = dona.material.uniforms, on = sm(.745, .85, p); U.uKind.value = d.uKind.value = J.kind.value = BELGI.o; d.uP.value = p; d.uTime.value = J.t.value = time; d.uPx.value = DPR * q01 * cl(W_ / 1500 * .5 + .55) * (W_ > 1700 ? W_ / 1700 : 1); d.uI.value = (MOBILE ? .36 : .42) * (1 + .3 * yarq); dona.visible = p > .66; jism.visible = BELGI.o > 0 && on > .002; const oqda = rang.uniforms.uOq.value, K = kun.material.uniforms; J.o.value = on * (.8 + .3 * yarq) * (1 - oqda); kun.visible = BELGI.o > 5.5 && on * oqda > .002; K.o.value = on * oqda; K.t.value = time; K.px.value = J.px.value; if (BELGI.o > 0) { const H = harf.material.uniforms; H.uP.value = p; H.uTime.value = time; H.uPx.value = d.uPx.value; H.uI.value = oqda; harf.visible = p > .66 && oqda > .002; d.uI.value *= 1 - oqda; if (oqda > .998) dona.visible = false; const yoq = 1 - oqda * sm(.76, .85, p); U.uIntensity.value *= yoq; barMat.uniforms.o.value *= yoq; } else harf.visible = false; }
  bloom.strength = .56 + .5 * yarq + band(p, .2, .28, .38, .46) * .2 - R * (SOZ ? .34 : .22);
  const c = camAt(p), k = (1 + (far - 1) * (p > .12 && p < .46 ? 0 : 1)) * (SOZ && far > 1 ? 1 + .42 * sm(.62, .78, p) : 1); mS.lerp(mN, 1 - Math.exp(-dt * 4)); const par = RM ? 0 : 1 - band(p, .15, .25, .42, .5);
  camera.position.set(c[4] + (c[1] - c[4]) * k + mS.x * .45 * par, c[5] + (c[2] - c[5]) * k + mS.y * .3 * par, c[6] + (c[3] - c[6]) * k); const r = c[7] + Math.sin(time * .15) * .02; camera.up.set(Math.sin(r), Math.cos(r), 0); camera.lookAt(v.set(c[4], c[5], c[6])); camera.updateProjectionMatrix();
  const [px, py] = panAt(f); camera.projectionMatrix.elements[8] -= 2 * px; camera.projectionMatrix.elements[9] -= 2 * py; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); camera.updateMatrixWorld(); sing.lookAt(camera.position);
  if (harf && p > .7) { const y0 = (v.set(0, -60 * MARK_S, 0).project(camera).y), y1 = v.set(0, 60 * MARK_S, 0).project(camera).y, sb = (.5 - y0 * .5) * H_; harf.material.uniforms.uOr.value = (y1 - y0) * .5 * H_ / 120 * harf.userData.q * DPR * q01; dona.material.uniforms.uPx.value = Math.max(dona.material.uniforms.uPx.value, harf.material.uniforms.uOr.value * (MOBILE ? 2.8 : 1.85));   // uOr: the step between the grains in pixels
    if (p > .85 && Math.abs(sb - wordB) > 8) { wordB = sb; story.style.setProperty('--word-bottom', Math.round(sb) + 'px'); } }   // where the word really ends: the text stands under it on every screen
  if (jism && p > .7) { v.copy(jism.position).project(camera); BELGI.x = (v.x * .5 + .5) * W_; BELGI.y = (-v.y * .5 + .5) * H_; jism.material.uniforms.px.value = 7 * 42 * MARK_S / Math.max(1, Math.abs(v.set(jism.position.x + 3.5 * 42 * MARK_S, jism.position.y, 0).project(camera).x * .5 * W_ + .5 * W_ - BELGI.x) * 2 * DPR * q01) / (42 * MARK_S); }
  tegish(dt); ray.setFromCamera(mS, camera); if (ray.ray.intersectPlane(plane, hit)) U.uMouse.value.copy(hit); U.uMouseAmt.value += ((mA && !MOBILE ? 1 : 0) - U.uMouseAmt.value) * (1 - Math.exp(-dt * 3));
  LB.forEach((e, i) => { const o = band(p, .52 + i * .012, .56 + i * .012, .635, .665); e.style.opacity = o.toFixed(3); if (o > .003) { const x = MOBILE ? -4.5 : -3.4 + i * 1.5; v.set(x, (1.5 - i) * 1.45 + .33 + Math.sin(x * .2 + i * 1.3 + time * .45) * .2 + .48, -2).project(camera); e.style.transform = `translate(${Math.max(MOBILE ? 40 : 60, (v.x * .5 + .5) * W_).toFixed(1)}px,${((-v.y * .5 + .5) * H_ + (1 - o) * 14).toFixed(1)}px) translateY(-60%)`; } });
  { const u = rang.uniforms.uOq, q = +yorug(); u.value = RM || Math.abs(q - u.value) < .01 ? q : u.value + (q - u.value) * (1 - Math.exp(-dt * 9)); }
  bloom.strength *= 1 - .93 * rang.uniforms.uOq.value; if (jism) jism.material.uniforms.oq.value = rang.uniforms.uOq.value;   // no smoke round the ink; the sun is red there
  composer.render(dt); if (kun && (kun.visible || harf.visible)) { renderer.autoClear = false; renderer.setRenderTarget(null); renderer.render(ustki, camera); renderer.autoClear = true; } words(f, now); if (window.RonnaYulduz) RonnaYulduz.frame(f, now, dt, W_ / 2, H_ / 2, 0); if (n++ === 1) bootDone();
  if (n > 60 && pin === null) { slow += ((raw > .024 ? 1 : 0) - slow) * .03; if (slow > .6 && n % 60 === 0 && q01 > .55) { q01 -= .15; size(); slow = 0; } }
}
size(); addEventListener('resize', size); document.addEventListener('ronna:body-ready', measure); if (document.fonts) document.fonts.ready.then(zones); requestAnimationFrame(frame); setTimeout(bootDone, 6000);
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vis = false; });
window.__signal = () => ({ shakl: 'iplar', pos: +at.toFixed(3), quality: q01, gl: true });
if (document.documentElement.dataset.xiz === '4') { const signs = () => import('./signs.js');
  // the opening word gets the first moments to itself, but a visitor who is already at the services does not wait
  if (WORD && location.hash !== '#xizmatlar' && scrollY < innerHeight / 2) { setTimeout(signs, 1800); addEventListener('scroll', signs, { once: true, passive: true }); } else signs(); }   // the signs of the services
