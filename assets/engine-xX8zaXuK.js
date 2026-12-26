const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/signs-DbLevAhq.js","assets/preload-helper-C87s-9hO.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,B as n,F as r,I as i,N as a,O as o,P as s,Q as c,R as l,S as u,T as d,U as f,V as p,W as m,X as ee,Z as h,_ as te,c as g,et as ne,f as re,g as _,j as ie,k as ae,l as oe,n as se,o as ce,r as le,s as ue,t as v,tt as de,w as et,x as tt,y as nt,z as rt}from"./three.module-j0Xygcxp.js";import{t as it}from"./preload-helper-C87s-9hO.js";var at={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},y=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ot=new ie(-1,1,1,-1,0,1),st=new class extends se{constructor(){super(),this.setAttribute(`position`,new _([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new _([0,2,0,0,2,0],2))}},ct=class{constructor(e){this._mesh=new o(st,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ot)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},lt=class extends y{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof m?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ee.clone(e.uniforms),this.material=new m({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ct(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},ut=class extends y{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},dt=class extends y{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},en=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new h);this._width=n.width,this._height=n.height,t=new ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nt}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lt(at),this.copyPass.material.blending=0,this.clock=new ue}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ut!==void 0&&(r instanceof ut?n=!0:r instanceof dt&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new h);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},tn=class extends y{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new g}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},nn={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new g(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},rn=class e extends y{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new h(256,256):new h(e.x,e.y),this.clearColor=new g(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ne(i,a,{type:nt}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ne(i,a,{type:nt});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ne(i,a,{type:nt});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=nn;this.highPassUniforms=ee.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new m({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new h(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new c(1,1,1),new c(1,1,1),new c(1,1,1),new c(1,1,1),new c(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=at;this.copyUniforms=ee.clone(u.uniforms),this.blendMaterial=new m({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new g,this.oldClearAlpha=1,this.basic=new ae,this.fsQuad=new ct(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new h(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new m({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new h(.5,.5)},direction:{value:new h(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new m({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};rn.BlurDirectionX=new h(1,0),rn.BlurDirectionY=new h(0,1);var an={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},on=class extends y{constructor(){super();let e=an;this.uniforms=ee.clone(e.uniforms),this.material=new rt({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ct(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},b=new URLSearchParams(location.search).get(`p`),x=matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=matchMedia(`(max-width: 760px)`).matches||matchMedia(`(pointer: coarse)`).matches,C=S?200:440,sn=S?96:150,w=2048,cn=64,ln=w/cn,T=e=>e<0?0:e>1?1:e,un=e=>e*e*(3-2*e),E=(e,t,n)=>un(T((n-e)/(t-e))),D=(e,t,n,r,i)=>e<t||e>i?0:e<n?un(T((e-t)/(n-t))):e<=r?1:1-un(T((e-r)/(i-r))),O=document.documentElement.dataset.opening===`word`,dn=[`buyurtma qabul qilindi`,`to'lov tushdi`,`hisobot tayyor`,`mijozga javob yuborildi`,`ombor qoldig'i yangilandi`,`kuryer yo'lga chiqdi`,`ariza ko'rib chiqildi`,`shartnoma imzolandi`,`xodimga vazifa berildi`,`yangi mijoz qo'shildi`,`navbat yangilandi`,`chek yuborildi`,`savolga javob topildi`,`hujjat o'qildi`,`tizim ishlayapti`,`zaxira nusxa olindi`,`eslatma yuborildi`,`narx yangilandi`,`bron tasdiqlandi`,`dars jadvali tayyor`],er=new Set([`tayyor`,`tasdiqlandi`,`tushdi`,`ishlayapti`,`imzolandi`,`topildi`]),k=256,tr=document.documentElement.hasAttribute(`data-nur`),A=document.documentElement.dataset.belgi===`soz`,j=A?480:104,M=A?.0215:.042;function nr(){let t=document.createElement(`canvas`);t.width=(j+8)*4,t.height=512;let n=t.getContext(`2d`);if(n.setTransform(4,0,0,4,16,16),n.fillStyle=`#fff`,n.fill(new Path2D(`M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z`)),n.fill(new Path2D(`M50 60H76L104 120H76Z`)),n.fillRect(-.4,0,12.8,120),A){let e=document.createElement(`canvas`);e.width=t.width,e.height=t.height;let r=e.getContext(`2d`);r.setTransform(4,0,0,4,16,16);let i=r.createLinearGradient(126,36,210,120);i.addColorStop(0,`#fff`),i.addColorStop(.5,`rgba(255,255,255,.95)`),i.addColorStop(.85,`rgba(255,255,255,.4)`),i.addColorStop(1,`rgba(255,255,255,.12)`),r.fillStyle=i,r.beginPath(),r.arc(168,78,42,0,7),r.fill(),r.globalCompositeOperation=`destination-out`,r.fillStyle=`#000`,r.beginPath(),r.arc(175.5,85.5,37,0,7),r.fill(),n.save(),n.setTransform(1,0,0,1,0,0),n.drawImage(e,0,0),n.restore(),n.strokeStyle=`#fff`,n.lineWidth=15;for(let e of[`M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120`,`M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120`,`M472.5 36V120`])n.stroke(new Path2D(e));n.beginPath(),n.arc(438,78,34.5,0,7),n.stroke()}if(A){let e=n.getImageData(0,0,t.width,t.height).data;nr.al=(n,r)=>{let i=(Math.round((r+4)*4)*t.width+Math.round((n+4)*4))*4+3;return(e[i]||0)/255}}let r=new le(t);r.minFilter=et,r.generateMipmaps=!1;let i=(e,t)=>[(e-j/2)*M,-(t-60)*M],[a,o]=i(-4,-4),[s,c]=i(j+4,124);return{tex:r,box:new e(a,c,s,o),line:(e,t)=>e?[i(.5+t*11,120),i(.5+t*11,0)]:[i(20.5,t*120),i(j+.5,t*120)]}}function rr(e,t){let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let r=n[n.length-1],i=[];for(let a=0;a<t;a++){let o=r*a/(t-1),s=1;for(;s<n.length-1&&n[s]<o;)s++;let c=(o-n[s-1])/Math.max(1e-6,n[s]-n[s-1]);i.push([e[s-1][0]+(e[s][0]-e[s-1][0])*c,e[s-1][1]+(e[s][1]-e[s-1][1])*c])}return{out:i,L:r}}var ir=`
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
  vec2 q = texture2D(uLogo, vec2(u*(255.0/${k}.0) + 0.5/${k}.0, (aLogo.x + 0.5)/uLogoRows)).xy;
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

  vec3 view = normalize(cameraPosition - p);
  vec3 sideV = cross(view, tg);
  sideV = length(sideV) < 1e-5 ? vec3(0.0, 1.0, 0.0) : normalize(sideV);
  float w = mix(aInfo.z, mix(0.05 + 0.02*aSeed.x, 0.07, aLogo.z)*${A?innerWidth<innerHeight?`0.95`:`0.74`:`1.0`}, k3)*(1.0 - 0.35*k1*(1.0 - k2));
  w *= mix(1.9, 1.0, k3); vG = vec3(0., side*w*0.5, w); p += sideV*side*w*0.5;

  float L = mix(mix(mix(36.0, 70.0, k1), 36.0, k2), aLogo.w, k3);
  vG.x = t*L - uTime*(.25 + aInfo.w*6.)*(1. - k3) + aSeed.w*50.;
  float rowsPerUnit = 1.0/(aInfo.z*${w/ln}.0);
  vUv = vec2(t*L*rowsPerUnit - uTime*aInfo.w, 1.0 - (aInfo.y + 1.0 - (side*0.5 + 0.5))/${cn}.0);

  float ends = smoothstep(0.0, 0.08, t)*(1.0 - smoothstep(0.86, 1.0, t)*(1.0 - k3));
  ends = mix(ends, 1.0, k3*(1.0 - k4));
  float vort = k1*(1.0 - k2);
  float gain = mix(mix(mix(0.32, 1.0, k1), 0.2, k2), 0.3, k3);
  vA = gain*ends*mix(1.0, smoothstep(1.0, 0.7, t), vort)*(1.0 - 0.7*smoothstep(0.55, 1.0, k4));
  vRed = aLogo.z; vSide = side; vT = t; vChan = aInfo.x; vSplit = k2*(1.0 - k3); vSeed = aSeed.z; vLogo = k3*(1.0 - k4); vK3 = k3;
  { vec2 q = texture2D(uLogo, vec2(clamp(t,0.0,1.0)*(255.0/${k}.0) + 0.5/${k}.0, (aLogo.x + 0.5)/uLogoRows)).xy; vMask = (q - uBox.xy)/(uBox.zw - uBox.xy); }
  vec4 mv = viewMatrix*vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix*mv; vClip = gl_Position.xy / max(gl_Position.w, .01);
}`,ar=`
uniform sampler2D uAtlas;
uniform float uTime, uIntensity;
uniform vec3 uWhite, uGrey, uRed;
varying vec2 vUv; varying float vA, vSide, vT, vDepth, vChan, vSplit, vSeed, vLogo, vRed, vK3;
varying vec2 vMask, vClip; varying vec3 vG; float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); } uniform sampler2D uMask; uniform float uKind, uQol; uniform vec4 uZone; uniform float uZk;
const float FINE = ${A?`0.36`:`0.6`};   // the finished mark is drawn with much finer dust than the stream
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
}`,or=document.getElementById(`cv`),sr=document.getElementById(`stage`),cr=document.getElementById(`story`);document.getElementById(`boot`);var lr=()=>window.RonnaBoot&&RonnaBoot.done(),N;try{N=new de({canvas:or,antialias:!1,powerPreference:`high-performance`}),N.debug.checkShaderErrors=!1}catch(e){throw document.documentElement.classList.add(`no-gl`),lr(),e}var P=1,ur=Math.min(devicePixelRatio||1,1.5);N.setClearColor(0,1),N.toneMapping=4,N.toneMappingExposure=1.1;var F=new f,I=new a(45,1,.1,300);document.fonts&&!O&&await Promise.race([document.fonts.load(`500 19px "JetBrains Mono"`).catch(()=>{}),new Promise(e=>setTimeout(e,1200))]);var dr=O?null:function(){let e=document.createElement(`canvas`);e.width=e.height=w;let t=e.getContext(`2d`);t.clearRect(0,0,w,w),t.font=`500 19px "JetBrains Mono", ui-monospace, Menlo, monospace`,t.textBaseline=`middle`;let n=/(\/\/.*$)|("[^"]*")|(@[A-Za-z]+)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$']*)|(\s+)|([^\sA-Za-z_$\d"@\/]+|\/)/g,r=Math.floor(Math.random()*dn.length);for(let e=0;e<cn;e++){let i=8+Math.random()*30,a=e*ln+ln/2+1;for(;i<w;){let e=dn[r++%dn.length],o;for(n.lastIndex=0;(o=n.exec(e))!==null;){let e=o[0],n,r=.92;if(o[1]?(n=`#00ff00`,r=.42):o[2]?(n=`#80ff80`,r=.95):o[3]?(n=`#ffffff`,r=.95):o[4]?(n=`#80ff80`,r=.95):o[5]?(n=er.has(e)?`#ffffff`:`#00ff00`,r=er.has(e)?1:.8):(n=`#00ff00`,r=.55),o[6]||(t.globalAlpha=r,t.fillStyle=n,t.fillText(e,i,a)),(i+=t.measureText(e).width)>w)break}i+=45.6}}t.globalAlpha=1;let i=new le(e);return i.wrapS=p,i.wrapT=ce,i.minFilter=d,i.magFilter=et,i.generateMipmaps=!0,i.colorSpace=``,i}();dr&&(dr.anisotropy=N.capabilities.getMaxAnisotropy());var ei=nr(),ti=new Float32Array(k*C*4),L=new u,ni=new Float32Array((sn+1)*2*3),ri=[];for(let e=0;e<=sn;e++){let t=e/sn;if(ni.set([t,-1,0,t,1,0],e*6),e<sn){let t=e*2;ri.push(t,t+1,t+2,t+1,t+3,t+2)}}L.setAttribute(`position`,new v(ni,3)),L.setIndex(ri);var ii=new Float32Array(C*4),ai=new Float32Array(C*4),oi=new Float32Array(C*4),R=(()=>{let e=1337;return()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe})();for(let e=0;e<C;e++){ii.set([R(),R(),R(),R()],e*4);let t=.1+R()**2.6*.3;ai.set([e%4,Math.floor(R()*cn),t,(.02+R()*.08)*(.6+.12/t*.2)],e*4);let n=e%11==0,r=Math.ceil(C/11),i=n?e/11/r:(e-Math.floor(e/11)-1)/(C-r),a=rr(ei.line(n,Math.min(.999,Math.max(.001,i+(R()-.5)*3/C))),k);a.out.forEach(([t,n],r)=>{let i=(e*k+r)*4;ti[i]=t,ti[i+1]=n,ti[i+3]=1}),oi.set([e,0,+!!n,a.L],e*4)}var si=new re(ti,k,C,l,te);si.minFilter=si.magFilter=t,si.needsUpdate=!0,L.setAttribute(`aSeed`,new tt(ii,4)),L.setAttribute(`aInfo`,new tt(ai,4)),L.setAttribute(`aLogo`,new tt(oi,4)),L.instanceCount=C;var ci=new m({vertexShader:ir,fragmentShader:ar,uniforms:{uTime:{value:0},uP:{value:0},uMouse:{value:new c(99,99,0)},uMouseAmt:{value:0},uKind:{value:0},uQol:{value:A?.2:1},uLogo:{value:si},uMask:{value:ei.tex},uBox:{value:ei.box},uLogoRows:{value:C},uAtlas:{value:dr},uIntensity:{value:0},uZone:{value:new e(0,0,1,1)},uZk:{value:0},uWhite:{value:new g(0xf2f1ee)},uGrey:{value:new g(9079174)},uRed:{value:new g(0xe10014)}},transparent:!0,depthWrite:!1,depthTest:!1,blending:2,side:2}),li=new o(L,ci);li.frustumCulled=!1,F.add(li);var ui=S?700:1800,di=new Float32Array(ui*3),ea=new Float32Array(ui);for(let e=0;e<ui;e++)di.set([(R()-.5)*44,(R()-.5)*26,-84+R()*94],e*3),ea[e]=R();var ta=new se;ta.setAttribute(`position`,new v(di,3)),ta.setAttribute(`aS`,new v(ea,1));var na=new m({uniforms:{uTime:{value:0},uWarp:{value:0},uDpr:{value:ur},uO:{value:1}},vertexShader:`uniform float uTime,uWarp,uDpr; attribute float aS; varying float vA;
    void main(){ vec3 p = position; p.z = mod(p.z + 84.0 + uTime*(0.4 + aS*0.6) + uWarp*uTime*0.0, 94.0) - 84.0;
      vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
      gl_PointSize = (1.0 + aS*2.2)*uDpr*(14.0/max(1.0,-mv.z));
      vA = (0.25 + 0.75*aS)*smoothstep(90.0, 20.0, -mv.z)*smoothstep(0.5, 4.0, -mv.z); }`,fragmentShader:`uniform float uO; varying float vA; void main(){ vec2 q = gl_PointCoord-0.5; float d = length(q); float a = smoothstep(0.5,0.0,d);
      gl_FragColor = vec4(vec3(0.95,0.94,0.92)*a*vA*0.45*uO, 1.0); }`,transparent:!0,depthWrite:!1,depthTest:!1,blending:2}),ra=new i(ta,na);ra.frustumCulled=!1,F.add(ra);var ia=new m({uniforms:{uTime:{value:0},uO:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform float uTime,uO; varying vec2 vUv;
    void main(){ vec2 q = vUv - 0.5; float r = length(q)*2.0; float a = atan(q.y, q.x);
      float ring = exp(-(r - 0.26)*(r - 0.26)/0.00078);
      float disk = exp(-(r - 0.30)*(r - 0.30)/0.0144);
      float dopp = 0.45 + 0.55*pow(0.5 + 0.5*sin(a + uTime*0.5), 2.0);
      float streaks = 0.7 + 0.3*sin(a*24.0 - uTime*3.0 + r*40.0);
      vec3 warm = vec3(0.9, 0.02, 0.05), hot = vec3(1.0, 0.82, 0.8), cream = vec3(0.95, 0.94, 0.92);
      vec3 c = hot*ring*(0.7 + 1.6*dopp) + warm*disk*0.75*dopp*streaks + cream*exp(-(r-0.55)*(r-0.55)/0.0625)*0.10;
      c *= smoothstep(1.0, 0.75, r) * smoothstep(0.12, 0.22, r);
      gl_FragColor = vec4(c*uO, 1.0); }`,transparent:!0,depthWrite:!1,depthTest:!1,blending:2}),aa=new o(new r(1,1),ia);aa.visible=!O,aa.position.set(0,0,-76),aa.scale.setScalar(26),F.add(aa);var oa=new m({uniforms:{o:{value:0},t:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 v; uniform float o, t; void main(){ vec2 p = (v - .5)*vec2(9.6, 8.); vec2 d = max(abs(p) - vec2(.25, 2.52), 0.); float r = length(d), c = 1. - smoothstep(0., .02, r), g = exp(-r*1.5)*.085 + exp(-r*6.)*.12; float up = smoothstep(-2.6, 2.6, p.y - (o*2. - 1.)*5.2); vec3 k = vec3(.72, .0, .012)*c*(.75 + .25*exp(-p.x*p.x*60.)) + vec3(.5, 0., .01)*g*(1. - c)*(.9 + .1*sin(t)); float e = (1. - smoothstep(3.4, 4.6, abs(p.x)))*(1. - smoothstep(3., 4., abs(p.y))); gl_FragColor = vec4(k*(1. - up)*o*e, 1.); }`}),sa=new o(new r(9.6,8),oa);sa.position.set((6-j/2)*M,0,-.3),A&&(sa.position.z=0),sa.scale.setScalar(M/.042),sa.renderOrder=-1,F.add(sa);var z=new en(N);z.addPass(new tn(F,I));var ca=new rn(new h(4,4),.7,.22,.32);z.addPass(ca),z.addPass(new on);var B=new lt({uniforms:{tDiffuse:{value:null},uOq:{value:0}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uOq; varying vec2 v; vec3 siyoh(vec3 c){ float m = max(c.r, max(c.g, c.b)), s = (m - min(c.r, min(c.g, c.b)))/max(m, .001); vec3 t = (c - (m - s*m))/max(s*m, .001); return mix(vec3(.043, .04, .045), t*vec3(.88, .42, .3) + vec3(0., 0., .07*t.r), smoothstep(.2, .5, s)); } float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); } void main(){ vec3 c = texture2D(tDiffuse, v).rgb, o = 1. - (1. - c)*(1. - vec3(.02, .02, .024)); if (uOq > 0.) { vec2 e = 1./vec2(textureSize(tDiffuse, 0)); vec3 n = texture2D(tDiffuse, v + vec2(e.x, 0.)).rgb + texture2D(tDiffuse, v - vec2(e.x, 0.)).rgb + texture2D(tDiffuse, v + vec2(0., e.y)).rgb + texture2D(tDiffuse, v - vec2(0., e.y)).rgb; c = max(vec3(0.), c + .55*(c - n*.25)); float a = smoothstep(.05, .46, max(c.r, max(c.g, c.b))); o = mix(o, mix(vec3(.949, .945, .933), siyoh(c), a), uOq); } gl_FragColor = vec4(o + (h(gl_FragCoord.xy) - .5)/255., 1.); }`});z.addPass(B);var la=()=>document.documentElement.dataset.theme===`light`,ua=()=>{cr.dataset.theme=la()?`light`:`dark`};ua(),B.uniforms.uOq.value=+la(),document.addEventListener(`ronna:theme`,ua);var V=window.RonnaBelgi=window.RonnaBelgi||{o:0,sh:0},H=null,U=null,W=null,G=null,da=new f;if(A){let e=S?52e3:12e4,t=new Float32Array(e*3),n=new Float32Array(e*4),a=new Float32Array(e*2),s=()=>(R()+R()+R()-1.5)*.82,c=0;for(;c<e;){let e=R()*j,r=R()*120,i=nr.al(e,r);if(R()>i)continue;let o=R()<.07?5.5:.55,l=+(e<13),u=e+s()*o*(l?.6:1),d=r+s()*o;t.set([(u-j/2)*M,-(d-60)*M,(R()-.5)*.12],c*3),n.set([R(),R(),R(),R()],c*4),a.set([l,+(e>122&&e<214)],c*2),c++}let l=new se;l.setAttribute(`position`,new v(t,3)),l.setAttribute(`s`,new v(n,4)),l.setAttribute(`f`,new v(a,2)),H=new i(l,new m({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{uP:{value:0},uTime:{value:0},uPx:{value:1},uI:{value:1},uKind:{value:0}},vertexShader:`uniform float uP, uTime, uPx, uKind; attribute vec4 s; attribute vec2 f; varying vec3 vC; varying float vA;
    void main(){ float q = smoothstep(.675 + s.x*.05, .785 + s.x*.05, uP), c = floor(s.y*4.), h = fract(s.y*4.), e = 1. - q;
      vec3 a = vec3(mix(-15., 15., s.z), (1.5 - c)*1.45 + .33 + sin(s.z*6. + c*1.3 + uTime*.45)*.2 + (h - .5)*.8, -2.), p = mix(a, position, q);
      p += vec3(sin(s.w*40. + q*5.), cos(s.w*31. + q*4.), sin(s.x*25.))*sin(q*3.1416)*vec3(.5, .75, 1.2);
      p.xy += q*.007*vec2(sin(uTime*(.6 + s.x) + s.y*40.), cos(uTime*(.5 + s.w) + s.z*40.));
      vec4 mv = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*mv; float big = pow(s.w, 9.);
      gl_PointSize = (1.05 + .75*s.z + 2.3*big)*uPx;
      float tw = .62 + .38*sin(uTime*(1.2 + 3.*s.x) + s.y*60.), oq = .72 + .28*sin(position.x*1.15 - uTime*1.1 + sin(position.y*2.4 + uTime*.6)*1.2);   // light runs through the grains, like the stream
      vC = f.x > .5 ? mix(vec3(1., .0, .03), vec3(1., .2, .14), step(.9, s.z)) : s.x > .84 ? vec3(1., .2, .16) : s.x > .45 ? vec3(1., .93, .89) : vec3(.72, .62, .6);
      vA = (.16 + .84*s.w*s.w*s.w + 2.6*big)*tw*oq*smoothstep(0., .35, q)*(1. - f.y*step(.5, uKind))*(f.x > .5 ? 1.1 + 1.3*pow(.5 + .5*sin(position.y*2.1 - uTime*1.9), 6.) : 1.); }`,fragmentShader:`uniform float uI; varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vC*vA*uI*smoothstep(.5, .12, d), 1.); }`})),H.frustumCulled=!1,H.renderOrder=2,F.add(H),(U=new o(new r(1,1),new m({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{t:{value:0},o:{value:0},kind:{value:0},px:{value:.02},oq:{value:0}},vertexShader:`varying vec2 v; void main(){ v = (uv - .5)*7.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 v; uniform float t, o, kind, px, oq;
    float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
    float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    float fb(vec2 p){ float a = 0., k = .5; for (int i = 0; i < 4; i++) { a += k*ns(p); p = p*2.07 + 7.3; k *= .5; } return a; }
    float chang(vec2 p){ float g = 0.; for (int k = 0; k < 2; k++) { float cs = max(px*2., .034)*(k == 0 ? 1. : 1.9); vec2 q = p/cs, id = floor(q); float a = h(id + float(k)*17.), b = h(id + 3.7), n = h(id*1.7 + 11. + float(k)); vec2 c = fract(q) - .5 - vec2(a - .5, b - .5)*.5; g += step(k == 0 ? .2 : .72, n)*(1. - smoothstep(.1, .5, length(c)))*(.3 + 1.6*n*n)*(.65 + .35*sin(t*(1. + 3.*a) + b*40.)); } return g; }
    mat2 R(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
    float g2(float x, float w){ x /= w; return exp(-x*x); }
    float yulduz(vec2 d, float L){ float r = length(d); return exp(-r*9.)*1.6 + (exp(-abs(d.y)*46.)*exp(-abs(d.x)*L) + exp(-abs(d.x)*46.)*exp(-abs(d.y)*L*1.5))*.9; }
    const vec3 OQ = vec3(1., .95, .9), QZ = vec3(1., .07, .06), OL = vec3(1., .42, .2);
    void main(){
      vec2 p = v; float r = length(p), a = atan(p.y, p.x), D = .34 + 1.05*chang(p); vec3 c = vec3(0.);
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
      c = mix(c, min(c, vec3(1.1))*vec3(1., .2, .06), oq); gl_FragColor = vec4(c*o*(1. - smoothstep(2.6, 3.4, r)), 1.); }`}))).position.set((168-j/2)*M,-18*M,0),U.scale.setScalar(294*M),U.renderOrder=3,U.visible=!1,F.add(U),(W=new o(U.geometry,new m({transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0,uniforms:{t:{value:0},o:{value:0},px:{value:.02}},vertexShader:U.material.vertexShader,fragmentShader:`varying vec2 v; uniform float t, o, px;
    float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
    float dona(vec2 p, float zich){ float bo = 1.; for (int k = 0; k < 5; k++) { float f = float(k), cs = max(px*1.7, .0105)*(1. + .16*f), b = .6 + f*1.13; vec2 q = mat2(cos(b), sin(b), -sin(b), cos(b))*p/cs + f*7.3, id = floor(q); float n = h(id + f*17.1); vec2 c = fract(q) - .5 - (vec2(h(id + 3.7), h(id + 9.1)) - .5)*.6; bo *= 1. - step(n, zich)*(1. - smoothstep(.3, .56, length(c))); } return 1. - bo; }
    void ust(inout vec4 c, vec3 rang, float a){ a = clamp(a, 0., 1.); c = vec4(rang*a + c.rgb*(1. - a), a + c.a*(1. - a)); }
    void main(){ vec2 p = v, S = vec2(cos(2.3), sin(2.3)); float R0 = .86, r = length(p), x = r - R0, w = dot(p/max(r, .001), S), k = smoothstep(-.75, .45, sin(t*.7)), kn = mix(.62, 1., k);
      vec2 d = p - S*(R0 + mix(-.16, .03, k)); float l = length(d), yon = pow(max(0., .5 + .5*w), 4.), tash = smoothstep(-.012, .012, x); vec4 c = vec4(0.);
      vec3 QZ = vec3(.88, .0, .08), OL = vec3(1., .36, .1), SR = vec3(1., .72, .3);
      float nur = exp(-max(0., l - .12)*3.7)*kn; vec3 rg = mix(QZ, OL, smoothstep(.34, .8, nur)); 
      ust(c, rg, (nur*.2 + nur*nur*.75)*tash); ust(c, rg, dona(p*1.25, max(0., nur - .05)*.95)*tash*.9);                                        // the glow: soft light first, dust in it
      ust(c, mix(OL, SR, smoothstep(.26, .12, l)), (1. - smoothstep(.13, .3, l))*kn*tash); ust(c, vec3(1., .96, .86), (1. - smoothstep(.07, .15, l))*k*tash);   // the sun itself
      float kich = smoothstep(.009, .014, px), z = sqrt(max(0., 1. - r*r/(R0*R0))), zich = mix(.16, .02, smoothstep(.4, .9 - .08*kich, z)) + (.3 + .1*kich)*(1. - smoothstep(.36 + .18*kich, .74 + .06*kich, z));   // small on a phone: a fuller ring
      ust(c, vec3(.043, .04, .045), dona(p + 3., zich)*(1. - smoothstep(-.006, .02, x + (h(floor(p/.02)) - .5)*.03)));      // the ball
      float chet = exp(-pow((x + .012)/(.014 + .042*yon), 2.)); ust(c, mix(QZ, mix(OL, SR, smoothstep(.75, 1., yon)), smoothstep(.3, .8, yon*kn)), chet*smoothstep(.04, .4, yon*(.5 + .5*kn)));   // its lit edge
      gl_FragColor = c*o*(1. - smoothstep(2.4, 3.2, r)); }`}))).position.copy(U.position),W.scale.copy(U.scale),W.frustumCulled=!1,da.add(W);let u=.24,d=e=>{let t=[],n=[],r=[],i=Math.random,a=(e,t)=>nr.al(e,t)>.5;for(let o=0;o<120;o+=e)for(let s=0;s<j;s+=e){let c=s+(i()-.5)*e*1.1,l=o+(i()-.5)*e*1.1;if(!a(c,l))continue;let u=S?1.9:1.3,d=!(a(c-u,l)&&a(c+u,l)&&a(c,l-u)&&a(c,l+u));i()<(c<13?.04:d?.12:.2)||(t.push((c-j/2)*M,-(l-60)*M,0),n.push(i(),i(),i(),i()),r.push(+(c<13),+(c>122&&c<214)))}let o=new se;return o.setAttribute(`position`,new _(t,3)),o.setAttribute(`s`,new _(n,4)),o.setAttribute(`f`,new _(r,2)),o};{G=new i(d(u),new m({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uP:{value:0},uTime:{value:0},uPx:{value:1},uI:{value:0},uOr:{value:0},uCh:{value:new h((6.5-j/2)*M,6.5*M)}},vertexShader:`uniform float uP, uTime, uPx, uOr; uniform vec2 uCh; attribute vec4 s; attribute vec2 f; varying vec3 vC; varying float vA;
      void main(){ float q = smoothstep(.675 + s.x*.05, .785 + s.x*.05, uP), c = floor(s.y*4.), h = fract(s.y*4.), e = 1. - q;
        vec3 a = vec3(mix(-15., 15., s.z), (1.5 - c)*1.45 + .33 + sin(s.z*6. + c*1.3 + uTime*.45)*.2 + (h - .5)*.8, -2.), p = mix(a, position, q);
        p += vec3(sin(s.w*40. + q*5.), cos(s.w*31. + q*4.), sin(s.x*25.))*sin(q*3.1416)*vec3(.5, .75, 1.2);
        p.xy += q*.005*vec2(sin(uTime*(.6 + s.x) + s.y*40.), cos(uTime*(.5 + s.w) + s.z*40.));
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); gl_PointSize = max(1.3, (2.2 + .5*s.z)*uOr);
        float ch = abs(position.x - uCh.x)/uCh.y, nf = .5 + .5*sin(uTime*(1.4 + 3.*s.x) + s.y*60.), ol = .5 + .5*sin(position.y*1.7 - uTime*1.5 + s.z*.9), qizg = (1. - smoothstep(.1, .95, ch + .35*(s.w - .5)))*(.62 + .38*ol);   // the red bar burns as in the dark look: an ember core, pure red at the sides (owner, 2026-12-26); the black letters are left as they were
        vC = f.x > .5 ? mix(vec3(.96, .0, .05), mix(vec3(1., .3, .16), vec3(1., .74, .6), nf*nf), qizg) : s.w > .95 ? vec3(.88, .0, .08) : vec3(.012, .012, .016);
        vA = (.95 + .05*sin(uTime*(1.2 + 3.*s.x) + s.y*60.))*smoothstep(0., .35, q)*(1. - f.y); }`,fragmentShader:`uniform float uI; varying vec3 vC; varying float vA; void main(){ float a = vA*uI*(1. - smoothstep(.34, .52, length(gl_PointCoord - .5))); if (a < .01) discard; gl_FragColor = vec4(vC, a); }`})),G.userData.q=u,G.frustumCulled=!1,G.renderOrder=-1,da.add(G);let e=new o(new r(133,240),new m({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uI:G.material.uniforms.uI,uP:G.material.uniforms.uP,uTime:G.material.uniforms.uTime},vertexShader:`varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`uniform float uI, uP, uTime; varying vec2 v; void main(){ vec2 d = max(abs(v) - vec2(5., 58.), 0.); float l = length(d), n = .86 + .14*sin(uTime*1.3), a = (.42*exp(-l*l/60.) + .2*exp(-l/13.))*n*(1. - smoothstep(36., 60., l)); gl_FragColor = vec4(.95, .0, .05, a*uI*smoothstep(.76, .84, uP)); }`}));e.position.set((6.5-j/2)*M,0,0),e.scale.setScalar(M),e.renderOrder=-2,G.add(e)}}var K=[[0,0],[.17,.1],[.32,.3],[.45,.385],[.55,.55],[.62,.65],[.8,.845],[1,.865]],eo=e=>{for(let t=1;t<K.length;t++)if(e<=K[t][0]){let n=K[t-1],r=K[t];return n[1]+(r[1]-n[1])*(e-n[0])/(r[0]-n[0])}return K[K.length-1][1]},to=[[0,0,0,10,0,0,0,0],[.09,0,0,10,0,0,0,0],[.28,0,0,6.5,0,0,-60,.35],[.4,0,0,4.5,0,0,-60,.9],[.53,-2.4,.8,11,.6,0,-2,0],[.66,-1.8,.5,10,.6,0,-2,0],[.81,0,0,10.5,0,0,0,0],[.87,0,0,9.9,0,0,0,0]],no=e=>{let t=0;for(;t<to.length-2&&e>to[t+1][0];)t++;let n=to[t],r=to[t+1],i=un(T((e-n[0])/(r[0]-n[0])));return n.map((e,t)=>e+(r[t]-e)*i)},q=A&&innerWidth>innerHeight?[[0,.06,.12],[.2,.06,.12],[.32,-.12,.08],[.46,-.12,.08],[.55,0,0],[.62,0,.06],[.72,0,.13],[1,0,.13]]:innerWidth>innerHeight?[[0,.06,.12],[.2,.06,.12],[.32,-.12,.08],[.46,-.12,.08],[.55,0,0],[.62,-.1,0],[.7,-.17,0],[.79,-.17,0],[.87,.17,0],[1,.17,0]]:[[0,0,.16],[1,0,.16]],ro=e=>{for(let t=1;t<q.length;t++)if(e<=q[t][0]){let n=q[t-1],r=q[t],i=E(n[0],r[0],e);return[n[1]+(r[1]-n[1])*i,n[2]+(r[2]-n[2])*i]}return q[q.length-1].slice(1)},io=e=>1-(1-e)**3,ao=e=>e*e*e,oo=[...document.querySelectorAll(`.stg`)].map(e=>({el:e,w:e.dataset.w.split(`,`).map(Number),fx:e.dataset.fx,lns:[...e.querySelectorAll(`.ln`)],vis:null,key:``}));function so(e,t,n,r,i){let a=.32,o=1+a*(n-1),s=T(r*o-a*t),c=T(i*o-a*t);if(x)return[``,s*(1-c)];let l=1-io(s),u=ao(c),d=t-(n-1)/2,f=0,p=0,m=1;return e===`flow`?f=-90*l+220*u:e===`speed`?(f=300*l-420*u,m=1+.6*l+.7*u):e===`gather`?(p=d*90*l-d*20*u,f=-120*l-90*u):p=26*l,[`translate3d(${f.toFixed(1)}px,${p.toFixed(1)}px,0) scale(${m.toFixed(3)},1)`,s*(1-u)]}function co(){let e=sr.getBoundingClientRect();for(let t of oo){let n=t.lns.map(e=>e.style.transform);t.lns.forEach(e=>e.style.transform=`none`);let r=1e9,i=1e9,a=-1e9,o=-1e9,s=document.createRange();t.el.querySelectorAll(`h1,h2,.sub`).forEach(e=>{s.selectNodeContents(e);for(let e of s.getClientRects())e.width<2||(r=Math.min(r,e.left),a=Math.max(a,e.right),i=Math.min(i,e.top),o=Math.max(o,e.bottom))}),t.lns.forEach((e,t)=>e.style.transform=n[t]),t.z=[((r+a)/2-e.left)/e.width*2-1,1-((i+o)/2-e.top)/e.height*2,(a-r)/e.width+.02,(o-i)/e.height+.03]}}var lo=0;function uo(e,t){let n=0;(!lo||window.RonnaBoot&&!RonnaBoot.open)&&(lo=t);let r=x?1:T((t-lo)/1500);for(let t of oo){let[i,a,o,s]=t.w,c=i<0?r:T((e-i)/(a-i)),l=T((e-o)/(s-o)),u=c.toFixed(3)+l.toFixed(3);{let e=Math.min(1,c*1.6)*(1-l);e>n&&t.z&&(n=e,ci.uniforms.uZone.value.set(...t.z))}if(u===t.key)continue;t.key=u;let d=!1;t.lns.forEach((e,n)=>{let[r,i]=so(t.fx,n,t.lns.length,c,l);e.style.opacity=i.toFixed(3),e.style.transform=r,i>.01&&(d=!0)}),d!==t.vis&&(t.vis=d,t.el.style.visibility=d?`visible`:`hidden`),t.el.classList.toggle(`live`,d&&c>.9&&l<.1)}ci.uniforms.uZk.value=n*(e>.8?0:1)}var es=(O?[]:[`Sun'iy intellekt`,`ERP va CRM`,`Web va mobil`,`Kiberxavfsizlik`]).map(e=>{let t=document.createElement(`div`);return t.className=`lane`,t.textContent=e,sr.appendChild(t),t});window.RonnaYulduz&&RonnaYulduz.qosh&&es.forEach(e=>RonnaYulduz.qosh(e));var ts=-99,J=1,Y=1,ns=0,rs=1,is=1;function as(){ns=cr.getBoundingClientRect().top+scrollY,rs=Math.max(1,cr.offsetHeight-innerHeight)}function os(){let e=sr.getBoundingClientRect();J=e.width,Y=e.height;let t=J/Y,n=ur*P;I.aspect=t,I.fov=t<1.6?Math.min(64,2*Math.atan(Math.tan(22.5*Math.PI/180)*1.6/t)*180/Math.PI):45,is=t<1?Math.max(1.0001,.75/t):1,N.setPixelRatio(n),N.setSize(J,Y,!1),z.setPixelRatio(n),z.setSize(J,Y),as(),co()}var ss=0,cs=e=>(ss+=e,.645+.255*(1-(1-T(ss/2.1))**1.7)),X=0,Z=0,Q=0,ls=0,us=0,ds=!0,ec=0,tc=0,nc=0,rc=new h,ic=new h,ac=new n,oc=new s(new c(0,0,1),2),sc=new c,$=new c;matchMedia(`(hover:hover)`).matches&&addEventListener(`pointermove`,e=>{rc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),ec=1},{passive:!0}),new IntersectionObserver(([e])=>{ds=e.isIntersecting,Z=0}).observe(cr);function cc(e){if(requestAnimationFrame(cc),!ds||document.hidden||Z&&e-Z<9.6)return;let t=Z?(e-Z)/1e3:1/60,n=Math.min(.05,t);Z=e,x||(Q+=n);let r=b===null?T((scrollY-ns)/rs):+b;X=O&&b===null?x?.9:cs(n):x||b!==null?r:X+(r-X)*(1-Math.exp(-n*6)),Math.abs(r-X)<1e-5&&(X=r);let i=X,a=eo(i),o=ci.uniforms,s=E(.72,.84,a);us+=((O?.34*E(.79,.86,a):.34)-us)*(1-Math.exp(-n*2.4)),li.visible=us>.002,o.uTime.value=Q,o.uP.value=a;let c=Math.exp(-(((i-.85)/.046)**2));if(tr&&i>.85&&(c=Math.max(c,.66+(x?0:.07*Math.sin(e/1150)))),o.uIntensity.value=us*(1+(A?is>1?4.6:2.7:1)*s+2.2*c),x||(ls+=n*(1+D(a,.12,.24,.36,.46)*16)),na.uniforms.uTime.value=ls,ia.uniforms.uTime.value=Q,ia.uniforms.uO.value=D(a,.14,.26,.4,.5)*1.4,oa.uniforms.o.value=E(.825,.862,a)*(.55+.8*c),oa.uniforms.t.value=Q,H){let e=U.material.uniforms,t=H.material.uniforms,n=E(.745,.85,a);o.uKind.value=t.uKind.value=e.kind.value=V.o,t.uP.value=a,t.uTime.value=e.t.value=Q,t.uPx.value=ur*P*T(J/1500*.5+.55)*(J>1700?J/1700:1),t.uI.value=(S?.36:.42)*(1+.3*c),H.visible=a>.66,U.visible=V.o>0&&n>.002;let r=B.uniforms.uOq.value,i=W.material.uniforms;if(e.o.value=n*(.8+.3*c)*(1-r),W.visible=V.o>5.5&&n*r>.002,i.o.value=n*r,i.t.value=Q,i.px.value=e.px.value,V.o>0){let e=G.material.uniforms;e.uP.value=a,e.uTime.value=Q,e.uPx.value=t.uPx.value,e.uI.value=r,G.visible=a>.66&&r>.002,t.uI.value*=1-r,r>.998&&(H.visible=!1);let n=1-r*E(.76,.85,a);o.uIntensity.value*=n,oa.uniforms.o.value*=n}else G.visible=!1}ca.strength=.56+.5*c+D(a,.2,.28,.38,.46)*.2-s*(A?.34:.22);let l=no(a),u=(1+(is-1)*(a>.12&&a<.46?0:1))*(A&&is>1?1+.42*E(.62,.78,a):1);ic.lerp(rc,1-Math.exp(-n*4));let d=x?0:1-D(a,.15,.25,.42,.5);I.position.set(l[4]+(l[1]-l[4])*u+ic.x*.45*d,l[5]+(l[2]-l[5])*u+ic.y*.3*d,l[6]+(l[3]-l[6])*u);let f=l[7]+Math.sin(Q*.15)*.02;I.up.set(Math.sin(f),Math.cos(f),0),I.lookAt($.set(l[4],l[5],l[6])),I.updateProjectionMatrix();let[p,m]=ro(i);if(I.projectionMatrix.elements[8]-=2*p,I.projectionMatrix.elements[9]-=2*m,I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.updateMatrixWorld(),aa.lookAt(I.position),G&&a>.7){let e=$.set(0,-60*M,0).project(I).y,t=$.set(0,60*M,0).project(I).y,n=(.5-e*.5)*Y;G.material.uniforms.uOr.value=(t-e)*.5*Y/120*G.userData.q*ur*P,H.material.uniforms.uPx.value=Math.max(H.material.uniforms.uPx.value,G.material.uniforms.uOr.value*(S?2.8:1.85)),a>.85&&Math.abs(n-ts)>8&&(ts=n,cr.style.setProperty(`--word-bottom`,Math.round(n)+`px`))}U&&a>.7&&($.copy(U.position).project(I),V.x=($.x*.5+.5)*J,V.y=(-$.y*.5+.5)*Y,U.material.uniforms.px.value=294*M/Math.max(1,Math.abs($.set(U.position.x+147*M,U.position.y,0).project(I).x*.5*J+.5*J-V.x)*2*ur*P)/(42*M)),ac.setFromCamera(ic,I),ac.ray.intersectPlane(oc,sc)&&o.uMouse.value.copy(sc),o.uMouseAmt.value+=((ec&&!S?1:0)-o.uMouseAmt.value)*(1-Math.exp(-n*3)),es.forEach((e,t)=>{let n=D(a,.52+t*.012,.56+t*.012,.635,.665);if(e.style.opacity=n.toFixed(3),n>.003){let r=S?-4.5:-3.4+t*1.5;$.set(r,(1.5-t)*1.45+.33+Math.sin(r*.2+t*1.3+Q*.45)*.2+.48,-2).project(I),e.style.transform=`translate(${Math.max(S?40:60,($.x*.5+.5)*J).toFixed(1)}px,${((-$.y*.5+.5)*Y+(1-n)*14).toFixed(1)}px) translateY(-60%)`}});{let e=B.uniforms.uOq,t=+la();e.value=x||Math.abs(t-e.value)<.01?t:e.value+(t-e.value)*(1-Math.exp(-n*9))}ca.strength*=1-.93*B.uniforms.uOq.value,U&&(U.material.uniforms.oq.value=B.uniforms.uOq.value),z.render(n),W&&(W.visible||G.visible)&&(N.autoClear=!1,N.setRenderTarget(null),N.render(da,I),N.autoClear=!0),uo(i,e),window.RonnaYulduz&&RonnaYulduz.frame(i,e,n,J/2,Y/2,0),tc++===1&&lr(),tc>60&&b===null&&(nc+=(+(t>.024)-nc)*.03)>.6&&tc%60==0&&P>.55&&(P-=.15,os(),nc=0)}os(),addEventListener(`resize`,os),document.addEventListener(`ronna:body-ready`,as),document.fonts&&document.fonts.ready.then(co),requestAnimationFrame(cc),setTimeout(lr,6e3),or.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),ds=!1}),window.__signal=()=>({shakl:`iplar`,pos:+X.toFixed(3),quality:P,gl:!0}),document.documentElement.dataset.xiz===`4`&&(O?setTimeout(()=>it(()=>import(`./signs-DbLevAhq.js`),__vite__mapDeps([0,1])),1800):it(()=>import(`./signs-DbLevAhq.js`),__vite__mapDeps([0,1])));