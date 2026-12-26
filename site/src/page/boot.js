/* The opening loader: the birth of a star (owner's pick, 2026-12-25: "6, but no waiting at all"). A red line grows, bursts, and its dust gathers into the logo "Ronna".
   It never holds the page back: the moment the page is ready it opens to touch and scroll, the light turns transparent and the dust flies apart over it.
   It is drawn in a worker, so it stays smooth while the page itself is loading. Without that it falls back to the plain logo. RonnaBoot.done() is called by the page when it is ready. */
(function () {
  'use strict';
  var el = document.getElementById('boot'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches, w = null, chizildi = false, tugadi = false, B = window.RonnaBoot = { open: false, done: done }, OQ = false;
  try { var tq = /[?&]theme=(light|dark)/.exec(location.search); OQ = (tq ? tq[1] : sessionStorage.getItem('ronna-look:' + location.pathname.replace(/index\.html?$/, '').replace(/\/(?:ru|en)\/$/, '/'))) !== 'dark'; } catch (e) { }   // the visitor's own colour, as theme.js keeps it
  el.setAttribute('data-theme', OQ ? 'light' : 'dark');
  /* the word opens the page by itself: only a plain ground until its first grains are drawn */
  if (document.documentElement.dataset.opening === 'word') { B.done = function () { if (tugadi) return; tugadi = true; B.open = true; el.classList.add('done'); setTimeout(function () { el.style.display = 'none'; }, 260); }; return; }

  function ish() {   // runs in the worker
    var gl, P, F, U = {}, UF = {}, W, H, d, t0, ex = 0, S, N, bA, bB, stop = false;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    function dastur(v, f) { var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link'); return p; }
    var SI = 'vec3 siyoh(vec3 c){ float m = max(c.r, max(c.g, c.b)), s = (m - min(c.r, min(c.g, c.b)))/max(m, .001); vec3 t = (c - (m - s*m))/max(s*m, .001); return mix(vec3(.043, .04, .045), t*vec3(.88, .42, .3) + vec3(0., 0., .07*t.r), smoothstep(.2, .5, s)); }', UM = 'precision highp float;uniform float T,G,E,A,X,L,K,Q;float sm(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}float h(float n){return fract(sin(n*127.1+3.7)*43758.5453);}\n';
    /* every grain: where it flies (by the look), where it stands in the letters, how it leaves */
    var VS = UM + SI + 'attribute vec4 a,s;varying vec4 c;mat2 R(float x){float k=cos(x),z=sin(x);return mat2(k,-z,z,k);}\n' +
      'void main(){vec2 g=a.xy*L,p=vec2(0.);float b=1.,z=1.,red=0.,q;' +
      '{float k=max(0.,X-.62),v=s.z*6.28318,o=1.-exp(-k*3.4),r=o*(s.w<.36?1.02+.03*(s.y-.5):pow(s.y,.55)*1.0);p=vec2(cos(v),sin(v))*r;p*=1.+.05*sin(v*7.+s.x*6.);float y=sm(0.,.42,X);vec2 l=vec2((s.x-.5)*.022,(s.y-.5)*2.*L*.125*y*(1.+.05*sin(X*30.)));p=mix(l,p,sm(0.,.07,k));b=mix(.6,1.3*exp(-k*.9)+.2,sm(0.,.1,k));red=mix(1.,step(.4,s.w),sm(.0,.25,k));}' +
      /* gather: each grain sets out in its own time and bends on the way */
      'float w=clamp(G*1.7-s.w*.45-(a.x+.5)*.25,0.,1.);w=w*w*(3.-2.*w);vec2 e=g-p;p+=e*w+vec2(-e.y,e.x)*.28*sin(w*3.14159)*(s.x-.35);' +
      'float ti=.55+.45*sin(T*(2.+4.*s.x)+s.y*60.),nur=pow(.5+.5*sin(a.x*5.-T*2.1+.6),14.);p+=w*.0016*vec2(sin(T*1.7+s.x*50.),cos(T*1.5+s.y*50.));' +
      'vec3 oq=mix(vec3(.86,.83,.84),vec3(1.,.96,.93),ti),qz=vec3(1.,.06,.1),is=vec3(1.,.62,.34);vec3 c0=mix(mix(oq,is,step(.8,s.x)*.8),qz,red),c1=mix(oq,qz,a.z);c1=mix(c1,mix(vec3(1.,.8,.6),vec3(1.,.4,.3),a.z),nur*.85);' +
      'b=mix(b*(.35+.65*ti),(.5+.4*ti)*(1.+nur*1.2+a.z*.5),w);z=mix(z*(.75+.9*s.x*s.x+step(.985,s.w)*1.6),.8+.4*s.x,w);' +
      /* leave: towards the viewer */
      'p*=1.+E*E*(1.6+5.*s.y);p+=normalize(p+vec2(.001))*E*E*.3*s.x;z*=1.+E*1.4;b*=1.-sm(.3,1.,E);' +
      'b*=sm(0.,.2,X+s.x*.1);gl_Position=vec4(p.x/A,p.y,0.,1.);gl_PointSize=max(1.,z*float(PX));c=vec4(mix(c0,c1,w),b);if(Q>.5)c.rgb=siyoh(c.rgb);}';
    var FS = 'precision mediump float;varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c.rgb,1.)*min(1.,c.a*exp(-r*r*2.6)*(1.-smoothstep(.75,1.,r)));}';
    /* light behind the dust: the line, the flash, a soft red breath. K = how much black still covers the page; light itself stays see-through */
    var BG = UM + SI + 'uniform vec2 V;void main(){vec2 p=(gl_FragCoord.xy/V*2.-1.)*vec2(A,1.);vec3 o=vec3(0.);float in_=sm(0.,.25,X);' +
      '{float k=X-.62,l=length(p),m=L*.125,dy=max(0.,abs(p.y)-m*sm(0.,.42,X));o=(vec3(1.,.55,.45)*exp(-length(vec2(p.x,dy))*46.)+vec3(1.,.04,.1)*exp(-length(vec2(p.x,dy))*9.)*.5)*(1.-sm(0.,.12,k))*in_;if(k>0.){float r=1.02*(1.-exp(-k*3.4));o+=vec3(1.,.9,.82)*exp(-k*9.)*exp(-l*1.8)*1.1+vec3(1.,.2,.14)*exp(-abs(l-r)*24.)*.6*exp(-k*2.2)+vec3(.9,.04,.09)*exp(-l*2.2)*.22;}}' +
      'o+=vec3(.75,.02,.06)*exp(-p.y*p.y*14.-p.x*p.x*1.4)*.13*G;o*=1.-sm(.4,1.,E);o+=(h(dot(gl_FragCoord.xy,vec2(.071,.113)))-.5)/255.;o=max(o,0.);float m=min(1.,max(o.r,max(o.g,o.b)));if(Q>.5){m=1.-exp(-1.5*m);gl_FragColor=vec4(mix(vec3(.949,.945,.933)*K,siyoh(o),m),m+K*(1.-m));}else gl_FragColor=vec4(o,max(K,m));}';
    function harflar(n) {   // the letters of the logo as points: x y in the width of the logo, red stem
      var c = new OffscreenCanvas(1440, 372), x = c.getContext('2d', { willReadFrequently: true }), I = [], Q = [], i, j; x.scale(3, 3); x.translate(0, 2); x.fillStyle = '#fff'; x.fill(new Path2D('M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z')); x.fill(new Path2D('M50 60H76L104 120H76Z')); x.strokeStyle = '#fff'; x.lineWidth = 15;
      ['M133.5 78a34.5 34.5 0 1 0 69 0a34.5 34.5 0 1 0 -69 0', 'M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120', 'M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120', 'M403.5 78a34.5 34.5 0 1 0 69 0a34.5 34.5 0 1 0 -69 0', 'M472.5 36V120'].forEach(function (p) { x.stroke(new Path2D(p)); });
      x.fillStyle = '#f00'; x.fillRect(0, 0, 12, 120); var D = x.getImageData(0, 0, 1440, 372).data, on = function (a, b) { return a >= 0 && a < 1440 && D[(b * 1440 + a) * 4 + 3] > 128; };
      for (j = 2; j < 370; j++) for (i = 0; i < 1440; i++) if (on(i, j)) { var r = D[(j * 1440 + i) * 4 + 1] < 90 ? 1 : 0; I.push(i, j, r); if (!on(i - 3, j) || !on(i + 3, j) || !on(i, j - 3) || !on(i, j + 3)) Q.push(i, j, r); }
      var a = new Float32Array(n * 4); for (i = 0; i < n; i++) { var L = Math.random() < .3 ? Q : I, k = Math.floor(Math.random() * L.length / 3) * 3; a[i * 4] = (L[k] + Math.random()) / 1440 - .5; a[i * 4 + 1] = (186 - L[k + 1] - Math.random()) / 1440; a[i * 4 + 2] = L[k + 2]; } return a; }
    function olch(w, h, r) { W = w; H = h; d = r; gl.canvas.width = Math.round(w * r); gl.canvas.height = Math.round(h * r); }
    function chiz(p, u, X, G) { gl.useProgram(p); gl.uniform1f(u.T, X + 7); gl.uniform1f(u.X, X); gl.uniform1f(u.G, G); gl.uniform1f(u.E, ex); gl.uniform1f(u.A, W / H); gl.uniform1f(u.K, 1 - Math.min(1, ex * 2.2)); gl.uniform1f(u.Q, S.oq ? 1 : 0); gl.uniform1f(u.L, Math.min(1.3, 1.5 * W / H)); }
    function kuch(X) { return Math.max(0, Math.min(1, (X - .95) / 1.15)); }
    function kadr(now) {
      if (stop) return; if (!t0) t0 = now; var X = (now - t0) / 1000 * 2;
      if (S.chiq) { if (!S.ct) { S.ct = now; if (X < .62) { t0 = now - 310; X = .62; } S.g = kuch(X); } ex = Math.min(1, (now - S.ct) / 700); }   // the page is ready: burst at once
      var G = S.chiq ? S.g : kuch(X);
      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height); gl.disable(gl.BLEND); chiz(F, UF, X, G); gl.uniform2f(UF.V, gl.canvas.width, gl.canvas.height); gl.bindBuffer(gl.ARRAY_BUFFER, bB); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disableVertexAttribArray(1); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, S.oq ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE); chiz(P, U, X, G); gl.bindBuffer(gl.ARRAY_BUFFER, bA); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16); gl.drawArrays(gl.POINTS, 0, N);
      if (ex >= 1) { stop = true; var l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return; } requestAnimationFrame(kadr); }
    onmessage = function (m) { m = m.data; if (m.cv) try {
      S = m; gl = m.cv.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' }); olch(m.w, m.h, m.d); N = m.mob ? 15000 : 34000; var a = harflar(N), b = new Float32Array(N * 8), i, k; for (i = 0; i < N; i++) for (k = 0; k < 4; k++) { b[i * 8 + k] = a[i * 4 + k]; b[i * 8 + 4 + k] = Math.random(); }
      P = gl.createProgram && dastur(VS.replace('float(PX)', (m.d * (m.mob ? 1.45 : 1.75) * Math.max(.8, Math.min(1.35, m.h / 900))).toFixed(3)).replace('attribute vec4 a,s', 'attribute vec4 a;attribute vec4 s'), FS); F = dastur('attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', BG);
      var L = gl.getAttribLocation(P, 's'); if (L !== 1) { gl.bindAttribLocation(P, 1, 's'); gl.linkProgram(P); } ['T', 'G', 'E', 'A', 'X', 'L', 'K', 'Q'].forEach(function (u) { U[u] = gl.getUniformLocation(P, u); UF[u] = gl.getUniformLocation(F, u); }); UF.V = gl.getUniformLocation(F, 'V');
      bA = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bA); gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW); bB = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bB); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); requestAnimationFrame(kadr); postMessage('bor'); } catch (e) { postMessage('yoq ' + e.message); }
      else if (m.w) { if (gl) olch(m.w, m.h, m.d); } else if (m.chiq) S.chiq = 1; };
  }
  function yoq(e) { if (e) console.warn('loader:', e); w = null; el.classList.add('oddiy'); }   // the plain logo
  function done() {   // at once, whatever the animation is doing
    if (tugadi) return; tugadi = true; B.open = true; var jonli = w && chizildi; el.classList.add(jonli ? 'ochiq' : 'done'); if (jonli) w.postMessage({ chiq: 1 });
    setTimeout(function () { if (w) w.terminate(); el.style.display = 'none'; }, jonli ? 800 : 260); }
  if (RM || !window.OffscreenCanvas || !window.Worker || !HTMLCanvasElement.prototype.transferControlToOffscreen) yoq();
  else try {
    var c = document.createElement('canvas'), D = function () { return Math.min(devicePixelRatio || 1, innerWidth < 901 ? 2 : 1.5); }; el.insertBefore(c, el.firstChild);
    w = new Worker(URL.createObjectURL(new Blob(['(' + ish + ')()'], { type: 'text/javascript' }))); w.onmessage = function (m) { if (m.data === 'bor') chizildi = true; else yoq(m.data); }; w.onerror = function (e) { yoq(e.message); };
    var o = c.transferControlToOffscreen(); w.postMessage({ cv: o, oq: OQ, w: innerWidth, h: innerHeight, d: D(), mob: innerWidth < 901 }, [o]); addEventListener('resize', function () { if (w && !B.open) w.postMessage({ w: innerWidth, h: innerHeight, d: D() }); });
  } catch (e) { yoq(e.message); }
})();
