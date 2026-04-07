"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[188],{1394:(e,t,a)=>{a.d(t,{B:()=>r});var n=a(71411);function r(){let e,t,a,r,s,i,o,l,u,h;return 2===(0,n._K2)().getNumber("WEBGL_VERSION")?(e="#version 300 es",t="in",a="out",r="in",s="texture",i="outputColor",o="out vec4 outputColor;",l=(0,n._K2)().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",u="",h=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(e="",t="attribute",a="varying",r="varying",s="texture2D",i="gl_FragColor",o="",l=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,u=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,h=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:e,attribute:t,varyingVs:a,varyingFs:r,texture2D:s,output:i,defineOutput:o,defineSpecialNaN:l,defineSpecialInf:u,defineRound:h}}},3092:(e,t,a)=>{a.d(t,{LD:()=>m,LG:()=>g,OM:()=>p,Sb:()=>x,Yb:()=>f,cL:()=>y,xu:()=>c});var n=a(71411),r=a(63222),s=a(15029),i=a(91138),o=a(33506),l=a(39278),u=a(52039),h=a(23710);class d extends s.Wd{constructor(e){super(e||{}),this.supportsMasking=!0}mergeFunction(e){throw new i.EH}computeElementwiseOpOutputShape(e,t){if(null==e||null==t)return null;if(e.length<t.length)return this.computeElementwiseOpOutputShape(t,e);if(0===t.length)return e;let a=e.slice(0,e.length-t.length);for(let n=0;n<t.length;++n){let r=e[e.length-t.length+n],s=t[n];if(null==r||null==s||r<0||s<0)a.push(null);else if(1===r)a.push(s);else if(1===s)a.push(r);else{if(r!==s)throw new i.Qp("Operands could not be broadcast together with shapes "+JSON.stringify(e)+" "+JSON.stringify(t));a.push(r)}}return a}build(e){if(Array.isArray(e)&&!Array.isArray(e[0])&&(e=[(0,h.U$)(e)]),e.length<2)throw new i.Qp(`A merge layer should be called on an Array of at least 2 inputs. Got ${e.length} input(s).`);let t=[];for(let a of e)null!=a&&null!==a[0]&&t.push(a[0]);if((t=l.Am(t)).length>1)throw new i.Qp(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(e)}.`);let a=null==e[0]?null:e[0].slice(1);for(let t=1;t<e.length;++t){let n=null==e[t]?null:e[t].slice(1);a=this.computeElementwiseOpOutputShape(a,n)}let n=e.map(e=>e.length);-1===e.indexOf(null)&&1===l.Am(n).length?this.reshapeRequired=!1:this.reshapeRequired=!0}call(e,t){return(0,n.DZQ)(()=>{if(!this.reshapeRequired)return this.mergeFunction(e);{let t=[],a=e.map(e=>e.rank);if(-1===a.indexOf(null)){let n=u.T9(a);for(let a of e){let e=a.rank;for(let t=0;t<n-e;++t)a=r.UG(a,1);t.push(a)}return this.mergeFunction(t)}{let a=!1;for(let r of e){let e=r.rank;if(null==e){let e=r.shape,s=e[0],i=e.slice(1).concat([s]),o=n.tQQ(r,[s].concat(u.no(e.slice(1))));o=n.mgz(o,[1,0]),o=n.tQQ(o,i),t.push(o),a=!0}else if(e>1){let s=u.y1(1,e).concat([0]);t.push(n.mgz(r,s)),a=!0}else t.push(r)}let r=this.mergeFunction(t),s=r.rank;if(a){if(null==s){let e=r.shape,t=e.length,a=e[t-1],s=[a].concat(e.slice(0,e.length-1));r=n.tQQ(n.mgz(n.tQQ(r,[-1,a]),[1,0]),s)}else if(s>1){let e=[s-1].concat(u.y1(0,s-1));r=n.mgz(r,e)}}return r}}})}computeOutputShape(e){let t;t=null==e[0]?null:e[0].slice(1);for(let a=1;a<e.length;++a){let n=null==e[a]?null:e[a].slice(1);t=this.computeElementwiseOpOutputShape(t,n)}let a=[];for(let t of e)null!=t&&null!==t[0]&&a.push(t[0]);return 1===(a=l.Am(a)).length?a.concat(t):[null].concat(t)}computeMask(e,t){return n.DZQ(()=>{if(null==t)return null;if(!Array.isArray(t))throw new i.Qp("`mask` should be an Array");if(!Array.isArray(e))throw new i.Qp("`inputs` should be an Array");if(t.length!==e.length)throw new i.Qp(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${e.length} vs ${t.length})`);if(t.every(e=>null==e))return null;let a=(t=t.map(e=>null==e?e:n.UG6(e,0)))[0];for(let e=1;e<t.length-1;++e)a=n.n76(a,t[e]);return a})}}class p extends d{constructor(e){super(e)}mergeFunction(e){return(0,n.DZQ)(()=>{let t=e[0].clone();for(let a=1;a<e.length;++a)t=n.WQq(t,e[a]);return t})}}p.className="Add",n.JFn.registerClass(p);class c extends d{constructor(e){super(e)}mergeFunction(e){return(0,n.DZQ)(()=>{let t=e[0].clone();for(let a=1;a<e.length;++a)t=n.lKK(t,e[a]);return t})}}c.className="Multiply",n.JFn.registerClass(c);class f extends d{constructor(e){super(e)}mergeFunction(e){return(0,n.DZQ)(()=>{let t=e[0].clone();for(let a=1;a<e.length;++a)t=n.WQq(t,e[a]);return n.lKK(1/e.length,t)})}}f.className="Average",n.JFn.registerClass(f);class m extends d{constructor(e){super(e)}mergeFunction(e){return(0,n.DZQ)(()=>{let t=e[0];for(let a=1;a<e.length;++a)t=n.PhQ(t,e[a]);return t})}}m.className="Maximum",n.JFn.registerClass(m);class g extends d{constructor(e){super(e)}mergeFunction(e){return(0,n.DZQ)(()=>{let t=e[0];for(let a=1;a<e.length;++a)t=n.BpO(t,e[a]);return t})}}g.className="Minimum",n.JFn.registerClass(g);class x extends d{constructor(e){super(e),this.DEFAULT_AXIS=-1,null==e&&(e={}),this.axis=null==e.axis?this.DEFAULT_AXIS:e.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){if(!(Array.isArray(e)&&Array.isArray(e[0]))||1===e.length)throw new i.Qp("A `Concatenate` layer should be called on a list of at least 2 inputs");let t=!0;for(let a of e)if(null!=a){t=!1;break}if(t)return;let a=[];for(let t=0;t<e.length;++t){let r=e[t].slice();r.splice(this.axis,1);let s=!1;for(let e of a)if(n.ZSL.arraysEqual(e,r)){s=!0;break}s||a.push(r)}if(a.length>1)throw new i.Qp("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(e))}mergeFunction(e){return(0,n.DZQ)(()=>r.u1(e,this.axis))}computeOutputShape(e){if(!(Array.isArray(e)&&Array.isArray(e[0])))throw new i.Qp("A `Concatenate` layer should be called on a list of inputs.");let t=e[0].slice(),a=this.axis<0?t.length+this.axis:this.axis;for(let n of e.slice(1)){if(null==t[a]||null==n[a]){t[a]=null;break}t[a]+=n[a]}return t}computeMask(e,t){if(null==t)return null;if(!Array.isArray(t))throw new i.Qp("`mask` should be an array for Concatenate");if(!Array.isArray(e))throw new i.Qp("`inputs` should be an array for Concatenate");if(t.length!==e.length)throw new i.Qp(`Mismatch in the length of mask (${t.length}) and the legnth of inputs (${e.length})`);return n.DZQ(()=>{let a=!0;if(t.forEach(e=>{if(null!=e){a=!1;return}}),a)return null;let r=[];for(let a=0;a<e.length;++a)null==t[a]?r.push(n.wgE(n.P61(e[a]),"bool")):t[a].rank<e[a].rank?r.push(n.UG6(t[a],-1)):r.push(t[a]);let s=n.xWs(r,this.axis);return n.Q7R(s,-1,!1)})}getConfig(){let e={axis:this.axis};return Object.assign(e,super.getConfig()),e}}function b(e,t){for(;e<0;)e+=t;return e}x.className="Concatenate",n.JFn.registerClass(x);class y extends d{constructor(e){super(e),this.axes=e.axes,this.normalize=null!=e.normalize&&e.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){n.ZSL.assert(Array.isArray(e)&&2===e.length&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let t=e[0],a=e[1];if(t.length>3||a.length>3)throw new i.EH("Dot layer does not support tensors of 4D or higher rank yet.");let r=this.interpretAxes(t,a);if(t[r[0]]!==a[r[1]])throw new i.Qp(`Dimension incompatibility: ${t[r[0]]} !== ${a[r[1]]}`)}mergeFunction(e){let t;if(2!==e.length)throw new i.Qp(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${e.length} input(s).`);let a=e[0],r=e[1];t=Array.isArray(this.axes)?this.axes.map((t,a)=>b(t,e[a].shape.length)):[b(this.axes,a.shape.length),b(this.axes,r.shape.length)],this.normalize&&(a=(0,o.Yq)(a,t[0]),r=(0,o.Yq)(r,t[1]));var s=a,l=r,u=t;if(s.shape.length>3||l.shape.length>3)throw new i.EH("batchDot is not implemented for tensors of 4D or higher rank yet");if(n.ZSL.assert(s.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${s.shape.length}`),n.ZSL.assert(s.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${l.shape.length}`),"number"==typeof u&&(u=[u,u]),"complex64"===s.dtype||"complex64"===l.dtype)throw new i.EH("batchDot is not implemented for complex64-type Tensors yet.");let h=s.shape.length,d=l.shape.length;null==u&&(u=[h-1,d-2]);let p=u;return n.DZQ(()=>{let e,t;if(h>d){e=h-d;let t=[];for(let a=0;a<e;++a)t.push(1);l=n.tQQ(l,l.shape.concat(t))}else if(d>h){e=d-h;let t=[];for(let a=0;a<e;++a)t.push(1);s=n.tQQ(s,s.shape.concat(t))}else e=0;if(2===s.shape.length&&2===l.shape.length)t=p[0]===p[1]?n.czq(n.lKK(s,l),p[0]):n.czq(n.lKK(n.mgz(s,[1,0]),l),p[1]);else{let e=p[0]!==s.shape.length-1,a=p[1]===l.shape.length-1;t=n.NoW(s,l,e,a)}if(e>0){let a;a=h>d?h+d-3:h-1;let r=[];for(let t=a;t<a+e;++t)r.push(t);t=n.r2V(t,r)}return 1===t.shape.length&&(t=n.UG6(t,1)),t})}interpretAxes(e,t){return Array.isArray(this.axes)?this.axes:[b(this.axes,e.length),b(this.axes,t.length)]}computeOutputShape(e){n.ZSL.assert(Array.isArray(e)&&2===e.length&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let t=e[0].slice(),a=e[1].slice();if(t.length>3||a.length>3)throw new i.EH("Dot layer does not support tensors of 4D or higher rank yet.");let r=this.interpretAxes(t,a);t.splice(r[0],1),a.splice(r[1],1),a.splice(0,1);let s=t.concat(a);return 1===s.length&&s.push(1),s}computeMask(e,t){return null}getConfig(){let e={axes:this.axes,normalize:this.normalize};return Object.assign(e,super.getConfig()),e}}y.className="Dot",n.JFn.registerClass(y)},8009:(e,t,a)=>{a.d(t,{Hq:()=>l,Nb:()=>o,X0:()=>s,X8:()=>i,_Q:()=>r,rf:()=>u});var n=a(26811);let r="return x;",s=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,i=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,o=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,l="return 1.0 / (1.0 + exp(-1.0 * x));";class u{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=(0,n.ik)(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}}},8016:(e,t,a)=>{a.d(t,{C:()=>o});var n=a(1394),r=a(26811),s=a(42653);let i={R:0,G:1,B:2,A:3};class o{constructor(e,t=!1,a="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];const o=(0,n.B)();this.outputShape=e,this.enableShapeUniforms=(0,r.ik)(this.outputShape.length);let l="result";t&&(l="floor(result * 255. + 0.5)");let u="";for(let e=0;e<a.length;e++){const t=a[e];u+=`
          if(offset == ${e}) {
            result = values[${i[t]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?s.Od():s.fM(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${a.length});

        flatIndex = idiv(flatIndex, ${a.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${o.texture2D}(A, uv);
          ${u}
        }
        ${o.output} = vec4(${l}, 0., 0., 0.);
      }
    `}}},9081:(e,t,a)=>{a.d(t,{Y:()=>n});function n(e){let t=0;for(let a of e)0===a.shape.length?t+=1:t+=a.shape.reduce((e,t)=>e*t);return t}},9456:(e,t,a)=>{a.d(t,{i:()=>s});var n=a(71411),r=a(39278);function s(e,t={},a=!1){return(0,r.Xv)(e,n.JFn.SerializationMap.getMap().classNameMap,t,"layer",a)}},10194:(e,t,a)=>{var n=a(71411),r=a(69123);let s=(0,n._K2)();s.registerFlag("HAS_WEBGL",()=>s.getNumber("WEBGL_VERSION")>0),s.registerFlag("WEBGL_VERSION",()=>(0,r.isWebGLVersionEnabled)(2)?2:+!!(0,r.isWebGLVersionEnabled)(1)),s.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1),s.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>2===s.get("WEBGL_VERSION")),s.registerFlag("WEBGL_CPU_FORWARD",()=>!0),s.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1),s.registerFlag("WEBGL_PACK",()=>s.getBool("HAS_WEBGL")),s.registerFlag("WEBGL_PACK_NORMALIZATION",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_CLIP",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_REDUCE",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_LAZILY_UNPACK",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_CONV_IM2COL",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>s.getBool("WEBGL_PACK")),s.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>(0,r.getWebGLMaxTextureSize)(s.getNumber("WEBGL_VERSION"))),s.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>(0,r.getMaxTexturesInShader)(s.getNumber("WEBGL_VERSION"))),s.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let e=s.getNumber("WEBGL_VERSION");return 0===e?0:(0,r.getWebGLDisjointQueryTimerVersion)(e)}),s.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>s.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!n.eMq.isMobile()),s.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>(0,r.isCapableOfRenderingToFloatTexture)(s.getNumber("WEBGL_VERSION"))),s.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>!s.getBool("WEBGL_FORCE_F16_TEXTURES")&&s.getBool("WEBGL_RENDER_FLOAT32_CAPABLE")),s.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>(0,r.isDownloadFloatTextureEnabled)(s.getNumber("WEBGL_VERSION"))),s.registerFlag("WEBGL_FENCE_API_ENABLED",()=>(0,r.isWebGLFenceEnabled)(s.getNumber("WEBGL_VERSION"))),s.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>4*!!s.getBool("WEBGL_RENDER_FLOAT32_ENABLED")),s.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,e=>{if("number"!=typeof e)throw Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${e}.`);if(e<0&&-1!==e)throw Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${e}.`)}),s.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>n.eMq.isMobile()?1:-1,e=>{if("number"!=typeof e)throw Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${e}.`);if(e<0&&-1!==e)throw Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${e}.`)}),s.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128),s.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1),s.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5),s.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128),s.registerFlag("WEBGL_EXP_CONV",()=>!1),s.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>s.getBool("IS_TEST")),s.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0),s.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1),s.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1),s.registerFlag("ENGINE_COMPILE_ONLY",()=>!1)},13820:(e,t,a)=>{a.d(t,{V2:()=>f,ai:()=>m});var n=a(71411),r=a(63222),s=a(88040),i=a(15029),o=a(91138),l=a(67159),u=a(39278),h=a(23710),d=a(10070),p=a(9456);class c extends i.Wd{constructor(e){super(e),this.layer=e.layer}build(e){this.built=!0}get trainable(){return null!=this.layer&&this.layer.trainable}set trainable(e){null!=this.layer&&(this.layer.trainable=e)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(e){this.layer.setWeights(e)}getConfig(){let e={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}};return Object.assign(e,super.getConfig()),e}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),null!=this.layer&&this.layer.setFastWeightInitDuringBuild(e)}static fromConfig(e,t,a={}){let n=t.layer,r=(0,p.i)(n,a);delete t.layer;let s={layer:r};return Object.assign(s,t),new e(s)}}class f extends c{constructor(e){super(e),this.supportsMasking=!0}build(e){if((e=(0,h.U$)(e)).length<3)throw new o.Qp(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(e)}`);this.inputSpec=[{shape:e}];let t=[e[0]].concat(e.slice(2));this.layer.built||(this.layer.build(t),this.layer.built=!0),super.build(e)}computeOutputShape(e){let t=[(e=(0,h.U$)(e))[0]].concat(e.slice(2)),a=this.layer.computeOutputShape(t),n=e[1];return[a[0],n].concat(a.slice(1))}call(e,t){return(0,n.DZQ)(()=>{e=(0,h.un)(e);let a=(e,a)=>[(0,h.un)(this.layer.call(e,t)),[]];return(0,d.L7)(a,e,[],!1,null,null,!1,!0)[1]})}}f.className="TimeDistributed",n.JFn.registerClass(f);class m extends c{constructor(e){super(e);const t=e.layer.getConfig(),a={};a.className=e.layer.getClassName(),a.config=t,this.forwardLayer=(0,p.i)(a),t.goBackwards=!0!==t.goBackwards;const n={};if(n.className=e.layer.getClassName(),n.config=t,this.backwardLayer=(0,p.i)(n),this.forwardLayer.name="forward_"+this.forwardLayer.name,this.backwardLayer.name="backward_"+this.backwardLayer.name,this.mergeMode=void 0===e.mergeMode?"concat":e.mergeMode,!function(e){u.E6(l.r$,"BidirectionalMergeMode",e)}(this.mergeMode),e.weights)throw new o.EH("weights support is not implemented for Bidirectional layer yet.");this._stateful=e.layer.stateful,this.returnSequences=e.layer.returnSequences,this.returnState=e.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=e.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(e){this._trainable=e,null!=this.forwardLayer&&(this.forwardLayer.trainable=e),null!=this.backwardLayer&&(this.backwardLayer.trainable=e)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(e){let t=Math.floor(e.length/2);this.forwardLayer.setWeights(e.slice(0,t)),this.backwardLayer.setWeights(e.slice(t))}computeOutputShape(e){let t,a,n,r=this.forwardLayer.computeOutputShape(e);return(Array.isArray(r)&&Array.isArray(r[0])||(r=[r]),this.returnState&&(n=r.slice(1)),t=r[0],"concat"===this.mergeMode?(t[t.length-1]*=2,a=[t]):a=null==this.mergeMode?[t,t.slice()]:[t],this.returnState)?null==this.mergeMode?a.concat(n).concat(n.slice()):[t].concat(n).concat(n.slice()):u.wL(a)}apply(e,t){let a=null==t?null:t.initialState,n=null==t?null:t.constants;null==t&&(t={});let r=(0,d.tL)(e,a,n,this.numConstants);if(e=r.inputs,a=r.initialState,n=r.constants,Array.isArray(e)&&(a=e.slice(1),e=e[0]),(null==a||0===a.length)&&null==n)return super.apply(e,t);let s=[],l=[];if(null!=a){let e=a.length;if(e%2>0)throw new o.Qp("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");t.initialState=a,s.push(...a);let n=a.map(e=>new i.eO({shape:e.shape}));this.forwardLayer.stateSpec=n.slice(0,e/2),this.backwardLayer.stateSpec=n.slice(e/2),l.push(...n)}if(null!=n)throw new o.EH("Support for constants in Bidirectional layers is not implemented yet.");let u=s[0]instanceof i.Ar;for(let e of s)if(e instanceof i.Ar!==u)throw new o.Qp("The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors");if(!u)return super.apply(e,t);{let a=[e].concat(s),n=this.inputSpec.concat(l),r=this.inputSpec;this.inputSpec=n;let i=super.apply(a,t);return this.inputSpec=r,i}}call(e,t){return(0,n.DZQ)(()=>{let a,s,i,o,l=t.initialState;if(null==l)a=this.forwardLayer.call(e,t),s=this.backwardLayer.call(e,t);else{let n=l.slice(0,l.length/2),r=l.slice(l.length/2);a=this.forwardLayer.call(e,Object.assign(t,{initialState:n})),s=this.backwardLayer.call(e,Object.assign(t,{initialState:r}))}return(this.returnState&&(Array.isArray(a)&&(i=a.slice(1).concat(s.slice(1))),a=a[0],s=s[0]),this.returnSequences&&(s=n.BEg(s,1)),"concat"===this.mergeMode?o=r.u1([a,s]):"sum"===this.mergeMode?o=n.WQq(a,s):"ave"===this.mergeMode?o=n.lKK(.5,n.WQq(a,s)):"mul"===this.mergeMode?o=n.lKK(a,s):null==this.mergeMode&&(o=[a,s]),this.returnState)?null==this.mergeMode?o.concat(i):[o].concat(i):o})}resetStates(e){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(e){(0,s.IU)(this.forwardLayer.name,()=>{this.forwardLayer.build(e)}),(0,s.IU)(this.backwardLayer.name,()=>{this.backwardLayer.build(e)}),this.built=!0}computeMask(e,t){let a;if(Array.isArray(t)&&(t=t[0]),a=this.returnSequences?null==this.mergeMode?[t,t]:t:null==this.mergeMode?[null,null]:null,!this.returnState)return a;{let e=this.forwardLayer.states.map(e=>null);return Array.isArray(a)?a.concat(e).concat(e):[a].concat(e).concat(e)}}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),null!=this.forwardLayer&&this.forwardLayer.setFastWeightInitDuringBuild(e),null!=this.backwardLayer&&this.backwardLayer.setFastWeightInitDuringBuild(e)}getConfig(){let e={mergeMode:this.mergeMode};return Object.assign(e,super.getConfig()),e}static fromConfig(e,t){let a=(0,p.i)(t.layer);if(delete t.layer,null!=t.numConstants)throw new o.EH("Deserialization of a Bidirectional layer with numConstants present is not supported yet.");return t.layer=a,new e(t)}}m.className="Bidirectional",n.JFn.registerClass(m)},14537:(e,t,a)=>{a.d(t,{Ol:()=>l});var n=a(71411),r=a(53133),s=a(15029),i=a(91138),o=a(23710);class l extends s.Wd{constructor(e){if(null==e&&(e={}),super(e),this.dataFormat=null==e.dataFormat?(0,r.VI)():e.dataFormat,null==e.padding)this.padding=[[1,1],[1,1]];else if("number"==typeof e.padding)this.padding=[[e.padding,e.padding],[e.padding,e.padding]];else{let t,a;if(e.padding=e.padding,2!==e.padding.length)throw new i.Qp(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${e.padding.length} array.`);if("number"==typeof e.padding[0])t=[e.padding[0],e.padding[0]],a=[e.padding[1],e.padding[1]];else{if(e.padding=e.padding,2!==e.padding[0].length)throw new i.Qp(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${e.padding[0].length} array.`);if(t=e.padding[0],2!==e.padding[1].length)throw new i.Qp(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${e.padding[1].length} array.`);a=e.padding[1]}this.padding=[t,a]}this.inputSpec=[new s.eO({ndim:4})]}computeOutputShape(e){let t,a;return(e=(0,o.U$)(e),"channelsFirst"===this.dataFormat)?(t=null!=e[2]&&e[2]>=0?e[2]+this.padding[0][0]+this.padding[0][1]:null,a=null!=e[3]&&e[3]>=0?e[3]+this.padding[1][0]+this.padding[1][1]:null,[e[0],e[1],t,a]):(t=null!=e[1]&&e[1]>=0?e[1]+this.padding[0][0]+this.padding[0][1]:null,a=null!=e[2]&&e[2]>=0?e[2]+this.padding[1][0]+this.padding[1][1]:null,[e[0],t,a,e[3]])}call(e,t){return(0,n.DZQ)(()=>{var t,a,s;return t=(0,o.un)(e),a=this.padding,s=this.dataFormat,(0,n.DZQ)(()=>{let e;if(4!==t.rank)throw new i.Qp(`temporalPadding expects input tensor to be 4-D, but received a ${t.rank}-D tensor.`);if(null==a&&(a=[[1,1],[1,1]]),2!==a.length||2!==a[0].length||2!==a[1].length)throw new i.Qp("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if(null==s&&(s=(0,r.VI)()),"channelsLast"!==s&&"channelsFirst"!==s)throw new i.Qp(`Unknown data format: ${s}. Supported data formats are 'channelsLast' and 'channelsFirst.`);return e="channelsFirst"===s?[[0,0],[0,0],a[0],a[1]]:[[0,0],a[0],a[1],[0,0]],n.eVF(t,e)})})}getConfig(){let e={padding:this.padding,dataFormat:this.dataFormat};return Object.assign(e,super.getConfig()),e}}l.className="ZeroPadding2D",n.JFn.registerClass(l)},15029:(e,t,a)=>{a.d(t,{Ar:()=>c,Wd:()=>x,X6:()=>function e(t,a,n){if((null==a||null!=n&&n>0)&&(a=t.sourceLayer,n=t.nodeIndex),0===a.inboundNodes.length)return[t];{let t=a.inboundNodes[n];if(0===t.inboundLayers.length)return t.inputTensors;{let a=[];for(let n=0;n<t.inboundLayers.length;n++)for(let r of e(t.inputTensors[n],t.inboundLayers[n],t.nodeIndices[n]))-1===a.indexOf(r)&&a.push(r);return a}}},bP:()=>m,eO:()=>p});var n=a(71411),r=a(30185),s=a(88040),i=a(91138),o=a(60699),l=a(39278),u=a(23710),h=a(9081),d=a(19174);class p{constructor(e){this.dtype=e.dtype,this.shape=e.shape,null!=e.shape?this.ndim=e.shape.length:this.ndim=e.ndim,this.maxNDim=e.maxNDim,this.minNDim=e.minNDim,this.axes=e.axes||{}}}class c{constructor(e,t,a,n,i,o,l){this.dtype=e,this.shape=t,this.sourceLayer=a,this.inputs=n,this.callArgs=i,this.outputTensorIndex=l,this.id=(0,r.j)(),null!=o&&(this.originalName=(0,s.BC)(o),this.name=(0,s.Uc)(this.originalName)),this.rank=t.length}}let f=0;class m{constructor(e,t){for(const a of(this.callArgs=t,this.id=f++,this.outboundLayer=e.outboundLayer,this.inboundLayers=e.inboundLayers,this.nodeIndices=e.nodeIndices,this.tensorIndices=e.tensorIndices,this.inputTensors=e.inputTensors,this.outputTensors=e.outputTensors,this.inputMasks=e.inputMasks,this.outputMasks=e.outputMasks,this.inputShapes=e.inputShapes,this.outputShapes=e.outputShapes,e.inboundLayers))null!=a&&a.outboundNodes.push(this);e.outboundLayer.inboundNodes.push(this)}getConfig(){let e=[];for(let t of this.inboundLayers)null!=t?e.push(t.name):e.push(null);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:e,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}}let g=0;class x extends n.JFn.Serializable{constructor(e={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=g++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let t=e.name;if(!t){const e=this.getClassName();t=l.uc(e)+"_"+(0,r.v)(e)}if(this.name=t,this.trainable_=null==e.trainable||e.trainable,null!=e.inputShape||null!=e.batchInputShape){let t;if(null!=e.batchInputShape)t=e.batchInputShape;else if(null!=e.inputShape){let a=null;null!=e.batchSize&&(a=e.batchSize),t=[a].concat(e.inputShape)}this.batchInputShape=t;let a=e.dtype;null==a&&(a=e.inputDType),null==a&&(a="float32"),this.dtype=a}null!=e.weights?this.initialWeights=e.weights:this.initialWeights=null,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(e,t){return e.name+"_ib-"+t.toString()}getNodeAtIndex(e,t){if(0===this.inboundNodes.length)throw new i.bu(`The layer has never been called and thus has no defined ${t}.`);if(this.inboundNodes.length<=e)throw new i.Qp(`Asked to get ${t} at node ${e}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[e]}getInputAt(e){return l.wL(this.getNodeAtIndex(e,"input").inputTensors)}getOutputAt(e){return l.wL(this.getNodeAtIndex(e,"output").outputTensors)}get input(){if(this.inboundNodes.length>1)throw new i.l7(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(0===this.inboundNodes.length)throw new i.l7(`Layer ${this.name} is not connected, no input to return.`);return l.wL(this.getNodeAtIndex(0,"input").inputTensors)}get output(){if(0===this.inboundNodes.length)throw new i.l7(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new i.l7(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return l.wL(this.getNodeAtIndex(0,"output").outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(e=>e())}get updates(){return this._updates}get built(){return this._built}set built(e){this._built=e}get trainable(){return this.trainable_}set trainable(e){this._trainableWeights.forEach(t=>t.trainable=e),this.trainable_=e}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(e=>e.trainable):[]}set trainableWeights(e){this._trainableWeights=e}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(e=>!e.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(e){this._nonTrainableWeights=e}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw Error("Cannot call the resetStates() method of a non-stateful Layer object.")}assertInputCompatibility(e){let t=l.st(e);if(null==this.inputSpec||0===this.inputSpec.length)return;let a=l.st(this.inputSpec);if(t.length!==a.length)throw new i.Qp(`Layer ${this.name} expects ${a.length} inputs, but it received ${t.length} input tensors. Input received: ${e}`);for(let e=0;e<t.length;e++){let n=t[e],r=a[e];if(null==r)continue;let s=n.rank;if(null!=r.ndim&&s!==r.ndim)throw new i.Qp(`Input ${e} is incompatible with layer ${this.name}: expected ndim=${r.ndim}, found ndim=${s}`);if(null!=r.maxNDim&&s>r.maxNDim)throw new i.Qp(`Input ${e} is incompatible with layer ${this.name}: expected max_ndim=${r.maxNDim}, found ndim=${s}`);if(null!=r.minNDim&&s<r.minNDim)throw new i.Qp(`Input ${e} is incompatible with layer ${this.name}: expected min_ndim=${r.minNDim}, found ndim=${s}.`);if(null!=r.dtype&&n.dtype!==r.dtype)throw new i.Qp(`Input ${e} is incompatible with layer ${this.name} : expected dtype=${r.dtype}, found dtype=${n.dtype}.`);if(r.axes){let t=n.shape;for(let a in r.axes){let n=Number(a),s=r.axes[a],o=n>=0?t[n]:t[t.length+n];if(null!=s&&-1===[s,null].indexOf(o))throw new i.Qp(`Input ${e} is incompatible with layer ${this.name}: expected axis ${n} of input shape to have value ${s} but got shape ${t}.`)}}if(null!=r.shape)for(let t=0;t<r.shape.length;++t){let a=r.shape[t],s=n.shape[t];if(null!=a&&null!=s&&a!==s)throw new i.Qp(`Input ${e} is incompatible with layer ${this.name}: expected shape=${r.shape}, found shape=${n.shape}.`)}}}call(e,t){return e}invokeCallHook(e,t){null!=this._callHook&&this._callHook(e,t)}setCallHook(e){this._callHook=e}clearCallHook(){this._callHook=null}apply(e,t){t=t||{},this.assertNotDisposed();let a=l.st(e),n=function(e){let t=!0;for(let a of l.st(e))if(!(a instanceof c)){t=!1;break}return t}(e),r=function(e){let t=!0;for(let a of l.st(e))if(a instanceof c){t=!1;break}return t}(e);if(n===r)throw new i.Qp("Arguments to apply() must be all SymbolicTensors or all Tensors");return(0,s.IU)(this.name,()=>{if(!this.built){this.assertInputCompatibility(e);let t=[];for(let a of l.st(e))t.push(a.shape);this.build(l.wL(t)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),null===this._refCount&&r&&(this._refCount=1)}if(this.assertInputCompatibility(e),r){let n=this.call(e,t);this.supportsMasking&&this.setMaskMetadata(e,n);let r=l.st(n),s=[];for(let e of r)-1!==a.indexOf(e)&&(e=e.clone()),s.push(e);if(n=l.wL(s),null!=this.activityRegularizer)throw new i.EH("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return n}{let a,n=function(e){e=l.st(e);let t=[];for(let a of e)t.push(a.shape);return l.wL(t)}(e),r=this.computeOutputShape(n),s="float32";if(this.warnOnIncompatibleInputShape(Array.isArray(e)?n[0]:n),a=null!=r&&r.length>0&&Array.isArray(r[0])?r.map((a,n)=>new c(s,a,this,l.st(e),t,this.name,n)):new c(s,r,this,l.st(e),t,this.name),this.addInboundNode(e,a,null,null,n,r,t),this._refCount++,null!=this.activityRegularizer)throw new i.EH("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return a}})}warnOnIncompatibleInputShape(e){if(null!=this.batchInputShape)if(e.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(e)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let t=!1;this.batchInputShape.forEach((a,n)=>{null!=a&&null!=e[n]&&e[n]!==a&&(t=!0)}),t&&console.warn(`The shape of the input tensor (${JSON.stringify(e)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}get outputShape(){if(null==this.inboundNodes||0===this.inboundNodes.length)throw new i.l7(`The layer ${this.name} has never been called and thus has no defined output shape.`);let e=[];for(let t of this.inboundNodes){let a=JSON.stringify(t.outputShapes);-1===e.indexOf(a)&&e.push(a)}if(1===e.length){let e=this.inboundNodes[0].outputShapes;return Array.isArray(e)&&Array.isArray(e[0])&&1===e.length?e[0]:e}throw new i.l7(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new i.bu(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return h.Y(this.weights)}build(e){this.built=!0}getWeights(e=!1){return(0,d.ex)(e?this.trainableWeights:this.weights)}setWeights(e){(0,n.DZQ)(()=>{let t=this.weights;if(t.length!==e.length)throw new i.Qp(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${e.length}, but the layer was expecting ${t.length} weights. Provided weights: ${e}...`);if(0===t.length)return;let a=[],r=(0,d.ex)(t);for(let s=0;s<r.length;++s){let o=r[s],l=t[s],u=e[s];if(!n.ZSL.arraysEqual(o.shape,u.shape))throw new i.Qp(`Layer weight shape ${o.shape} not compatible with provided weight shape ${u.shape}`);a.push([l,u])}(0,d.UM)(a)})}addWeight(e,t,a,n,r,s,l,u){if(-1!==this._addedWeightNames.indexOf(e))throw new i.Qp(`Duplicate weight name ${e} for layer ${this.name}`);this._addedWeightNames.push(e),null==a&&(a="float32"),this.fastWeightInitDuringBuild&&(n=null!=u?u():(0,o.Fe)("zeros"));let h=n.apply(t,a),p=new d.eR(h,a,e,s,l);return h.dispose(),null!=r&&this.addLoss(()=>r.apply(p.read())),null==s&&(s=!0),s?this._trainableWeights.push(p):this._nonTrainableWeights.push(p),p}setFastWeightInitDuringBuild(e){this.fastWeightInitDuringBuild=e}addLoss(e){null==e||Array.isArray(e)&&0===e.length||(e=l.st(e),void 0!==this._losses&&null!==this._losses&&this.losses.push(...e))}computeOutputShape(e){return e}computeMask(e,t){if(!this.supportsMasking){if(null!=t)if(Array.isArray(t))t.forEach(e=>{if(null!=e)throw TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)});else throw TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`);return null}return t}setMaskMetadata(e,t,a){if(!this.supportsMasking)return;let n=this.computeMask(e,a),r=l.st(t),s=l.st(n);if(r.length!==s.length)throw Error(`${this.name} outputs ${r.length} tensors but ${r.length} masks for those tensors`);for(let e=0;e<r.length;e++)r[e].kerasMask=s[e]}addInboundNode(e,t,a,n,r,s,i=null){let o=l.st(e);t=l.st(t),a=l.st(a),n=l.st(n),r=u.FS(r),s=u.FS(s);let h=[],d=[],p=[];for(let e of o)h.push(e.sourceLayer),d.push(e.nodeIndex),p.push(e.tensorIndex);new m({outboundLayer:this,inboundLayers:h,nodeIndices:d,tensorIndices:p,inputTensors:o,outputTensors:t,inputMasks:a,outputMasks:n,inputShapes:r,outputShapes:s},i);for(let e=0;e<t.length;e++)t[e].sourceLayer=this,t[e].nodeIndex=this.inboundNodes.length-1,t[e].tensorIndex=e}getConfig(){let e={name:this.name,trainable:this.trainable};return null!=this.batchInputShape&&(e.batchInputShape=this.batchInputShape),null!=this.dtype&&(e.dtype=this.dtype),e}disposeWeights(){return this.weights.forEach(e=>e.dispose()),this.weights.length}assertNotDisposed(){if(0===this._refCount)throw Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(null===this._refCount)throw Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let e=0;return 0==--this._refCount&&(e=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:e}}}},19174:(e,t,a)=>{a.d(t,{UM:()=>u,eR:()=>o,ex:()=>l});var n=a(71411),r=a(30185),s=a(88040);a(91138);let i="Variable";class o{constructor(e,t="float32",a=i,o=!0,l=null){this.dtype=null==t?"float32":t,this.shape=e.shape,this.id=(0,r.j)(),a=null==a?i:a,this.originalName=(0,s.BC)(a),this.name=(0,s.Uc)(this.originalName),this.trainable_=o,this.constraint=l,this.val=n.bvq(e,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(e){return this.assertNotDisposed(),function(e,t){if(e.shape.toString()!==t.shape.toString())throw Error("Shape mismatch: "+JSON.stringify(e.shape)+" vs. "+JSON.stringify(t.shape))}(this.val,e),this.val.id!==e.id&&(this.val.assign(e),null!=this.constraint&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(e){this.trainable_=e,this.val.trainable=e}}function l(e){return e.map(e=>e.read())}function u(e){e.forEach(e=>{e[0].write(e[1])})}},20803:(e,t,a)=>{a.d(t,{S:()=>o});var n=a(1394),r=a(26811),s=a(42653),i=a(94867);class o{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=i.BB.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];const t=(0,n.B)();this.outputShape=e,this.enableShapeUniforms=(0,r.ik)(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?s.WA(["r","c","d"],e):s.UG(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}}},21702:(e,t,a)=>{a.d(t,{a:()=>l});var n=a(71411),r=a(15029),s=a(91138),i=a(23710);let o=new Set(["bilinear","nearest"]);class l extends r.Wd{constructor(e){if(super(e),this.height=e.height,this.width=e.width,e.interpolation)if(o.has(e.interpolation))this.interpolation=e.interpolation;else throw new s.Qp(`Invalid interpolation parameter: ${e.interpolation} is not implemented`);else this.interpolation="bilinear";this.cropToAspectRatio=!!e.cropToAspectRatio}computeOutputShape(e){let t=(e=(0,i.U$)(e))[2];return[this.height,this.width,t]}getConfig(){let e={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio};return Object.assign(e,super.getConfig()),e}call(e,t){return(0,n.DZQ)(()=>{let t=[this.height,this.width];if("bilinear"===this.interpolation)return n.Slp.resizeBilinear(e,t,!this.cropToAspectRatio);if("nearest"===this.interpolation)return n.Slp.resizeNearestNeighbor(e,t,!this.cropToAspectRatio);throw Error(`Interpolation is ${this.interpolation} but only ${[...o]} are supported`)})}}l.className="Resizing",n.JFn.registerClass(l)},23710:(e,t,a)=>{a.d(t,{FS:()=>s,TT:()=>r,U$:()=>o,un:()=>i});var n=a(91138);function r(e){return Array.isArray(e)&&Array.isArray(e[0])}function s(e){return 0===e.length?[]:Array.isArray(e[0])?e:[e]}function i(e){let t;if(Array.isArray(e)){if(1!==e.length)throw new n.Qp(`Expected Tensor length to be 1; got ${e.length}`);t=e[0]}else t=e;return t}function o(e){if(!(Array.isArray(e)&&Array.isArray(e[0])))return e;if(1===e.length)return e[0];throw new n.Qp(`Expected exactly 1 Shape; got ${e.length}`)}},24558:(e,t,a)=>{a.d(t,{$t:()=>I,Gk:()=>g,JJ:()=>N,Mg:()=>w,OA:()=>E,TG:()=>x,XC:()=>$,_M:()=>k,kd:()=>v,nO:()=>y});var n=a(71411),r=a(53133),s=a(63222),i=a(88040),o=a(15029),l=a(91138),u=a(47439),h=a(39278),d=a(23710),p=a(97179);function c(e,t,a,s,o,l){return(0,n.DZQ)(()=>{let u;(0,i.uM)(o),(0,i.Kx)(l),(0,i.tB)(s),null==a&&(a=[1,1]),null==s&&(s="valid"),null==o&&(o=(0,r.VI)()),null==l&&(l="max"),e=(0,p.RK)(e,o);let h="same"===s?"same":"valid";return u="max"===l?n.jgi(e,t,a,h):n.$jT(e,t,a,h),"channelsFirst"===o&&(u=n.mgz(u,[0,3,1,2])),u})}function f(e,t,a,s,o,l){return(0,n.DZQ)(()=>{let u;(0,i.uM)(o),(0,i.Kx)(l),(0,i.tB)(s),null==a&&(a=[1,1,1]),null==s&&(s="valid"),null==o&&(o=(0,r.VI)()),null==l&&(l="max"),e=(0,p.al)(e,o);let h="same"===s?"same":"valid";return u="max"===l?n.NYV(e,t,a,h):n.sub(e,t,a,h),"channelsFirst"===o&&(u=n.mgz(u,[0,4,1,2,3])),u})}class m extends o.Wd{constructor(e){if(null==e.poolSize&&(e.poolSize=2),super(e),"number"==typeof e.poolSize)this.poolSize=[e.poolSize];else if(Array.isArray(e.poolSize)&&1===e.poolSize.length&&"number"==typeof e.poolSize[0])this.poolSize=e.poolSize;else throw new l.Qp(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.poolSize)}`);if((0,h.oo)(this.poolSize,"poolSize"),null==e.strides)this.strides=this.poolSize;else if("number"==typeof e.strides)this.strides=[e.strides];else if(Array.isArray(e.strides)&&1===e.strides.length&&"number"==typeof e.strides[0])this.strides=e.strides;else throw new l.Qp(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.strides)}`);(0,h.oo)(this.strides,"strides"),this.padding=null==e.padding?"valid":e.padding,(0,i.tB)(this.padding),this.inputSpec=[new o.eO({ndim:3})]}computeOutputShape(e){e=(0,d.U$)(e);let t=(0,u.Ol)(e[1],this.poolSize[0],this.padding,this.strides[0]);return[e[0],t,e[2]]}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t),e=s.UG((0,d.un)(e),2);let a=this.poolingFunction((0,d.un)(e),[this.poolSize[0],1],[this.strides[0],1],this.padding,"channelsLast");return n.r2V(a,[2])})}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides};return Object.assign(e,super.getConfig()),e}}class g extends m{constructor(e){super(e)}poolingFunction(e,t,a,n,r){return(0,i.uM)(r),(0,i.tB)(n),c(e,t,a,n,r,"max")}}g.className="MaxPooling1D",n.JFn.registerClass(g);class x extends m{constructor(e){super(e)}poolingFunction(e,t,a,n,r){return(0,i.uM)(r),(0,i.tB)(n),c(e,t,a,n,r,"avg")}}x.className="AveragePooling1D",n.JFn.registerClass(x);class b extends o.Wd{constructor(e){if(null==e.poolSize&&(e.poolSize=[2,2]),super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize],null==e.strides)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(2!==e.strides.length)throw new l.Qp(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides];(0,h.oo)(this.poolSize,"poolSize"),(0,h.oo)(this.strides,"strides"),this.padding=null==e.padding?"valid":e.padding,this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,(0,i.uM)(this.dataFormat),(0,i.tB)(this.padding),this.inputSpec=[new o.eO({ndim:4})]}computeOutputShape(e){e=(0,d.U$)(e);let t="channelsFirst"===this.dataFormat?e[2]:e[1],a="channelsFirst"===this.dataFormat?e[3]:e[2];return(t=(0,u.Ol)(t,this.poolSize[0],this.padding,this.strides[0]),a=(0,u.Ol)(a,this.poolSize[1],this.padding,this.strides[1]),"channelsFirst"===this.dataFormat)?[e[0],e[1],t,a]:[e[0],t,a,e[3]]}call(e,t){return(0,n.DZQ)(()=>(this.invokeCallHook(e,t),this.poolingFunction((0,d.un)(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat};return Object.assign(e,super.getConfig()),e}}class y extends b{constructor(e){super(e)}poolingFunction(e,t,a,n,r){return(0,i.uM)(r),(0,i.tB)(n),c(e,t,a,n,r,"max")}}y.className="MaxPooling2D",n.JFn.registerClass(y);class v extends b{constructor(e){super(e)}poolingFunction(e,t,a,n,r){return(0,i.uM)(r),(0,i.tB)(n),c(e,t,a,n,r,"avg")}}v.className="AveragePooling2D",n.JFn.registerClass(v);class C extends o.Wd{constructor(e){if(null==e.poolSize&&(e.poolSize=[2,2,2]),super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize,e.poolSize],null==e.strides)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(3!==e.strides.length)throw new l.Qp(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides,e.strides];(0,h.oo)(this.poolSize,"poolSize"),(0,h.oo)(this.strides,"strides"),this.padding=null==e.padding?"valid":e.padding,this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,(0,i.uM)(this.dataFormat),(0,i.tB)(this.padding),this.inputSpec=[new o.eO({ndim:5})]}computeOutputShape(e){e=(0,d.U$)(e);let t="channelsFirst"===this.dataFormat?e[2]:e[1],a="channelsFirst"===this.dataFormat?e[3]:e[2],n="channelsFirst"===this.dataFormat?e[4]:e[3];return(t=(0,u.Ol)(t,this.poolSize[0],this.padding,this.strides[0]),a=(0,u.Ol)(a,this.poolSize[1],this.padding,this.strides[1]),n=(0,u.Ol)(n,this.poolSize[2],this.padding,this.strides[2]),"channelsFirst"===this.dataFormat)?[e[0],e[1],t,a,n]:[e[0],t,a,n,e[4]]}call(e,t){return(0,n.DZQ)(()=>(this.invokeCallHook(e,t),this.poolingFunction((0,d.un)(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat};return Object.assign(e,super.getConfig()),e}}class w extends C{constructor(e){super(e)}poolingFunction(e,t,a,n,r){return(0,i.uM)(r),(0,i.tB)(n),f(e,t,a,n,r,"max")}}w.className="MaxPooling3D",n.JFn.registerClass(w);class I extends C{constructor(e){super(e)}poolingFunction(e,t,a,n,r){return(0,i.uM)(r),(0,i.tB)(n),f(e,t,a,n,r,"avg")}}I.className="AveragePooling3D",n.JFn.registerClass(I);class S extends o.Wd{constructor(e){super(e),this.inputSpec=[new o.eO({ndim:3})]}computeOutputShape(e){return[e[0],e[2]]}call(e,t){throw new l.EH}}class k extends S{constructor(e){super(e||{})}call(e,t){return(0,n.DZQ)(()=>{let t=(0,d.un)(e);return n.i2o(t,1)})}}k.className="GlobalAveragePooling1D",n.JFn.registerClass(k);class N extends S{constructor(e){super(e||{})}call(e,t){return(0,n.DZQ)(()=>{let t=(0,d.un)(e);return n.T9B(t,1)})}}N.className="GlobalMaxPooling1D",n.JFn.registerClass(N);class T extends o.Wd{constructor(e){super(e),this.dataFormat=null==e.dataFormat?"channelsLast":e.dataFormat,(0,i.uM)(this.dataFormat),this.inputSpec=[new o.eO({ndim:4})]}computeOutputShape(e){return"channelsLast"===this.dataFormat?[e[0],e[3]]:[e[0],e[1]]}call(e,t){throw new l.EH}getConfig(){let e={dataFormat:this.dataFormat};return Object.assign(e,super.getConfig()),e}}class $ extends T{call(e,t){return(0,n.DZQ)(()=>{let t=(0,d.un)(e);return"channelsLast"===this.dataFormat?n.i2o(t,[1,2]):n.i2o(t,[2,3])})}}$.className="GlobalAveragePooling2D",n.JFn.registerClass($);class E extends T{call(e,t){return(0,n.DZQ)(()=>{let t=(0,d.un)(e);return"channelsLast"===this.dataFormat?n.T9B(t,[1,2]):n.T9B(t,[2,3])})}}E.className="GlobalMaxPooling2D",n.JFn.registerClass(E)},25810:(e,t,a)=>{a.d(t,{bU:()=>function e(t,a){if(!(t in r)||null!=a){let e=function(e,t){if(1!==e&&2!==e)throw Error("Cannot get WebGL rendering context, WebGL is disabled.");let a=null==t?function(e){if(!(0,n._K2)().getBool("IS_SAFARI")&&"u">typeof OffscreenCanvas&&2===e)return new OffscreenCanvas(300,150);if("u">typeof document)return document.createElement("canvas");throw Error("Cannot create a canvas in this context")}(e):t;return(a.addEventListener("webglcontextlost",t=>{t.preventDefault(),delete r[e]},!1),(0,n._K2)().getBool("SOFTWARE_WEBGL_ENABLED")&&(s.failIfMajorPerformanceCaveat=!1),1===e)?a.getContext("webgl",s)||a.getContext("experimental-webgl",s):a.getContext("webgl2",s)}(t,a);if(null===e)return console.log("Could not get context for WebGL version",t),null;r[t]=e}let i=r[t];return null==i||i.isContextLost()?(delete r[t],e(t)):(i.disable(i.DEPTH_TEST),i.disable(i.STENCIL_TEST),i.disable(i.BLEND),i.disable(i.DITHER),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SAMPLE_COVERAGE),i.enable(i.SCISSOR_TEST),i.enable(i.CULL_FACE),i.cullFace(i.BACK),r[t])},lj:()=>i});var n=a(71411);let r={},s={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function i(e,t){r[e]=t}},25967:(e,t,a)=>{a.d(t,{A:()=>i});var n=a(1394),r=a(26811),s=a(42653);class i{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];const a=(0,n.B)();this.outputShape=e,this.enableShapeUniforms=(0,r.ik)(this.outputShape.length);let i="",o="result";t&&(o="floor(result * 255. + 0.5)");for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){const r=2*t+n;i+=`
          localCoords = coords;
          if(localCoords[2] + ${n} < ${this.enableShapeUniforms?"outShape[2]":`${e[2]}`}) {
          localCoords[2] += ${n};
          if (localCoords[1] + ${t} < ${this.enableShapeUniforms?"outShape[1]":`${e[1]}`}) {
            localCoords[1] += ${t};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${a.texture2D}(A, uv);

            if (offset == 0) {
              result[${r}] = values[0];
            } else if (offset == 1) {
              result[${r}] = values[1];
            } else if (offset == 2) {
              result[${r}] = values[2];
            } else {
              result[${r}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?s.Od():s.fM(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${i}

          ${a.output} = ${o};
        }
    `}}},26170:(e,t,a)=>{a.d(t,{$O:()=>K,AC:()=>v,BC:()=>O,BW:()=>x,CJ:()=>c,Dy:()=>I,E$:()=>d,G3:()=>A,G4:()=>E,Gs:()=>n,J3:()=>P,Kf:()=>o,LF:()=>B,M_:()=>q,Md:()=>l,Og:()=>$,Oy:()=>F,PA:()=>i,PP:()=>h,Q5:()=>X,QM:()=>m,S6:()=>Z,SF:()=>p,Tm:()=>g,UC:()=>G,UF:()=>f,Xe:()=>k,ad:()=>T,cy:()=>U,dv:()=>u,f8:()=>_,fC:()=>L,fW:()=>Q,h:()=>S,h0:()=>s,jm:()=>r,lL:()=>H,mo:()=>y,rI:()=>C,rQ:()=>N,rw:()=>w,sB:()=>M,tc:()=>D,uw:()=>b,vo:()=>z,we:()=>R,xt:()=>j,yZ:()=>V,zN:()=>W});let{addImpl:n,bincountImpl:r,bincountReduceImpl:s,bitwiseAndImpl:i,castImpl:o,ceilImpl:l,concatImpl:u,equalImpl:h,expImpl:d,expm1Impl:p,floorImpl:c,gatherNdImpl:f,gatherV2Impl:m,greaterImpl:g,greaterEqualImpl:x,lessImpl:b,lessEqualImpl:y,linSpaceImpl:v,logImpl:C,maxImpl:w,maximumImpl:I,minimumImpl:S,multiplyImpl:k,negImpl:N,notEqualImpl:T,prodImpl:$,raggedGatherImpl:E,raggedRangeImpl:F,raggedTensorToTensorImpl:A,rangeImpl:R,rsqrtImpl:D,scatterImpl:L,sigmoidImpl:O,simpleAbsImpl:_,sliceImpl:P,sparseFillEmptyRowsImpl:M,sparseReshapeImpl:z,sparseSegmentReductionImpl:W,sqrtImpl:B,staticRegexReplaceImpl:V,stridedSliceImpl:U,stringNGramsImpl:G,stringSplitImpl:Z,stringToHashBucketFastImpl:Q,subImpl:H,tileImpl:K,topKImpl:j,transposeImpl:X,uniqueImpl:q}=a(8483)},26182:(e,t,a)=>{a.d(t,{H:()=>m,j:()=>g});var n=a(71411),r=a(63222),s=a(88040),i=a(15029),o=a(91138),l=a(60699),u=a(47439),h=a(39278),d=a(23710),p=a(10070),c=function(e,t){var a={};for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&0>t.indexOf(n)&&(a[n]=e[n]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols)for(var r=0,n=Object.getOwnPropertySymbols(e);r<n.length;r++)0>t.indexOf(n[r])&&Object.prototype.propertyIsEnumerable.call(e,n[r])&&(a[n[r]]=e[n[r]]);return a};class f extends p.VS{constructor(e){if(e.unroll)throw new o.EH("Unrolling is not possible with convolutional RNNs.");if(Array.isArray(e.cell))throw new o.EH("It is not possible at the moment to stack convolutional cells.");super(e),this.inputSpec=[new i.eO({ndim:5})]}call(e,t){return n.DZQ(()=>{if(null!=this.cell.dropoutMask&&(n.ASo(this.cell.dropoutMask),this.cell.dropoutMask=null),null!=this.cell.recurrentDropoutMask&&(n.ASo(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),t&&t.constants)throw new o.Qp("ConvRNN2D cell does not support constants");let a=null==t?null:t.mask,r=null==t?null:t.training,s=null==t?null:t.initialState;return super.call(e,{mask:a,training:r,initialState:s})})}computeOutputShape(e){let t=this.computeSingleOutputShape(e);return this.returnSequences||(t=[t[0],...t.slice(2)]),this.returnState&&(t=[t,...[,,].fill([e[0],...t.slice(-3)])]),t}getInitialState(e){return n.DZQ(()=>{let{stateSize:t}=this.cell,a=e.shape,r=this.computeSingleOutputShape(a),s=[r[0],...r.slice(2)],i=n.Ul9(s);return Array.isArray(t)?Array(t.length).fill(i):[i]})}resetStates(e,t=!1){n.DZQ(()=>{if(!this.stateful)throw new o.l7("Cannot call resetStates() on an RNN Layer that is not stateful.");let a=this.inputSpec[0].shape,r=this.computeSingleOutputShape(a),s=[r[0],...r.slice(2)];if(null==a[0])throw new o.Qp("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(null==this.getStates())Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>n.Ul9(s)):this.states_=[n.Ul9(s)];else if(null==e)n.ASo(this.states_),null!=this.keptStates&&(n.ASo(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>n.Ul9(s)):this.states_[0]=n.Ul9(s);else{if(Array.isArray(e)||(e=[e]),e.length!==this.states_.length)throw new o.Qp(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${e.length} state value(s). Input received: ${e}`);t?this.keptStates.push(this.states_.slice()):n.ASo(this.states_);for(let t=0;t<this.states_.length;++t){let a=e[t];if(!n.ZSL.arraysEqual(a.shape,s))throw new o.Qp(`State ${t} is incompatible with layer ${this.name}: expected shape=${s}, received shape=${a.shape}`);this.states_[t]=a}}this.states_=this.states_.map(e=>n.aCs(e.clone()))})}computeSingleOutputShape(e){let{dataFormat:t,filters:a,kernelSize:n,padding:r,strides:s,dilationRate:i}=this.cell,o="channelsFirst"===t,l=e[o?3:2],h=e[o?4:3],d=(0,u.Ol)(l,n[0],r,s[0],i[0]),p=(0,u.Ol)(h,n[1],r,s[1],i[1]);return[...e.slice(0,2),...o?[a,d,p]:[d,p,a]]}}f.className="ConvRNN2D";class m extends p.Tu{constructor(e){const{filters:t,kernelSize:a,strides:n,padding:r,dataFormat:i,dilationRate:o}=e;super(Object.assign(Object.assign({},e),{units:t})),this.filters=t,(0,h.oo)(this.filters,"filters"),this.kernelSize=(0,u.J)(a,2,"kernelSize"),this.kernelSize.forEach(e=>(0,h.oo)(e,"kernelSize")),this.strides=(0,u.J)(n||1,2,"strides"),this.strides.forEach(e=>(0,h.oo)(e,"strides")),this.padding=r||"valid",(0,s.tB)(this.padding),this.dataFormat=i||"channelsLast",(0,s.uM)(this.dataFormat),this.dilationRate=(0,u.J)(o||1,2,"dilationRate"),this.dilationRate.forEach(e=>(0,h.oo)(e,"dilationRate"))}build(e){var t;e=(0,d.U$)(e);let a="channelsFirst"===this.dataFormat?1:e.length-1;if(null==e[a])throw new o.Qp(`The channel dimension of the input should be defined. Found ${e[a]}`);let s=e[a],i=this.kernelSize.concat([s,4*this.filters]);this.kernel=this.addWeight("kernel",i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);let u=this.kernelSize.concat([this.filters,4*this.filters]);if(this.recurrentKernel=this.addWeight("recurrent_kernel",u,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let e;if(this.unitForgetBias){let a=this.biasInitializer,s=this.filters;e=new((t=class extends l.H4{apply(e,t){let i=a.apply([s]),o=n.SaS([s]),l=a.apply([2*s]);return r.u1([i,o,l])}}).className="CustomInit",t)}else e=this.biasInitializer;this.bias=this.addWeight("bias",[4*this.filters],null,e,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(e,t){return n.DZQ(()=>{if(3!==e.length)throw new o.Qp(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${e.length}.`);let a=t.training||!1,r=e[0],s=e[1],i=e[2];0<this.dropout&&this.dropout<1&&null==this.dropoutMask&&(this.dropoutMask=(0,p.FW)({ones:()=>n.P61(r),rate:this.dropout,training:a,count:4,dropoutFunc:this.dropoutFunc}));let l=this.dropoutMask,u=(e,t,a)=>t&&t[a]?n.lKK(t[a],e):e,h=u(r,l,0),d=u(r,l,1),c=u(r,l,2),f=u(r,l,3);0<this.recurrentDropout&&this.recurrentDropout<1&&null==this.recurrentDropoutMask&&(this.recurrentDropoutMask=(0,p.FW)({ones:()=>n.P61(s),rate:this.recurrentDropout,training:a,count:4,dropoutFunc:this.dropoutFunc}));let m=this.recurrentDropoutMask,g=u(s,m,0),x=u(s,m,1),b=u(s,m,2),y=u(s,m,3),[v,C,w,I]=n.lDo(this.kernel.read(),4,3),[S,k,N,T]=this.useBias?n.lDo(this.bias.read(),4):[null,null,null,null];h=this.inputConv(h,v,S,this.padding),d=this.inputConv(d,C,k,this.padding),c=this.inputConv(c,w,N,this.padding),f=this.inputConv(f,I,T,this.padding);let[$,E,F,A]=n.lDo(this.recurrentKernel.read(),4,3);g=this.recurrentConv(g,$),x=this.recurrentConv(x,E),b=this.recurrentConv(b,F),y=this.recurrentConv(y,A);let R=this.recurrentActivation.apply(n.WQq(h,g)),D=this.recurrentActivation.apply(n.WQq(d,x)),L=n.WQq(n.lKK(D,i),n.lKK(R,this.activation.apply(n.WQq(c,b)))),O=n.lKK(this.recurrentActivation.apply(n.WQq(f,y)),this.activation.apply(L));return[O,O,L]})}getConfig(){let e=super.getConfig(),{units:t}=e,a=c(e,["units"]),n={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},a),n)}inputConv(e,t,a,s){let i=n.Xtf(e,t,this.strides,s||"valid","channelsFirst"===this.dataFormat?"NCHW":"NHWC",this.dilationRate);return a?r.ni(i,a,this.dataFormat):i}recurrentConv(e,t){return n.Xtf(e,t,1,"same","channelsFirst"===this.dataFormat?"NCHW":"NHWC")}}m.className="ConvLSTM2DCell",n.JFn.registerClass(m);class g extends f{constructor(e){const t=new m(e);super(Object.assign(Object.assign({},e),{cell:t}))}static fromConfig(e,t){return new e(t)}}g.className="ConvLSTM2D",n.JFn.registerClass(g)},26745:(e,t,a)=>{function n(e,t){return["x","y","z","w","u","v"].slice(0,t).map(t=>`${e}.${t}`)}function r(e,t){return 1===t?[e]:n(e,t)}function s(e,t){if(1===e)return"rc";let a="";for(let n=0;n<e;n++)a+=t[n],n<e-1&&(a+=",");return a}a.d(t,{Fd:()=>n,Jp:()=>r,kp:()=>s})},26811:(e,t,a)=>{a.d(t,{Kz:()=>i,Tb:()=>h,Tw:()=>o,ik:()=>d,mB:()=>u});var n=a(71411),r=a(45392),s=a(69123);function i(e,t,a,i){let l=a.map((e,a)=>{let n={logicalShape:e.shape,texShape:e.isUniform?null:e.texData.texShape,isUniform:e.isUniform,isPacked:!e.isUniform&&e.texData.isPacked,flatOffset:null};return null!=e.texData&&null!=e.texData.slice&&e.texData.slice.flatOffset>0&&(n.flatOffset=e.texData.slice.flatOffset),{name:t.variableNames[a],shapeInfo:n}}),u=l.map(e=>e.shapeInfo),h={logicalShape:i.shape,texShape:i.texData.texShape,isUniform:!1,isPacked:i.texData.isPacked,flatOffset:null},d=r.yr(l,h,t),p=(0,s.createFragmentShader)(e.gl,d),c=e.createProgram(p);return(0,n._K2)().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:d,webGLProgram:c,inShapeInfos:u,outShapeInfo:h,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(e.buildVao(c),Object.assign({program:t,fragmentShader:p,source:d,webGLProgram:c,inShapeInfos:u,outShapeInfo:h},o(e,t,c)))}function o(e,t,a){let r,s,i,o=[],l=[],u=null,h=null;for(let r of(h=e.getUniformLocation(a,"NAN",!1),1===(0,n._K2)().getNumber("WEBGL_VERSION")&&(u=e.getUniformLocation(a,"INFINITY",!1)),t.variableNames)){let n={name:r,uniform:e.getUniformLocation(a,r,!1),offset:e.getUniformLocation(a,`offset${r}`,!1)};t.enableShapeUniforms&&(n.shape=e.getUniformLocation(a,`${r}Shape`,!1),n.texShape=e.getUniformLocation(a,`${r}TexShape`,!1)),o.push(n)}if(t.enableShapeUniforms&&(r=e.getUniformLocation(a,"outShape",!1),i=e.getUniformLocation(a,"outShapeStrides",!1),s=e.getUniformLocation(a,"outTexShape",!1)),t.customUniforms)for(let n of t.customUniforms)l.push(e.getUniformLocation(a,n.name,!1));return{variablesLocations:o,customUniformLocations:l,infLoc:u,nanLoc:h,outShapeLocation:r,outShapeStridesLocation:i,outTexShapeLocation:s}}function l(e,t){if(e.length!==t.length)throw Error(`Binary was compiled with ${e.length} inputs, but was executed with ${t.length} inputs`);e.forEach((e,a)=>{let r=e.logicalShape,s=t[a],i=s.shape;if(!n.ZSL.arraysEqual(r,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${r} and ${i} must match`);if(e.isUniform&&s.isUniform)return;let o=e.texShape,l=s.isUniform?null:s.texData.texShape;if(!n.ZSL.arraysEqual(o,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${o} and ${l} must match`)})}function u(e,t,a,s,i){t.program.enableShapeUniforms||(l(t.inShapeInfos,a),l([t.outShapeInfo],[s]));let o=s.texData.texture,u=s.texData.texShape;s.texData.isPacked?e.setOutputPackedMatrixTexture(o.texture,u[0],u[1]):e.setOutputMatrixTexture(o.texture,u[0],u[1]),e.setProgram(t.webGLProgram),e.bindVertexArray(t.webGLProgram.vao),1===(0,n._K2)().getNumber("WEBGL_VERSION")&&null!==t.infLoc&&e.gl.uniform1f(t.infLoc,1/0),null!==t.nanLoc&&e.gl.uniform1f(t.nanLoc,NaN);for(let s=0;s<a.length;++s){let i=a[s],{uniform:o,offset:l,shape:u,texShape:h}=t.variablesLocations[s];if(u){let{uniformShape:a}=r.YE(t.program.packedInputs,i.shape,i.texData.texShape);switch(a.length){case 1:e.gl.uniform1iv(u,new Int32Array(a));break;case 2:e.gl.uniform2iv(u,new Int32Array(a));break;case 3:e.gl.uniform3iv(u,new Int32Array(a));break;case 4:e.gl.uniform4iv(u,new Int32Array(a))}}if(h&&e.gl.uniform2i(h,i.texData.texShape[0],i.texData.texShape[1]),null!=o){if(i.isUniform){if(2>n.ZSL.sizeFromShape(i.shape))e.gl.uniform1f(o,i.uniformValues[0]);else{let t=i.uniformValues;t instanceof Float32Array||(t=new Float32Array(t)),e.gl.uniform1fv(o,t)}continue}null!=i.texData.slice&&null!=l&&e.gl.uniform1i(l,i.texData.slice.flatOffset),e.setInputMatrixTexture(i.texData.texture.texture,o,s)}}let h=t.outShapeLocation;if(h)switch(s.shape.length){case 1:e.gl.uniform1iv(h,new Int32Array(s.shape));break;case 2:e.gl.uniform2iv(h,new Int32Array(s.shape));break;case 3:e.gl.uniform3iv(h,new Int32Array(s.shape));break;case 4:e.gl.uniform4iv(h,new Int32Array(s.shape))}if(t.outShapeStridesLocation){let a=n.ZSL.computeStrides(s.shape);switch(s.shape.length){case 2:e.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(a));break;case 3:e.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(a));break;case 4:e.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(a))}}if(t.outTexShapeLocation&&e.gl.uniform2i(t.outTexShapeLocation,s.texData.texShape[0],s.texData.texShape[1]),t.program.customUniforms&&i)for(let a=0;a<t.program.customUniforms.length;++a){let n=t.program.customUniforms[a],r=t.customUniformLocations[a],s=i[a];if("float"===n.type)e.gl.uniform1fv(r,s);else if("vec2"===n.type)e.gl.uniform2fv(r,s);else if("vec3"===n.type)e.gl.uniform3fv(r,s);else if("vec4"===n.type)e.gl.uniform4fv(r,s);else if("int"===n.type)e.gl.uniform1iv(r,s);else if("ivec2"===n.type)e.gl.uniform2iv(r,s);else if("ivec3"===n.type)e.gl.uniform3iv(r,s);else if("ivec4"===n.type)e.gl.uniform4iv(r,s);else throw Error(`uniform type ${n.type} is not supported yet.`)}e.executeProgram()}function h(e,t,a){let s="";t.concat(a).forEach(t=>{let i=null!=t.texData&&null!=t.texData.slice&&t.texData.slice.flatOffset>0;if(e.enableShapeUniforms&&!t.isUniform){let o=t.texData.texShape,{useSqueezeShape:l,uniformShape:u,keptDims:h}=r.YE(e.packedInputs,t.shape,o),d="",p="",c="";if(1===u.length&&e.packedInputs){let e=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)];d=`${e[0]>1}_${e[1]>1}`}else if(2!==u.length||e.packedInputs){if(u.length>2&&!e.packedInputs){let e=n.ZSL.computeStrides(u);c=`${e[0]===o[1]}_${e[e.length-1]===o[1]}`}}else p=`${u[0]>1}_${u[1]>1}`;let f=t.shape.length,m=2===u.length&&n.ZSL.arraysEqual(t.shape,o),g=1===n.ZSL.sizeFromShape(t.shape),x=n.C0T.getBroadcastDims(t.shape,a.shape),b=!e.packedInputs&&f===a.shape.length&&n.ZSL.arraysEqual(o,a.texData.texShape),y=e.packedInputs||u.length>2?"":`${o[0]>1}_${o[1]>1}`;s+=`${f}_${b}_${l?h:""}_${u.length}_${g}_${x}_${m}_${d}_${p}_${c}_${y}_${i}`}else{let e=t.isUniform?"uniform":t.texData.texShape;s+=`${t.shape}_${e}_${i}`}});let i=e.userCode,o=e.constructor.name;return o+("_"+s+"_"+i+`${(0,n._K2)().getNumber("WEBGL_VERSION")}`)}function d(e){return(0,n._K2)().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&e<=4}},27793:(e,t,a)=>{a.r(t),a.d(t,{bindVertexProgramAttributeStreams:()=>C,createBufferFromOutputTexture:()=>S,createFloat16MatrixTexture:()=>f,createFloat16PackedMatrixTexture:()=>v,createFloat32MatrixTexture:()=>p,createIndexBuffer:()=>u,createPackedMatrixTexture:()=>b,createUnsignedBytesMatrixTexture:()=>g,createVertexBuffer:()=>l,createVertexShader:()=>o,downloadByteEncodedFloatMatrixFromOutputTexture:()=>N,downloadFloat32MatrixFromBuffer:()=>k,downloadMatrixFromPackedOutputTexture:()=>$,downloadPackedMatrixFromBuffer:()=>T,getInternalFormatForFloat16MatrixTexture:()=>c,getInternalFormatForFloat16PackedMatrixTexture:()=>y,getInternalFormatForFloat32MatrixTexture:()=>d,getInternalFormatForPackedMatrixTexture:()=>x,getInternalFormatForUnsignedBytesMatrixTexture:()=>m,uploadDenseMatrixToTexture:()=>w,uploadPixelDataToTexture:()=>I});var n=a(71411),r=a(1394),s=a(94867),i=a(69123);function o(e){let t=(0,r.B)(),a=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return i.createVertexShader(e,a)}function l(e){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return i.createStaticVertexBuffer(e,t)}function u(e){let t=new Uint16Array([0,1,2,2,1,3]);return i.createStaticIndexBuffer(e,t)}function h(e,t,a,r,s,o){i.validateTextureSize(t,a);let l=i.createTexture(e),u=e.TEXTURE_2D;return i.callAndCheck(e,()=>e.bindTexture(u,l)),i.callAndCheck(e,()=>e.texParameteri(u,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE)),i.callAndCheck(e,()=>e.texParameteri(u,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),i.callAndCheck(e,()=>e.texParameteri(u,e.TEXTURE_MIN_FILTER,e.NEAREST)),i.callAndCheck(e,()=>e.texParameteri(u,e.TEXTURE_MAG_FILTER,e.NEAREST)),1===(0,n._K2)().getNumber("WEBGL_VERSION")?i.callAndCheck(e,()=>e.texImage2D(u,0,r,t,a,0,s,o,null)):i.callAndCheck(e,()=>e.texStorage2D(u,1,r,t,a)),i.callAndCheck(e,()=>e.bindTexture(e.TEXTURE_2D,null)),{texture:l,texShape:[a,t]}}function d(e){return e.internalFormatFloat}function p(e,t,a,n){let[r,i]=s.Qn(t,a);return h(e,r,i,d(n),n.textureFormatFloat,e.FLOAT)}function c(e){return e.internalFormatHalfFloat}function f(e,t,a,n){let[r,i]=s.Qn(t,a);return h(e,r,i,c(n),n.textureFormatFloat,n.textureTypeHalfFloat)}function m(e){return e.downloadTextureFormat}function g(e,t,a,n){let[r,i]=s.Qn(t,a);return h(e,r,i,m(n),e.RGBA,e.UNSIGNED_BYTE)}function x(e){return e.internalFormatPackedFloat}function b(e,t,a,n){let[r,i]=s.NO(t,a);return h(e,r,i,x(n),e.RGBA,e.FLOAT)}function y(e){return e.internalFormatPackedHalfFloat}function v(e,t,a,n){let[r,i]=s.NO(t,a);return h(e,r,i,y(n),e.RGBA,n.textureTypeHalfFloat)}function C(e,t,a){return i.callAndCheck(e,()=>e.bindBuffer(e.ARRAY_BUFFER,a)),i.bindVertexBufferToProgramAttribute(e,t,"clipSpacePos",a,3,20,0)&&i.bindVertexBufferToProgramAttribute(e,t,"uv",a,2,20,12)}function w(e,t,a,r,s,o){let l,u,h;i.callAndCheck(e,()=>e.bindTexture(e.TEXTURE_2D,t)),s instanceof Uint8Array?(l=new Uint8Array(a*r*4),u=e.UNSIGNED_BYTE,h=e.RGBA):(l=new Float32Array(a*r*4),u=e.FLOAT,h=o.internalFormatPackedFloat),l.set(s),2===(0,n._K2)().getNumber("WEBGL_VERSION")?i.callAndCheck(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,a,r,e.RGBA,u,l)):i.callAndCheck(e,()=>e.texImage2D(e.TEXTURE_2D,0,h,a,r,0,e.RGBA,u,l)),i.callAndCheck(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function I(e,t,a){i.callAndCheck(e,()=>e.bindTexture(e.TEXTURE_2D,t)),a.data instanceof Uint8Array?2===(0,n._K2)().getNumber("WEBGL_VERSION")?i.callAndCheck(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,e.RGBA,e.UNSIGNED_BYTE,a.data)):i.callAndCheck(e,()=>e.texImage2D(e.TEXTURE_2D,0,e.RGBA,a.width,a.height,0,e.RGBA,e.UNSIGNED_BYTE,a.data)):2===(0,n._K2)().getNumber("WEBGL_VERSION")?i.callAndCheck(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a)):i.callAndCheck(e,()=>e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a)),i.callAndCheck(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function S(e,t,a,n){let r=e.createBuffer();i.callAndCheck(e,()=>e.bindBuffer(e.PIXEL_PACK_BUFFER,r));let s=16*t*a;return i.callAndCheck(e,()=>e.bufferData(e.PIXEL_PACK_BUFFER,s,e.STREAM_READ)),i.callAndCheck(e,()=>e.readPixels(0,0,a,t,e.RGBA,e.FLOAT,0)),i.callAndCheck(e,()=>e.bindBuffer(e.PIXEL_PACK_BUFFER,null)),r}function k(e,t,a){let n=new Float32Array(a);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),n}function N(e,t,a,n){let[r,o]=s.Qn(t,a),l=new Uint8Array(s.EX(t*a,4));return i.callAndCheck(e,()=>e.readPixels(0,0,r,o,n.downloadTextureFormat,e.UNSIGNED_BYTE,l)),new Float32Array(l.buffer)}function T(e,t,a,n,r,i,o,l){let u=new Float32Array(s.PM(i,o));return e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,u),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),u}function $(e,t,a){let n=new Float32Array(t*a*4);return i.callAndCheck(e,()=>e.readPixels(0,0,a,t,e.RGBA,e.FLOAT,n)),n}},28039:(e,t,a)=>{a.d(t,{NH:()=>m,P:()=>p,X0:()=>f,b0:()=>d,rF:()=>g,vD:()=>c});var n=a(71411),r=a(37058),s=a(70540),i=a(15029),o=a(91138),l=a(60699),u=a(50768),h=a(23710);class d extends i.Wd{constructor(e){super(null==e?{}:e),this.supportsMasking=!0,null!=e&&(this.maxValue=e.maxValue)}call(e,t){e=(0,h.un)(e);let a=(0,n.VVh)(e);return null!=this.maxValue&&(a=(0,n.zQh)(a,0,this.maxValue)),a}computeOutputShape(e){return e}getConfig(){let e={maxValue:this.maxValue};return Object.assign(e,super.getConfig()),e}}d.className="ReLU",n.JFn.registerClass(d);class p extends i.Wd{constructor(e){super(null==e?{}:e),this.DEFAULT_ALPHA=.3,null==e&&(e={}),this.alpha=null==e.alpha?this.DEFAULT_ALPHA:e.alpha}call(e,t){let a=(0,h.un)(e);return(0,n.H8d)(a,this.alpha)}computeOutputShape(e){return e}getConfig(){let e={alpha:this.alpha};return Object.assign(e,super.getConfig()),e}}p.className="LeakyReLU",n.JFn.registerClass(p);class c extends i.Wd{constructor(e){if(super(null==e?{}:e),this.DEFAULT_ALPHA_INITIALIZER="zeros",null==e&&(e={}),this.supportsMasking=!0,this.alphaInitializer=(0,l.Fe)(e.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=(0,u.Bm)(e.alphaRegularizer),this.alphaConstraint=(0,s.YZ)(e.alphaConstraint),null==e.sharedAxes)this.sharedAxes=null;else if(Array.isArray(e.sharedAxes))this.sharedAxes=e.sharedAxes;else if("number"==typeof e.sharedAxes)this.sharedAxes=[e.sharedAxes];else throw new o.Qp(`Expected sharedAxes to be a number or an array of numbers, but got ${e.sharedAxes}`)}build(e){let t=(e=(0,h.U$)(e)).slice(1);if(null!=this.sharedAxes)for(let e of this.sharedAxes)t[e-1]=1;this.alpha=this.addWeight("alpha",t,"float32",this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);let a={};if(null!=this.sharedAxes)for(let t=1;t<e.length;++t)a[t]=e[t];this.inputSpec=[new i.eO({ndim:e.length,axes:a})],this.built=!0}call(e,t){return e=(0,h.un)(e),(0,n.NsG)(e,this.alpha.read())}getConfig(){let e={alphaInitializer:(0,l.zo)(this.alphaInitializer),alphaRegularizer:(0,u.R9)(this.alphaRegularizer),alphaConstraint:(0,s.uH)(this.alphaConstraint),sharedAxes:this.sharedAxes};return Object.assign(e,super.getConfig()),e}}c.className="PReLU",n.JFn.registerClass(c);class f extends i.Wd{constructor(e){if(super(null==e?{}:e),this.DEFAULT_ALPHA=1,null==e&&(e={}),null!=e.alpha&&e.alpha!==this.DEFAULT_ALPHA)throw new o.EH(`Non-default alpha value (${e.alpha}) is not supported by the ELU layer yet.`);this.alpha=null==e.alpha?this.DEFAULT_ALPHA:e.alpha}call(e,t){let a=(0,h.un)(e);return(0,n.Pqc)(a)}computeOutputShape(e){return e}getConfig(){let e={alpha:this.alpha};return Object.assign(e,super.getConfig()),e}}f.className="ELU",n.JFn.registerClass(f);class m extends i.Wd{constructor(e){super(null==e?{}:e),this.DEFAULT_THETA=1,null==e&&(e={}),this.theta=null==e.theta?this.DEFAULT_THETA:e.theta}call(e,t){let a=(0,h.un)(e);return(0,n.lKK)(a,(0,n.wgE)((0,n.rhj)(a,this.theta),"float32"))}computeOutputShape(e){return e}getConfig(){let e={theta:this.theta};return Object.assign(e,super.getConfig()),e}}m.className="ThresholdedReLU",n.JFn.registerClass(m);class g extends i.Wd{constructor(e){super(null==e?{}:e),this.DEFAULT_AXIS=1,null==e&&(e={}),this.softmax=new r.rF().apply,this.axis=null==e.axis?this.DEFAULT_AXIS:e.axis}call(e,t){return(0,n.DZQ)(()=>{let a=(0,h.un)(e),r=t.mask;if(null!=r){let e=(0,n.lKK)((0,n.jbE)((0,n.SaS)(a.shape),(0,n.wgE)(r,a.dtype)),(0,n.d_2)(-1e9));a=(0,n.WQq)(a,e)}if(this.axis instanceof Array)if(this.axis.length>1)return(0,n.oNF)((0,n.jbE)(a,(0,n.VZ)(a,this.axis,!0)));else return this.softmax(a,this.axis[0]);return this.softmax(a,this.axis)})}computeOutputShape(e){return e}getConfig(){let e={axis:this.axis};return Object.assign(e,super.getConfig()),e}}g.className="Softmax",n.JFn.registerClass(g)},30185:(e,t,a)=>{a.d(t,{j:()=>r,v:()=>i});let n=0;function r(){return n++}let s={};function i(e=""){return e in s||(s[e]=0),s[e]+=1,e+s[e].toString()}},30200:(e,t,a)=>{a.d(t,{p:()=>i});var n=a(71411),r=a(27793),s=a(94867);class i{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,a){let n,r=l(t,a),i=u(e,r,a);i in this.freeTextures||(this.freeTextures[i]=[]),i in this.usedTextures||(this.usedTextures[i]=[]);let h=o(e,r,this.gpgpu.gl,this.gpgpu.textureConfig,a);if(this.freeTextures[i].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=h,this.log();let e=this.freeTextures[i].pop();return this.usedTextures[i].push(e),e}return r===s.j.PACKED_2X2_FLOAT32?n=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):r===s.j.PACKED_2X2_FLOAT16?n=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):r===s.j.UNPACKED_FLOAT32?n=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):r===s.j.UNPACKED_FLOAT16?n=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):r===s.j.PACKED_4X1_UNSIGNED_BYTE&&(n=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[i].push(n),this.numUsedTextures++,this._numBytesAllocated+=h,this.log(),n}releaseTexture(e,t,a,r){if(null==this.freeTextures)return;let s=l(a,r),i=u(t,s,r);i in this.freeTextures||(this.freeTextures[i]=[]);let h=o(t,s,this.gpgpu.gl,this.gpgpu.textureConfig,r),d=(0,n._K2)().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");-1!==d&&this._numBytesAllocated>d?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=h):(this.freeTextures[i].push(e),this.numFreeTextures++,this._numBytesFree+=h),this.numUsedTextures--;let p=this.usedTextures[i],c=p&&p.indexOf(e);if(null==c||c<0)throw Error("Cannot release a texture that was never provided by this texture manager");p[c]=p[p.length-1],p.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(null!=this.freeTextures){for(let e in this.freeTextures)this.freeTextures[e].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}}function o(e,t,a,n,i){let o,l=function(e,t){switch(e){case s.j.PACKED_2X2_FLOAT32:return(0,r.getInternalFormatForPackedMatrixTexture)(t);case s.j.PACKED_2X2_FLOAT16:return(0,r.getInternalFormatForFloat16PackedMatrixTexture)(t);case s.j.UNPACKED_FLOAT32:return(0,r.getInternalFormatForFloat32MatrixTexture)(t);case s.j.UNPACKED_FLOAT16:return(0,r.getInternalFormatForFloat16MatrixTexture)(t);case s.j.PACKED_4X1_UNSIGNED_BYTE:return(0,r.getInternalFormatForUnsignedBytesMatrixTexture)(t);default:throw Error(`Unknown physical texture type ${e}`)}}(t,n);if(i){let[t,a]=(0,s.NO)(e[0],e[1]);o=t*a}else{let[t,a]=(0,s.Qn)(e[0],e[1]);o=t*a}return o*function(e,t){if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===e.RGBA)return 16;if(t===e.RGBA16F)return 8;else if(t===e.RGBA8)return 4;throw Error(`Unknown internal format ${t}`)}(a,l)}function l(e,t){if(e===s.tT.UPLOAD)return s.j.PACKED_2X2_FLOAT32;if(e===s.tT.RENDER||null==e)return(0,n._K2)().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?t?s.j.PACKED_2X2_FLOAT32:s.j.UNPACKED_FLOAT32:t?s.j.PACKED_2X2_FLOAT16:s.j.UNPACKED_FLOAT16;if(e===s.tT.DOWNLOAD||e===s.tT.PIXELS)return s.j.PACKED_4X1_UNSIGNED_BYTE;throw Error(`Unknown logical texture type ${e}`)}function u(e,t,a){return`${e[0]}_${e[1]}_${t}_${a}`}},32322:(e,t,a)=>{a.d(t,{z:()=>i});var n=a(26811),r=a(26745),s=a(45392);class i{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=(0,n.ik)(this.outputShape.length);const t=e.length,a=(0,r.Jp)("rc",t),i=(0,s.bf)(t),o=(0,r.kp)(t,a),l=a.slice(-2),u=t<=1?"rc":`vec2(${l.join(",")})`;this.userCode=`
      void main() {
        ${i} rc = getOutputCoords();
        vec4 packedInput = getA(${o});

        setOutput(getChannel(packedInput, ${u}));
      }
    `}}},33506:(e,t,a)=>{a.d(t,{Jc:()=>c,Jt:()=>g,Ol:()=>d,Pg:()=>f,SO:()=>m,VW:()=>h,Xv:()=>u,Yq:()=>o,bt:()=>l,qp:()=>p});var n=a(71411),r=a(53133),s=a(63222),i=a(91138);function o(e,t){return(0,n.DZQ)(()=>{"float32"!==e.dtype&&(e=n.wgE(e,"float32"));let a=n.czq(s.Ew(e),t,!0),i=n.GSj(a.shape,(0,r.Ni)()),o=n.RZD(n.PhQ(a,i));return n.y4m(e,o)})}function l(e,t){return(0,n.DZQ)(()=>n.i2o(s.Ew(n.jbE(t,e)),-1))}function u(e,t){return(0,n.DZQ)(()=>n.i2o(n.tnl(n.jbE(t,e)),-1))}function h(e,t){return(0,n.DZQ)(()=>{let a=n.jbE(e,t),s=n.zQh(n.tnl(e),(0,r.Ni)(),Number.MAX_VALUE),i=n.tnl(n.y4m(a,s));return n.lKK(100,n.i2o(i,-1))})}function d(e,t,a=!1){return(0,n.DZQ)(()=>{if(a)t=n.Vs9(t);else{let e=n.czq(t,t.shape.length-1,!0);t=n.y4m(t,e)}return t=n.zQh(t,(0,r.Ni)(),1-(0,r.Ni)()),n.HZy(n.czq(n.lKK(n.wgE(e,"float32"),n.Rm2(t)),t.shape.length-1))})}function p(e,t,a=!1){return(0,n.DZQ)(()=>{let i=n.wgE(n.RIf(s.Bq(e)),"int32"),o=(t=n.zQh(t,(0,r.Ni)(),1-(0,r.Ni)())).shape;return d(n.tQQ(n.Mw0(i,o[o.length-1]),o),t,a)})}function c(e,t){return(0,n.DZQ)(()=>{let a;return a=n.zQh(t,(0,r.Ni)(),1-(0,r.Ni)()),a=n.Rm2(n.y4m(a,n.jbE(1,a))),n.i2o(function(e,t){if(!n.ZSL.arraysEqual(e.shape,t.shape))throw new i.Qp(`logits and labels must have the same shape, but got shapes ${JSON.stringify(e.shape)} and ${JSON.stringify(t.shape)}`);return(0,n.DZQ)(()=>{let a=n.VVh(t),r=n.HZy(n.tnl(t));return n.WQq(n.jbE(a,n.lKK(t,e)),n.Kko(n.oNF(r)))})}(e,a),-1)})}function f(e,t){return(0,n.DZQ)(()=>{let a=o(e,-1),r=o(t,-1),s=n.lKK(a,r);return n.HZy(n.czq(s,-1))})}let m={meanSquaredError:l,meanAbsoluteError:u,meanAbsolutePercentageError:h,meanSquaredLogarithmicError:function(e,t){return(0,n.DZQ)(()=>{let a=n.zQh(t,(0,r.Ni)(),Number.MAX_VALUE),i=n.Rm2(n.WQq(1,a)),o=n.zQh(e,(0,r.Ni)(),Number.MAX_VALUE),l=n.Rm2(n.WQq(1,o));return n.i2o(s.Ew(n.jbE(i,l)),-1)})},squaredHinge:function(e,t){return(0,n.DZQ)(()=>{let a=n.PhQ(0,n.jbE(1,n.lKK(e,t)));return n.i2o(s.Ew(a),-1)})},hinge:function(e,t){return(0,n.DZQ)(()=>{let a=n.PhQ(0,n.jbE(1,n.lKK(e,t)));return n.i2o(a,-1)})},categoricalHinge:function(e,t){return(0,n.DZQ)(()=>{let a=n.czq(n.lKK(e,t),-1),r=n.T9B(n.lKK(n.jbE(1,e),t),-1);return n.PhQ(0,n.WQq(1,n.jbE(r,a)))})},logcosh:function(e,t){return(0,n.DZQ)(()=>{let a=Math.log(2),r=n.jbE(t,e),s=n.jbE(n.WQq(r,n.lw0(n.lKK(-2,r))),a);return n.i2o(s,-1)})},categoricalCrossentropy:d,sparseCategoricalCrossentropy:p,binaryCrossentropy:c,kullbackLeiblerDivergence:function(e,t){return(0,n.DZQ)(()=>{let a=n.zQh(e,(0,r.Ni)(),1),s=n.zQh(t,(0,r.Ni)(),1);return n.czq(n.lKK(e,n.Rm2(n.y4m(a,s))),-1)})},poisson:function(e,t){return(0,n.DZQ)(()=>{let a=n.Rm2(n.WQq((0,r.Ni)(),t));return n.i2o(n.jbE(t,n.lKK(e,a)),-1)})},cosineProximity:f};function g(e){if("string"!=typeof e)return e;{if(e in m)return m[e];let t=`Unknown loss ${e}`;throw e.toLowerCase().includes("softmaxcrossentropy")&&(t=`Unknown loss ${e}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new i.Qp(t)}}},34231:(e,t,a)=>{a.d(t,{RW:()=>u,g7:()=>c,oR:()=>p});var n=a(71411),r=a(91138);class s{constructor(e){this.maxEntries=e||100,this.cache=new Map}get(e){let t;return this.cache.has(e)&&(t=this.cache.get(e),this.cache.delete(e),this.cache.set(e,t)),t}put(e,t){if(this.cache.has(e))this.cache.delete(e);else if(this.cache.size>=this.maxEntries){let e=this.cache.keys().next().value;this.cache.delete(e)}this.cache.set(e,t)}getMaxEntries(){return this.maxEntries}setMaxEntries(e){if(e<0)throw Error(`The maxEntries of LRU caches must be at least 0, but got ${e}.`);if(this.maxEntries>e)for(let t=0;t<this.maxEntries-e;t++){let e=this.cache.keys().next().value;this.cache.delete(e)}this.maxEntries=e}}var i=a(39278),o=a(56330),l=a(15029);class u{constructor(e){if(this.id2Value={},this.id2Mask={},this.name2Id={},e instanceof u)for(const t in e.id2Value)this.id2Value[t]=e.id2Value[t],t in e.id2Mask&&(this.id2Mask[t]=e.id2Mask[t]);else{if(null==e)return;for(const t of e)this.add(t.key,t.value)}}add(e,t,a){if(null==this.id2Value[e.id])this.id2Value[e.id]=function(e,t){if(null==e.dtype||e.dtype===t.dtype)return t;try{return(0,n.wgE)(t,e.dtype)}catch(a){throw new r.Qp(`The dtype of the feed (${t.dtype}) can not be cast to the dtype of the key '${e.name}' (${e.dtype}).`)}}(e,t),this.name2Id[e.name]=e.id,null!=a&&(this.id2Mask[e.id]=a);else throw new r.Qp(`Duplicate key: name=${e.name}, id=${e.id}`);return this}addFeed(e){this.add(e.key,e.value)}hasKey(e){return null!=this.id2Value[e.id]}names(){return Object.keys(this.name2Id)}getValue(e){if(e instanceof l.Ar)if(null!=this.id2Value[e.id])return this.id2Value[e.id];else throw new r.Qp(`Nonexistent key: ${e.name}`);{let t=this.name2Id[e];if(null==t)throw new r.Qp(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Value[t]}}getMask(e){if(e instanceof l.Ar)if(null!=this.id2Value[e.id])return this.id2Mask[e.id];else throw new r.Qp(`Nonexistent key: ${e.name}`);{let t=this.name2Id[e];if(null==t)throw new r.Qp(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Mask[t]}}disposeMasks(){null!=this.id2Mask&&(0,n.ASo)(this.id2Mask)}}let h=new s,d=new s;function p(e){null!=h&&h.setMaxEntries(e),null!=d&&d.setMaxEntries(e)}function c(e,t,a,r){let s,l=null!=a&&a.training,p=Array.isArray(e),c=p?e:[e],m=c.map(e=>e.name),g=[],x=t.names();for(let e of m)-1!==x.indexOf(e)?g.push(t.getValue(e)):g.push(null);null!=r&&(r.maxNumTensors=-1/0,r.minNumTensors=1/0);let b=m.join(",")+"|"+t.names().sort().join(","),y=h.get(b);if(null==y){let e=function(e,t){n.ZSL.assert(null!=e&&e.length>0,()=>"Expected at least one fetch, got none");let a=[],r={};if(1===e.length){let n=f(e[0],t);a=n.sorted,r=n.recipientMap}else{let n=new Set;for(let s of e){let{sorted:e,recipientMap:i}=f(s,t);for(let t of e)n.has(t.name)||(a.push(t),n.add(t.name));for(let e in i)null==r[e]&&(r[e]=new Set),i[e].forEach(t=>r[e].add(t))}}return{sorted:a,recipientCounts:function(e){let t={};for(let a in e)t[a]=e[a].size;return t}(r)}}(c,t);y=e.sorted,s=e.recipientCounts,h.put(b,y),d.put(b,s)}s={},l||Object.assign(s,d.get(b));let v=new u(t);for(let e=0;e<y.length;++e){if(null!=r){let e=(0,n.m1Z)().numTensors;e>r.maxNumTensors&&(r.maxNumTensors=e),e<r.minNumTensors&&(r.minNumTensors=e)}let u=y[e],h=u.sourceLayer;if(h instanceof o.m)continue;let d=[],p=[],c=[],f=!1;for(let e of u.inputs){let a=v.getValue(e),n=v.getMask(e);d.push(a),p.push(n),null!=n&&(f=!0),!l&&(s[e.name]--,0!==s[e.name]||t.hasKey(e)||-1!==m.indexOf(e.name)||a.isDisposed||!0===e.sourceLayer.stateful||c.push(a))}f&&((a=a||{}).mask=p[0]);let x=(0,i.st)(h.apply(d,a)),b=null;h.supportsMasking&&(b=h.computeMask(d,p));let C=function(e){let t;if(1===e.sourceLayer.inboundNodes.length)t=e.sourceLayer.output;else{let a=null;for(let t=0;t<e.sourceLayer.inboundNodes.length;++t)for(let n of e.sourceLayer.inboundNodes[t].outputTensors)if(n.id===e.id){a=t;break}t=e.sourceLayer.getOutputAt(a)}return t}(u),w=Array.isArray(C)?C:[C];for(let e=0;e<w.length;++e){v.hasKey(w[e])||v.add(w[e],x[e],Array.isArray(b)?b[0]:b);let t=m.indexOf(w[e].name);-1!==t&&(g[t]=x[e])}l||(0,n.ASo)(c)}return v.disposeMasks(),p?g:g[0]}function f(e,t){let a=new Set,n=[],r={};for(let e of t.names())a.add(e);let s=[],i=[];for(s.push(e);s.length>0;){let e=s[s.length-1];if(a.has(e.name)){s.pop();continue}let t=i[i.length-1]===s.length-1;if(0===e.inputs.length||t)s.pop(),n.push(e),a.add(e.name),t&&i.pop();else for(let t of(i.push(s.length-1),e.inputs))null==r[t.name]&&(r[t.name]=new Set),r[t.name].add(e.name),a.has(t.name)||s.push(t)}return{sorted:n,recipientMap:r}}},34601:(e,t,a)=>{a.d(t,{g:()=>f});var n=a(71411),r=a(53133),s=a(63222),i=a(88040),o=a(70540),l=a(91138),u=a(60699),h=a(50768),d=a(47439),p=a(23710),c=a(97179);class f extends c.kO{constructor(e){super(2,e),this.depthwiseKernel=null,this.depthMultiplier=null==e.depthMultiplier?1:e.depthMultiplier,this.depthwiseInitializer=(0,u.Fe)(e.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=(0,o.YZ)(e.depthwiseConstraint),this.depthwiseRegularizer=(0,h.Bm)(e.depthwiseRegularizer)}build(e){if((e=(0,p.U$)(e)).length<4)throw new l.Qp(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(e)}.`);let t="channelsFirst"===this.dataFormat?1:3;if(null==e[t]||e[t]<0)throw new l.Qp(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${e[t]}).`);let a=e[t],n=[this.kernelSize[0],this.kernelSize[1],a,this.depthMultiplier];this.depthwiseKernel=this.addWeight("depthwise_kernel",n,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[a*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(e,t){return(0,n.DZQ)(()=>{let t=function(e,t,a=[1,1],s="valid",o,u){return(0,n.DZQ)(()=>{null==o&&(o=(0,r.VI)()),(0,i.uM)(o);let u=(0,c.RK)(e,o);if(4!==e.rank)throw new l.Qp(`Input for depthwiseConv2d is required to be 4-D, but is instead ${e.rank}-D`);if(4!==t.rank)throw new l.Qp(`depthwiseKernel is required to be 4-D, but is instead ${t.rank}-D`);return u=n.Gl3(u,t,a,"same"===s?"same":"valid","NHWC",null),"channelsFirst"===o&&(u=n.mgz(u,[0,3,1,2])),u})}(e=(0,p.un)(e),this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,0);return this.useBias&&(t=s.ni(t,this.bias.read(),this.dataFormat)),null!=this.activation&&(t=this.activation.apply(t)),t})}computeOutputShape(e){e=(0,p.U$)(e);let t="channelsFirst"===this.dataFormat?e[2]:e[1],a="channelsFirst"===this.dataFormat?e[3]:e[2],n="channelsFirst"===this.dataFormat?e[1]*this.depthMultiplier:e[3]*this.depthMultiplier,r=(0,d.Ol)(t,this.kernelSize[0],this.padding,this.strides[0]),s=(0,d.Ol)(a,this.kernelSize[1],this.padding,this.strides[1]);return"channelsFirst"===this.dataFormat?[e[0],n,r,s]:[e[0],r,s,n]}getConfig(){let e=super.getConfig();return e.depthMultiplier=this.depthMultiplier,e.depthwiseInitializer=(0,u.zo)(this.depthwiseInitializer),e.depthwiseRegularizer=(0,h.R9)(this.depthwiseRegularizer),e.depthwiseConstraint=(0,o.uH)(this.depthwiseRegularizer),e}}f.className="DepthwiseConv2D",n.JFn.registerClass(f)},37058:(e,t,a)=>{a.d(t,{Bu:()=>I,b_:()=>k,rF:()=>x});var n=a(71411),r=a(63222),s=a(39278);class i extends n.JFn.Serializable{getConfig(){return{}}}class o extends i{apply(e,t=1){return r.Pq(e,t)}}o.className="elu",n.JFn.registerClass(o);class l extends i{apply(e){return n.WfX(e)}}l.className="selu",n.JFn.registerClass(l);class u extends i{apply(e){return n.VVh(e)}}u.className="relu",n.JFn.registerClass(u);class h extends i{apply(e){return(0,n.DZQ)(()=>n.BpO(6,n.VVh(e)))}}h.className="relu6",n.JFn.registerClass(h);class d extends i{apply(e){return e}}d.className="linear",n.JFn.registerClass(d);class p extends i{apply(e){return n.ry7(e)}}p.className="sigmoid",n.JFn.registerClass(p);class c extends i{apply(e){return r.KK(e)}}c.className="hardSigmoid",n.JFn.registerClass(c);class f extends i{apply(e){return n.lw0(e)}}f.className="softplus",n.JFn.registerClass(f);class m extends i{apply(e){return r.aY(e)}}m.className="softsign",n.JFn.registerClass(m);class g extends i{apply(e){return n.ymU(e)}}g.className="tanh",n.JFn.registerClass(g);class x extends i{apply(e,t=-1){return n.Vs9(e,t)}}x.className="softmax",n.JFn.registerClass(x);class b extends i{apply(e,t=-1){return n.HPB(e,t)}}b.className="logSoftmax",n.JFn.registerClass(b);class y extends i{apply(e){return(0,n.DZQ)(()=>n.DZQ(()=>{let t=Math.sqrt(2),a=n.lKK(.5,n.WQq(1,n.Y12(n.y4m(e,t))));return n.lKK(e,a)}))}}y.className="gelu",n.JFn.registerClass(y);class v extends i{apply(e){return(0,n.DZQ)(()=>n.lKK(.5,n.lKK(e,n.WQq(1,n.ymU(n.lKK(n.RZD(n.y4m(2,Math.PI)),n.WQq(e,n.lKK(.044715,n.n7C(e,3)))))))))}}v.className="gelu_new",n.JFn.registerClass(v);class C extends i{apply(e){return(0,n.DZQ)(()=>n.lKK(e,n.ymU(n.lw0(e))))}}C.className="mish",n.JFn.registerClass(C);class w extends i{apply(e,t=1){return(0,n.DZQ)(()=>n.lKK(n.ry7(n.lKK(e,t)),e))}}function I(e){return e.getClassName()}function S(e,t={}){return(0,s.Xv)(e,n.JFn.SerializationMap.getMap().classNameMap,t,"activation")}function k(e){if(null==e){let e={};return e.className="linear",e.config={},S(e)}if("string"==typeof e){let t={};return t.className=e,t.config={},S(t)}return e instanceof i?e:S(e)}w.className="swish",n.JFn.registerClass(w)},38019:(e,t,a)=>{a.d(t,{r:()=>n});let n="4.22.0"},38647:(e,t,a)=>{a.d(t,{DE:()=>function e(t,a){return n.DZQ(()=>null==t?null:Array.isArray(t)?t.map(t=>e(t,a)):(0,r.kg)(t,"int32"===a.dtype?a:n.wgE(a,"int32")))},Ec:()=>u,Pe:()=>i,XX:()=>o,n4:()=>l,yy:()=>s});var n=a(71411),r=a(63222);function s(e){n.ZSL.assert(e>0&&Number.isInteger(e),()=>`batchSize is required to be a positive integer, but got ${e}`)}function i(e,t,a){return null==e?[null]:Array.isArray(e)?e.map(e=>(0,r.Dh)(e,t,a-t)):(0,r.Dh)(e,t,a-t)}function o(e,t){let a=[],n=0,r=null;for(;n<e;)(r=n+t)>=e&&(r=e),a.push([n,r]),n=r;return a}function l(e){let t=[];e instanceof n.qYS&&(e=[e]);for(let a=0;a<e.length;++a){let n=e[a];if(1===n.rank)t.push((0,r.UG)(n,1));else if(0===n.rank)throw Error("Expected tensor to be at least 1D, but received a 0D tensor (scalar).");else t.push(n)}return t}function u(e,t){if(null==e)return;let a=[];if(t instanceof n.qYS)a.push(t.id);else if(Array.isArray(t))t.forEach(e=>a.push(e.id));else if(null!=t)for(let e in t){let n=t[e];a.push(n.id)}let r=[];if(e instanceof n.qYS)-1===a.indexOf(e.id)&&r.push(e);else if(Array.isArray(e))e.forEach(e=>{-1===a.indexOf(e.id)&&r.push(e)});else if(null!=e)for(let t in e){let n=e[t];-1===a.indexOf(n.id)&&r.push(n)}r.forEach(e=>{e.isDisposed||e.dispose()})}},39278:(e,t,a)=>{a.d(t,{Am:()=>g,Cb:()=>d,Cd:()=>C,E6:()=>b,HP:()=>y,U9:()=>o,Xv:()=>f,ZF:()=>x,fD:()=>s,k4:()=>c,oo:()=>function e(t,a){Array.isArray(t)?(n.ZSL.assert(t.length>0,()=>`${a} is unexpectedly an empty array.`),t.forEach((t,n)=>e(t,`element ${n+1} of ${a}`))):n.ZSL.assert(Number.isInteger(t)&&t>0,()=>`Expected ${a} to be a positive integer, but got ${function e(t){return null===t?"null":Array.isArray(t)?"["+t.map(t=>e(t)).join(",")+"]":"string"==typeof t?`"${t}"`:`${t}`}(t)}.`)},sg:()=>v,st:()=>u,th:()=>m,uc:()=>h,vA:()=>i,wL:()=>l});var n=a(71411),r=a(91138);function s(e,t){if(Array.isArray(e)){let a=[];for(let n=0;n<t;n++)a=a.concat(e);return a}{let a=Array(t);return a.fill(e),a}}function i(e,t){if(!e)throw new r.pf(t)}function o(e,t){let a=0;for(let n of e)n===t&&a++;return a}function l(e){return 1===e.length?e[0]:e}function u(e){return Array.isArray(e)?e:[e]}function h(e){let t=e.replace(/(.)([A-Z][a-z0-9]+)/g,"$1_$2").replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return"_"!==t[0]?t:"private"+t}function d(e){return e.length<=1||-1===e.indexOf("_")?e:e.replace(/[_]+(\w|$)/g,(e,t)=>t.toUpperCase())}let p={};function c(e){if(null==e)return null;let t={};return t.className=e.getClassName(),t.config=e.getConfig(),t}function f(e,t={},a={},n="object",s=!1){if("string"==typeof e){let s;if(e in a)s=a[e];else if(e in p)s=p[e];else if(null==(s=t[e]))throw new r.Qp(`Unknown ${n}: ${e}. This may be due to one of the following reasons:
1. The ${n} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${n} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return s}{let i,o;if(null==e.className||null==e.config)throw new r.Qp(`${n}: Improper config format: ${JSON.stringify(e)}.
'className' and 'config' must set.`);let l=e.className;if(l in a?[i,o]=a[l]:l in p?[i,o]=p.className:l in t&&([i,o]=t[l]),null==i)throw new r.Qp(`Unknown ${n}: ${l}. This may be due to one of the following reasons:
1. The ${n} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${n} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(null!=o){let t={};for(let e of Object.keys(p))t[e]=p[e];for(let e of Object.keys(a))t[e]=a[e];e.config.customObjects=t;let n=Object.assign({},p);for(let e of Object.keys(a))p[e]=a[e];!function e(t){if(null!=t&&"object"==typeof t)if(Array.isArray(t))t.forEach(t=>e(t));else for(let a of Object.keys(t)){let n=t[a];null!=n&&"object"==typeof n&&(Array.isArray(n)||"ndarray"!==n.type||"number"!=typeof n.value?e(n):t[a]=n.value)}}(e.config);let r=o(i,e.config,a,s);return p=Object.assign({},n),r}{let t=Object.assign({},p);for(let e of Object.keys(a))p[e]=a[e];let n=new i(e.config);return p=Object.assign({},t),n}}}function m(e,t){return -1*(e<t?-1:+(e>t))}function g(e){if(null==e)return e;let t=[];for(let a of e)-1===t.indexOf(a)&&t.push(a);return t}function x(e){if(null==e)throw new r.Qp(`Invalid value in obj: ${JSON.stringify(e)}`);for(let t in e)if(e.hasOwnProperty(t))return!1;return!0}function b(e,t,a){if(null!=a&&0>e.indexOf(a))throw new r.Qp(`${a} is not a valid ${t}.  Valid values are ${e} or null/undefined.`)}function y(e,t,a=0,n=1/0){return i(a>=0),i(n>=a),Array.isArray(e)&&e.length>=a&&e.length<=n&&e.every(e=>typeof e===t)}function v(e,t,a){let r,s=null!=a?a():n.ZSL.now();return(...i)=>{let o=null!=a?a():n.ZSL.now();return o-s<t?r:(s=o,r=e(...i))}}function C(e){return"relu"===e?"relu":"linear"===e?"linear":"elu"===e?"elu":null}},39529:(e,t,a)=>{a.d(t,{m:()=>i});var n=a(26811),r=a(26745),s=a(45392);class i{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=(0,n.ik)(this.outputShape.length),0===this.rank)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{const e=(0,r.Jp)("rc",this.rank),t=(0,s.bf)(this.rank),a=this.getOutOfBoundsCondition(e),n=this.getSetup(e),i=this.getOutput(e);this.userCode=`
        void main() {
          ${t} rc = getOutputCoords();

          if(${a}) {
            setOutput(vec4(0));
          } else {
            ${n}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let a=0;a<=1;a++)for(let n=0;n<=1;n++){let r=`${0===a?"r":"rp1"}, ${0===n?"c":"cp1"}`;for(let t=2;t<this.rank;t++)r=`${e[e.length-1-t]},`+r;t.push(r)}return t}getOutOfBoundsCondition(e){if(1===this.rank)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let t="";for(let a=this.rank-2;a<this.rank;a++)t+=`${e[a]} >= ${this.enableShapeUniforms?`outShape[${a}]`:this.outputShape[a]}`,a<this.rank-1&&(t+="||");return t}getSetup(e){if(1===this.rank)return"";let t=e.slice(-2),a=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${a};
      bool rEdge = rp1 >= ${n};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);if(1===this.rank){let e=this.enableShapeUniforms?"outShape":this.outputShape[0];return`getA(rc), (rc + 1 >= ${e} ? 0. : getA(rc + 1)), 0, 0`}return`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}}},40682:(e,t,a)=>{a.d(t,{Hq:()=>p,Nb:()=>h,UC:()=>d,X0:()=>l,X8:()=>u,_Q:()=>i,dR:()=>s,hE:()=>r,pd:()=>o});var n=a(26811);class r{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=(0,n.ik)(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}}let s="if (isnan(x)) return x;",i="return x;",o="return abs(x);",l="return (x >= 0.0) ? x : (exp(x) - 1.0);",u=s+`
  return (x < 0.0) ? 0.0 : x;
`,h=s+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,d="return x;",p="return 1.0 / (1.0 + exp(-1.0 * x));"},41863:(e,t,a)=>{a.d(t,{R:()=>s});var n=a(26811),r=a(42653);class s{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=(0,n.ik)(this.outputShape.length);let a="";for(let e=0;e<4;e++){let t="thisRC = rc;";e%2==1&&(t+="thisRC.z += 1;"),e>1&&(t+="thisRC.y += 1;"),a+=`
        ${t}
        ${e>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${e}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${e>0?"}":""}
      `}this.userCode=`
      ${function(e,t){let a=t?r.TN(["r","c","d"],"inputShape"):r.UG(["r","c","d"],e);return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${a}
      return ivec3(r, c, d);
    }
  `}(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?r.Od():r.fM(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${a}

        setOutput(result);
      }
    `}}},42653:(e,t,a)=>{a.d(t,{G2:()=>u,Od:()=>l,TN:()=>i,UG:()=>r,WA:()=>s,fM:()=>o});var n=a(71411);function r(e,t,a="index"){let s=n.ZSL.computeStrides(t);return s.map((t,n)=>{let r=`int ${e[n]} = ${a} / ${t}`,i=n===s.length-1?`int ${e[n+1]} = ${a} - ${e[n]} * ${t}`:`index -= ${e[n]} * ${t}`;return`${r}; ${i};`}).join("")}function s(e,t,a="index"){let r=n.ZSL.computeStrides(t);return r.map((t,n)=>{let s=`int ${e[n]} = ${a} / outShapeStrides[${n}]`,i=n===r.length-1?`int ${e[n+1]} = ${a} - ${e[n]} * outShapeStrides[${n}]`:`index -= ${e[n]} * outShapeStrides[${n}]`;return`${s}; ${i};`}).join("")}function i(e,t,a="index"){let n=function(e,t){let a=e.length,n=e.map(e=>`${t}[${e}]`),r=Array(a-1);r[a-2]=n[a-1];for(let e=a-3;e>=0;--e)r[e]=`(${r[e+1]} * ${n[e+1]})`;return r}(e.map((e,t)=>t),t);return n.map((t,r)=>{let s=`int ${e[r]} = ${a} / ${n[r]}`,i=r===n.length-1?`int ${e[r+1]} = ${a} - ${e[r]} * ${n[r]}`:`index -= ${e[r]} * ${n[r]}`;return`${s}; ${i};`}).join("")}function o(e){let t=n.ZSL.computeStrides(e).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function l(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}let u=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`},47439:(e,t,a)=>{a.d(t,{J:()=>i,Ol:()=>o,mW:()=>l});var n=a(91138),r=a(39278),s=a(52039);function i(e,t,a){if("number"==typeof e)return(0,r.fD)(e,t);if(e.length!==t)throw new n.Qp(`The ${a} argument must be an integer or tuple of ${t} integers. Received: ${e.length} elements.`);for(let r=0;r<t;++r){let i=e[r];if(!(0,s.Fq)(i))throw new n.Qp(`The ${a} argument must be an integer or tuple of ${t} integers. Received: ${JSON.stringify(e)} including a non-integer number ${i}`)}return e}function o(e,t,a,n,r=1){return null==e?e:Math.floor((("same"===a?e:e-(t+(t-1)*(r-1))+1)+n-1)/n)}function l(e,t,a,r){if(null==e)return null;if("valid"===r)e=e*t+(0,s.T9)([a-t,0]);else if("same"===r)e*=t;else throw new n.Qp(`Unsupport padding mode: ${r}.`);return e}},49015:(e,t,a)=>{a.d(t,{$:()=>i});var n=a(1394),r=a(42653),s=a(94867);class i{constructor(e){this.variableNames=["A"],this.outTexUsage=s.tT.DOWNLOAD;const t=(0,n.B)();this.outputShape=e,this.userCode=`
      ${r.G2}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}}},50434:(e,t,a)=>{a.d(t,{s:()=>p});var n=a(71411),r=a(63222),s=a(70540),i=a(15029),o=a(91138),l=a(60699),u=a(50768),h=a(39278),d=a(23710);class p extends i.Wd{constructor(e){if(super(e),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER="randomUniform",null==e.batchInputShape&&null==e.inputShape){let t=null;null!=e.batchSize&&(t=e.batchSize),null==e.inputLength?this.batchInputShape=[t,null]:this.batchInputShape=[t].concat(h.st(e.inputLength))}this.inputDim=e.inputDim,h.oo(this.inputDim,"inputDim"),this.outputDim=e.outputDim,h.oo(this.outputDim,"outputDim"),this.embeddingsInitializer=(0,l.Fe)(e.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=(0,u.Bm)(e.embeddingsRegularizer),this.activityRegularizer=(0,u.Bm)(e.activityRegularizer),this.embeddingsConstraint=(0,s.YZ)(e.embeddingsConstraint),this.maskZero=e.maskZero,this.supportsMasking=e.maskZero,this.inputLength=e.inputLength}build(e){this.embeddings=this.addWeight("embeddings",[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(e){}computeMask(e,t){return(0,n.DZQ)(()=>this.maskZero?(e=(0,d.un)(e),(0,n.Ec)(e,(0,n.POl)(e))):null)}computeOutputShape(e){if(e=(0,d.U$)(e),null==this.inputLength)return[...e,this.outputDim];let t=h.st(this.inputLength);if(t.length!==e.length-1)throw new o.Qp(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);{let a=0;for(let n=0;n<t.length;++n){let r=t[n],s=e[n+1];if(null!=r&&null!=s&&r!==s)throw new o.Qp(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);null==r&&(t[a]=s),a++}}return[e[0],...t,this.outputDim]}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,d.un)(e);"int32"!==a.dtype&&(a=r.wg(a,"int32"));let s=r.kg(this.embeddings.read(),(0,n.tQQ)(a,[a.size]));return(0,n.tQQ)(s,(0,d.U$)(this.computeOutputShape(a.shape)))})}getConfig(){let e={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:(0,l.zo)(this.embeddingsInitializer),embeddingsRegularizer:(0,u.R9)(this.embeddingsRegularizer),activityRegularizer:(0,u.R9)(this.activityRegularizer),embeddingsConstraint:(0,s.uH)(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength};return Object.assign(e,super.getConfig()),e}}p.className="Embedding",n.JFn.registerClass(p)},50768:(e,t,a)=>{a.d(t,{Bm:()=>f,G2:()=>l,R9:()=>p,l1:()=>u,l2:()=>h});var n=a(71411),r=a(63222),s=a(39278);function i(e){if(null!=e&&"object"!=typeof e)throw Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${e}`)}class o extends n.JFn.Serializable{}class l extends o{constructor(e){super(),i(e),this.l1=null==e||null==e.l1?.01:e.l1,this.l2=null==e||null==e.l2?.01:e.l2,this.hasL1=0!==this.l1,this.hasL2=0!==this.l2}apply(e){return(0,n.DZQ)(()=>{let t=(0,n.Ul9)([1]);return this.hasL1&&(t=(0,n.WQq)(t,(0,n.czq)(n.lKK(this.l1,(0,n.tnl)(e))))),this.hasL2&&(t=(0,n.WQq)(t,(0,n.czq)(n.lKK(this.l2,r.Ew(e))))),n.tQQ(t,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(e,t){return new e({l1:t.l1,l2:t.l2})}}function u(e){return i(e),new l({l1:null!=e?e.l1:null,l2:0})}function h(e){return i(e),new l({l2:null!=e?e.l2:null,l1:0})}l.className="L1L2",n.JFn.registerClass(l);let d={l1l2:"L1L2"};function p(e){return(0,s.k4)(e)}function c(e,t={}){return(0,s.Xv)(e,n.JFn.SerializationMap.getMap().classNameMap,t,"regularizer")}function f(e){return null==e?null:"string"==typeof e?c({className:e in d?d[e]:e,config:{}}):e instanceof o?e:c(e)}},52039:(e,t,a)=>{a.d(t,{Fq:()=>r,T9:()=>o,jk:()=>i,no:()=>s,y1:()=>l});var n=a(91138);function r(e){return e===parseInt(e.toString(),10)}function s(e,t,a){null==t&&(t=0),null==a&&(a=e.length);let n=1;for(let r=t;r<a;++r)n*=e[r];return n}function i(e){if(0===e.length)return NaN;let t=1/0;for(let a=0;a<e.length;a++){let n=e[a];n<t&&(t=n)}return t}function o(e){if(0===e.length)return NaN;let t=-1/0;for(let a=0;a<e.length;a++){let n=e[a];n>t&&(t=n)}return t}function l(e,t){if(t<e)throw new n.Qp(`end (${t}) < begin (${e}) is forbidden.`);let a=[];for(let n=e;n<t;++n)a.push(n);return a}},53133:(e,t,a)=>{let n;a.d(t,{Ni:()=>s,VI:()=>i});var r=a(71411);function s(){return null==n&&(n=(0,r.Hs)().epsilon()),n}function i(){return"channelsLast"}},53959:(e,t,a)=>{a.d(t,{M:()=>function e(t,a){if(null==t)return null;if("string"==typeof t)return n.uc(t);if("number"==typeof t||"boolean"==typeof t)return t;if(t instanceof Array){let n=[],s=t.length;for(let i=0;i<s;++i){let s=t[i];r(a,i,s)?n.push(s):n.push(e(s,a))}return n}{let a={};for(let r of Object.keys(t)){let s=t[r],i=n.uc(r);("name"===r||"className"===r)&&"string"==typeof s?a[i]=s:a[i]=e(s,r)}return a}},w:()=>function e(t,a){if(null===t)return null;if("string"==typeof t)return n.Cb(t);if("number"==typeof t||"boolean"==typeof t)return t;if(t instanceof Array){let n=[],s=t.length;for(let i=0;i<s;++i){let s=t[i];r(a,i,s)?n.push(s):n.push(e(s,a))}return n}{let a={};for(let r of Object.keys(t)){let s=t[r];if("name"===r&&"string"==typeof s)a[r]=s;else{let t=n.Cb(r);a[t]=e(s,t)}}return a}}});var n=a(39278);function r(e,t,a){return("inboundNodes"===e||"outputLayers"===e||"inputLayers"===e)&&0===t&&"string"==typeof a}},56330:(e,t,a)=>{a.d(t,{m:()=>o,p:()=>l});var n=a(71411),r=a(30185),s=a(91138),i=a(15029);class o extends i.Wd{constructor(e){if(super({dtype:e.dtype,name:null!=e.name?e.name:(0,r.v)("input").toString()}),null==e.batchSize&&(e.batchSize=null),null==e.sparse&&(e.sparse=!1),this.trainable=!1,this.built=!0,this.sparse=e.sparse,null!=e.inputShape&&null!=e.batchInputShape)throw new s.Qp("Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.");let t=e.batchInputShape;if(null==t)if(null==e.inputShape)throw new s.Qp("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");else t=[e.batchSize].concat(e.inputShape);else if(null!=e.batchSize)throw new s.Qp("Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.");const a=e.dtype||"float32";this.batchInputShape=t,this.dtype=a,this.inputSpec=[{shape:t}];const n=new i.Ar(this.dtype,this.batchInputShape,this,[],{},this.name);n.nodeIndex=0,n.tensorIndex=0,new i.bP({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[n],outputTensors:[n],inputMasks:[null],outputMasks:[null],inputShapes:[t],outputShapes:[t]})}apply(e,t){throw new s.Qp(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}}function l(e){if(null==e.batchShape&&null==e.shape)throw Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(null!=e.batchShape&&null!=e.shape)throw new s.Qp("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let t=e.batchShape;null!=e.shape&&null==t&&(t=[null].concat(e.shape));let a=e.dtype;return null==a&&(a="float32"),new o({batchInputShape:t,name:e.name,dtype:a,sparse:e.sparse}).inboundNodes[0].outputTensors[0]}o.className="InputLayer",n.JFn.registerClass(o)},57038:(e,t,a)=>{a.d(t,{N:()=>i});var n=a(1394),r=a(42653),s=a(94867);class i{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=s.tT.DOWNLOAD;const t=(0,n.B)();this.outputShape=e,this.userCode=`
      ${r.G2}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}}},58952:(e,t,a)=>{a.d(t,{q:()=>h});var n=a(71411),r=a(23710),s=a(91138),i=a(15029);class o{constructor(e){this.seed=e}next(){if(void 0!==this.seed)return this.seed++}}o.className="RandomSeed";class l extends i.Wd{constructor(e){super(e),this.randomGenerator=new o(e.seed)}getConfig(){let e={seed:this.randomGenerator.seed};return Object.assign(e,super.getConfig()),e}}l.className="BaseRandomLayer";let u=new Set(["bilinear","nearest"]);class h extends l{constructor(e){super(e);const{factor:t,interpolation:a="bilinear"}=e;if(this.factor=t,Array.isArray(this.factor)&&2===this.factor.length)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else if(!Array.isArray(this.factor)&&this.factor>0)this.widthLower=-this.factor,this.widthUpper=this.factor;else throw new s.Qp(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);if(this.widthLower<-1||this.widthUpper<-1)throw new s.Qp(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new s.Qp(`factor cannot have upper bound less than lower bound.
        Got upper bound: ${this.widthUpper}.
        Got lower bound: ${this.widthLower}
      `);if(a)if(u.has(a))this.interpolation=a;else throw new s.Qp(`Invalid interpolation parameter: ${a} is not implemented`)}getConfig(){let e={factor:this.factor,interpolation:this.interpolation};return Object.assign(e,super.getConfig()),e}computeOutputShape(e){let t=(e=(0,r.U$)(e))[2];return[this.imgHeight,-1,t]}call(e,t){return(0,n.DZQ)(()=>{let t=(0,r.un)(e);this.imgHeight=t.shape[t.shape.length-3];let a=t.shape[t.shape.length-2];this.widthFactor=(0,n.YeY)([1],1+this.widthLower,1+this.widthUpper,"float32",this.randomGenerator.next());let s=this.widthFactor.dataSync()[0]*a;s=Math.round(s);let i=[this.imgHeight,s];switch(this.interpolation){case"bilinear":return n.Slp.resizeBilinear(e,i);case"nearest":return n.Slp.resizeNearestNeighbor(e,i);default:throw Error(`Interpolation is ${this.interpolation}
          but only ${[...u]} are supported`)}})}}h.className="RandomWidth",n.JFn.registerClass(h)},59785:(e,t,a)=>{a.d(t,{p:()=>o});var n=a(15029),r=a(71411),s=a(23710),i=a(63222);class o extends n.Wd{constructor(e){super(e),this.scale=e.scale,e.offset?this.offset=e.offset:this.offset=0}getConfig(){let e={scale:this.scale,offset:this.offset};return Object.assign(e,super.getConfig()),e}call(e,t){return(0,r.DZQ)(()=>("float32"!==(e=(0,s.un)(e)).dtype&&(e=i.wg(e,"float32")),(0,r.WQq)((0,r.lKK)(e,this.scale),this.offset)))}}o.className="Rescaling",r.JFn.registerClass(o)},60455:(e,t,a)=>{a.d(t,{c:()=>l});var n=a(15029),r=a(71411),s=a(23710),i=a(91138),o=a(63222);class l extends n.Wd{constructor(e){super(e),this.numTokens=e.numTokens,e.outputMode?this.outputMode=e.outputMode:this.outputMode="multiHot"}getConfig(){let e={numTokens:this.numTokens,outputMode:this.outputMode};return Object.assign(e,super.getConfig()),e}computeOutputShape(e){return null==(e=(0,s.U$)(e))?[this.numTokens]:("oneHot"===this.outputMode&&1!==e[e.length-1]?e.push(this.numTokens):e[e.length-1]=this.numTokens,e)}call(e,t){return(0,r.DZQ)(()=>{let a;if("int32"!==(e=(0,s.un)(e)).dtype&&(e=o.wg(e,"int32")),void 0!==t.countWeights){if("count"!==this.outputMode)throw new i.Qp(`countWeights is not used when outputMode !== count.
              Received countWeights=${t.countWeights}`);a=(0,s.un)(t.countWeights)}let n=(0,r.T9B)(e),l=(0,r.jkA)(e),u=(0,r.rhj)(this.numTokens,n).bufferSync().get(0),h=(0,r.DQN)(l,0).bufferSync().get(0);if(!(u&&h))throw new i.Qp(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);return function(e,t,a,n){let l,u=(0,s.un)(e);if("int32"!==u.dtype&&(u=o.wg(u,"int32")),"int"===t)return u;let h=u.shape;if(0===u.rank&&(u=(0,r.UG6)(u,-1)),"oneHot"===t&&1!==u.shape[u.shape.length-1]&&(u=(0,r.UG6)(u,-1)),u.rank>2)throw new i.Qp(`When outputMode is not int, maximum output rank is 2 Received outputMode ${t} and input shape ${h} which would result in output rank ${u.rank}.`);let d=["multiHot","oneHot"].includes(t),p=u;if(l=void 0!==n&&"count"===t?(0,r.aOp)(p,n,a,d):(0,r.aOp)(p,[],a,d),"tfIdf"!==t)return l;if(n)return(0,r.lKK)(l,n);throw new i.Qp("When outputMode is 'tfIdf', weights must be provided.")}(e,this.outputMode,this.numTokens,a)})}}l.className="CategoryEncoding",r.JFn.registerClass(l)},60699:(e,t,a)=>{a.d(t,{h8:()=>f,xd:()=>C,Ux:()=>v,bL:()=>w,KJ:()=>I,lz:()=>b,H4:()=>d,TO:()=>S,Gs:()=>k,sN:()=>c,iv:()=>N,rZ:()=>g,m9:()=>m,EE:()=>x,Lm:()=>y,_c:()=>p,Fe:()=>F,zo:()=>E});var n=a(71411),r=a(63222),s=a(88040),i=a(91138);let o=["fanIn","fanOut","fanAvg"],l=["normal","uniform","truncatedNormal"];var u=a(39278),h=a(52039);class d extends n.JFn.Serializable{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}}class p extends d{apply(e,t){return(0,n.Ul9)(e,t)}}p.className="Zeros",n.JFn.registerClass(p);class c extends d{apply(e,t){return(0,n.SaS)(e,t)}}c.className="Ones",n.JFn.registerClass(c);class f extends d{constructor(e){if(super(),"object"!=typeof e)throw new i.Qp(`Expected argument of type ConstantConfig but got ${e}`);if(void 0===e.value)throw new i.Qp(`config must have value set but got ${e}`);this.value=e.value}apply(e,t){return(0,n.DZQ)(()=>(0,n.lKK)((0,n.d_2)(this.value),(0,n.SaS)(e,t)))}getConfig(){return{value:this.value}}}f.className="Constant",n.JFn.registerClass(f);class m extends d{constructor(e){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=e.minval||this.DEFAULT_MINVAL,this.maxval=e.maxval||this.DEFAULT_MAXVAL,this.seed=e.seed}apply(e,t){return(0,n.YeY)(e,this.minval,this.maxval,t,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}}m.className="RandomUniform",n.JFn.registerClass(m);class g extends d{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if("float32"!==(t=t||"float32")&&"int32"!==t)throw new i.EH(`randomNormal does not support dType ${t}.`);return r.FE(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}}g.className="RandomNormal",n.JFn.registerClass(g);class x extends d{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if("float32"!==(t=t||"float32")&&"int32"!==t)throw new i.EH(`truncatedNormal does not support dType ${t}.`);return(0,n.efE)(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}}x.className="TruncatedNormal",n.JFn.registerClass(x);class b extends d{constructor(e){super(),this.gain=null!=e.gain?e.gain:1}apply(e,t){return(0,n.DZQ)(()=>{if(2===e.length&&e[0]===e[1])return(0,n.lKK)(this.gain,(0,n.y5U)(e[0]));throw new i.Qp("Identity matrix initializer can only be used for 2D square matrices.")})}getConfig(){return{gain:this.gain}}}b.className="Identity",n.JFn.registerClass(b);class y extends d{constructor(e){if(super(),e.scale<0)throw new i.Qp(`scale must be a positive float. Got: ${e.scale}`);this.scale=null==e.scale?1:e.scale,this.mode=null==e.mode?"fanIn":e.mode,function(e){(0,u.E6)(o,"FanMode",e)}(this.mode),this.distribution=null==e.distribution?"normal":e.distribution,function(e){(0,u.E6)(l,"Distribution",e)}(this.distribution),this.seed=e.seed}apply(e,t){let a=function(e,t="channelsLast"){let a,n;if((0,s.uM)(t),2===e.length)a=e[0],n=e[1];else if(-1!==[3,4,5].indexOf(e.length)){if("channelsFirst"===t){let t=(0,h.no)(e,2);a=e[1]*t,n=e[0]*t}else if("channelsLast"===t){let t=(0,h.no)(e,0,e.length-2);a=e[e.length-2]*t,n=e[e.length-1]*t}}else{let t=(0,h.no)(e);a=Math.sqrt(t),n=Math.sqrt(t)}return[a,n]}(e),r=a[0],o=a[1],l=this.scale;if("fanIn"===this.mode?l/=Math.max(1,r):"fanOut"===this.mode?l/=Math.max(1,o):l/=Math.max(1,(r+o)/2),"normal"===this.distribution){let a=Math.sqrt(l);if("float32"!==(t=t||"float32")&&"int32"!==t)throw new i.EH(`${this.getClassName()} does not support dType ${t}.`);return(0,n.efE)(e,0,a,t,this.seed)}{let a=Math.sqrt(3*l);return(0,n.YeY)(e,-a,a,t,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}}y.className="VarianceScaling",n.JFn.registerClass(y);class v extends y{constructor(e){super({scale:1,mode:"fanAvg",distribution:"uniform",seed:null==e?null:e.seed})}getClassName(){return y.className}}v.className="GlorotUniform",n.JFn.registerClass(v);class C extends y{constructor(e){super({scale:1,mode:"fanAvg",distribution:"normal",seed:null==e?null:e.seed})}getClassName(){return y.className}}C.className="GlorotNormal",n.JFn.registerClass(C);class w extends y{constructor(e){super({scale:2,mode:"fanIn",distribution:"normal",seed:null==e?null:e.seed})}getClassName(){return y.className}}w.className="HeNormal",n.JFn.registerClass(w);class I extends y{constructor(e){super({scale:2,mode:"fanIn",distribution:"uniform",seed:null==e?null:e.seed})}getClassName(){return y.className}}I.className="HeUniform",n.JFn.registerClass(I);class S extends y{constructor(e){super({scale:1,mode:"fanIn",distribution:"normal",seed:null==e?null:e.seed})}getClassName(){return y.className}}S.className="LeCunNormal",n.JFn.registerClass(S);class k extends y{constructor(e){super({scale:1,mode:"fanIn",distribution:"uniform",seed:null==e?null:e.seed})}getClassName(){return y.className}}k.className="LeCunUniform",n.JFn.registerClass(k);class N extends d{constructor(e){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=null==e.gain?this.DEFAULT_GAIN:e.gain,this.seed=e.seed}apply(e,t){return(0,n.DZQ)(()=>{if(e.length<2)throw new i.EH("Shape must be at least 2D.");if("int32"!==t&&"float32"!==t&&void 0!==t)throw TypeError(`Unsupported data type ${t}.`);let a=n.ZSL.sizeFromShape(e.slice(0,-1)),s=e[e.length-1],o=a*s;o>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${o}) elements: Slowness may result.`);let l=[Math.max(s,a),Math.min(s,a)],u=r.FE(l,0,1,t,this.seed),h=n.mPL.qr(u,!1),d=h[0],p=h[1].flatten().stridedSlice([0],[Math.min(s,a)*Math.min(s,a)],[Math.min(s,a)+1]);return d=(0,n.lKK)(d,p.sign()),a<s&&(d=d.transpose()),(0,n.lKK)((0,n.d_2)(this.gain),d.reshape(e))})}getConfig(){return{gain:this.gain,seed:this.seed}}}N.className="Orthogonal",n.JFn.registerClass(N);let T={constant:"Constant",glorotNormal:"GlorotNormal",glorotUniform:"GlorotUniform",heNormal:"HeNormal",heUniform:"HeUniform",identity:"Identity",leCunNormal:"LeCunNormal",leCunUniform:"LeCunUniform",ones:"Ones",orthogonal:"Orthogonal",randomNormal:"RandomNormal",randomUniform:"RandomUniform",truncatedNormal:"TruncatedNormal",varianceScaling:"VarianceScaling",zeros:"Zeros"};function $(e,t={}){return(0,u.Xv)(e,n.JFn.SerializationMap.getMap().classNameMap,t,"initializer")}function E(e){return(0,u.k4)(e)}function F(e){if("string"==typeof e){let t=e in T?T[e]:e;if("GlorotNormal"===t)return new C;{if("GlorotUniform"===t)return new v;if("HeNormal"===t)return new w;if("HeUniform"===t)return new I;if("LeCunNormal"===t)return new S;if("LeCunUniform"===t)return new k;let e={};return e.className=t,e.config={},$(e)}}return e instanceof d?e:$(e)}},61945:(e,t,a)=>{a.d(t,{O:()=>d,c:()=>c});var n=a(71411),r=a(65899),s=a(91138),i=a(80338),o=a(39278),l=a(90584);function u(e,t){let a,r;a=t.xs,r=t.ys,n.ZSL.assert(null!=a&&null!=r,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${t}`);let s=h("input",e.inputNames,a),i=h("output",e.outputNames,r),o=s[0].shape[0];n.ZSL.assert(s.length===e.inputs.length,()=>`LayersModel has ${e.inputs.length} inputs, but the dataset provides ${s.length} inputs.  (Expected input keys: ${JSON.stringify(e.inputNames)})`),n.ZSL.assert(i.length===e.outputs.length,()=>`LayersModel has ${e.outputs.length} outputs, but the dataset provides ${i.length} outputs.  (Expected output keys: ${JSON.stringify(e.outputNames)})`);for(let t=0;t<s.length;t++)n.ZSL.assert(s[t].shape[0]===o,()=>`Batch size mismatch: input ${e.inputNames[t]} has ${s[t].shape[0]}; expected  ${o} based on input ${e.inputNames[0]}.`);for(let t=0;t<i.length;t++)n.ZSL.assert(i[t].shape[0]===o,()=>`Batch size mismatch: output ${e.outputNames[t]} has ${i[t].shape[0]}; expected  ${o} based on input ${e.inputNames[0]}.`);return{xs:s,ys:i}}function h(e,t,a){if(a instanceof n.qYS)return[a];if(Array.isArray(a))return n.ZSL.assert(a.length===t.length,()=>`Received an array of ${a.length} Tensors, but expected ${t.length} to match the ${e} keys ${t}.`),a;{let n=[];for(let r of t){if(null==a[r])throw new s.Qp(`The feature data generated by the dataset lacks the required ${e} key '${r}'.`);n.push(a[r])}return n}}async function d(e,t,a){let h=null!=a.batchesPerEpoch;if(n.ZSL.assert(null!=e.optimizer,()=>"You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig)."),n.ZSL.assert(null!=a,()=>"For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call."),n.ZSL.assert(null!=a.epochs&&a.epochs>0&&Number.isInteger(a.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${a.epochs}`),n.ZSL.assert(!h||a.batchesPerEpoch>0&&Number.isInteger(a.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${a.batchesPerEpoch}`),n.ZSL.assert(null==a.validationSplit,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),e.isTraining)throw Error("Cannot start training because another fit() call is ongoing.");e.isTraining=!0;try{var d,c;let f,m,g,x,b=null!=a.validationData;if(b)if(p(a.validationData))n.ZSL.assert(null==a.validationBatches||a.validationBatches>0&&Number.isInteger(a.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${a.validationBatches}`);else{let e=function(e){if(3===e.length)throw new s.EH("Validation with sample weights is not implemented yet.");return{xs:e[0],ys:e[1]}}(a.validationData);m=e.xs,g=e.ys}let y=e.makeTrainFunction(),v=e.getDedupedMetricsNames();x=b?v.slice().concat(v.map(e=>"val_"+e)):v.slice();let C=(0,r.Eq)(a.callbacks,a.yieldEvery),w=null==a.verbose?1:a.verbose,{callbackList:I,history:S}=(0,r.dY)(C,w,a.epochs,null,null,(d=t,c=a,f=null,null!=c.batchesPerEpoch?f=c.batchesPerEpoch:Number.isFinite(d.size)&&(f=d.size),f),null,b,x);I.setModel(e),e.history=S,await I.onTrainBegin(),e.stopTraining_=!1;let k=null==a.initialEpoch?0:a.initialEpoch,N=await t.iterator();for(;k<a.epochs;){let r={};await I.onEpochBegin(k);let s=0,d=0;for(h||(N=await t.iterator());!h||s<a.batchesPerEpoch;){let t=await N.next();if(h&&t.done){console.warn(`You provided \`batchesPerEpoch\` as ${a.batchesPerEpoch}, but your dataset iterator ran out of data after ${s} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, ${a.batchesPerEpoch*a.epochs} batches). You may need to use the repeat() function when building your dataset.`);break}if(null!=t.value){let{xs:r,ys:o}=u(e,t.value),h={};h.batch=d,h.size=r[0].shape[0],await I.onBatchBegin(d,h);let p=[];if(null!=a.classWeight){let t=(0,l.zO)(a.classWeight,e.outputNames);for(let e=0;e<t.length;++e)p.push(await (0,l.tP)(o[e],null,t[e]))}let c=r.concat(o).concat(p),f=y(c);n.ASo(c);for(let e=0;e<v.length;++e){let t=v[e],a=f[e];h[t]=a,n.aCs(a)}await I.onBatchEnd(d,h),(0,i.i)(h),d++,s++}if(h?s>=a.batchesPerEpoch:t.done){if(b){let t;t=p(a.validationData)?(0,o.st)(await e.evaluateDataset(a.validationData,{batches:a.validationBatches})):(0,o.st)(e.evaluate(m,g,{batchSize:null==a.validationBatchSize?32:a.validationBatchSize,verbose:0}));for(let a=0;a<e.metricsNames.length;++a)r[`val_${e.metricsNames[a]}`]=t[a]}break}if(e.stopTraining_)break}if(await I.onEpochEnd(k,r),k++,e.stopTraining_)break}return await I.onTrainEnd(),await e.history.syncData(),e.history}finally{e.isTraining=!1}}function p(e){return"function"==typeof e.iterator}async function c(e,t,a){let r=null!=(a=a||{}).batches,i=e.testFunction,l=[];if(a.verbose>0)throw new s.EH("Verbose mode is not implemented yet.");n.ZSL.assert(!r||a.batches>0&&Number.isInteger(a.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(a.batches)}`);let h="function"==typeof t.next?t:await t.iterator(),d=0,p=0;for(;!r||p<a.batches;){let t=await h.next();if(l=n.DZQ(()=>{if(t.value){let{xs:a,ys:r}=u(e,t.value),s=a.concat(r),o=n.DZQ(()=>i(s));if(n.ASo(s),0===p)for(let e=0;e<o.length;++e)l.push((0,n.d_2)(0));let h=s[0].shape[0];for(let e=0;e<o.length;++e){let t=o[e],a=l[e];l[e]=n.DZQ(()=>n.WQq(l[e],n.lKK(h,t))),p>0&&n.ASo(a)}n.ASo(o),d+=h,++p}return l}),t.done){r&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${a.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let e=0;e<l.length;++e){let t=l[e];l[e]=n.y4m(l[e],d),n.ASo(t)}return(0,o.wL)(l)}},63222:(e,t,a)=>{a.d(t,{Bq:()=>d,Dh:()=>c,EZ:()=>T,Ew:()=>w,FE:()=>y,KK:()=>$,Ls:()=>E,Om:()=>v,PS:()=>p,Pq:()=>k,UG:()=>u,Vs:()=>b,aY:()=>N,kg:()=>C,ly:()=>x,ni:()=>S,r0:()=>m,u1:()=>g,ux:()=>h,wg:()=>l});var n=a(71411),r=a(88040),s=a(91138),i=a(52039),o=a(53133);function l(e,t){return n.wgE(e,t)}function u(e,t=-1){let a=e.shape.slice();return t<0&&(t=a.length+t+1),a.splice(t,0,1),n.tQQ(e,a)}function h(e,t){return(0,n.DZQ)(()=>{if(2!==e.shape.length)throw new s.Qp(`repeat() expects a rank-2 tensor, but received a rank-${e.shape.length} tensor.`);return b(u(e,1),[1,t,1])})}function d(e){let t=[i.no(e.shape)];return n.tQQ(e,t)}function p(e){if(e.rank<=1)throw new s.Qp(`batchFlatten requires a minimum rank of 2. Got rank: ${e.rank}.`);let t=[e.shape[0],i.no(e.shape,1)];return n.tQQ(e,t)}function c(e,t,a){return(0,n.DZQ)(()=>{switch(e.rank){case 1:return n.Q$M(e,t,a);case 2:return n.zAd(e,[t,0],[a,e.shape[1]]);case 3:return n.wck(e,[t,0,0],[a,e.shape[1],e.shape[2]]);case 4:return n.R0O(e,[t,0,0,0],[a,e.shape[1],e.shape[2],e.shape[3]]);case 5:return n.dik(e,[t,0,0,0,0],[a,e.shape[1],e.shape[2],e.shape[3],e.shape[4]]);case 6:return n.dik(e,[t,0,0,0,0,0],[a,e.shape[1],e.shape[2],e.shape[3],e.shape[4],e.shape[5]]);default:throw new s.Qp(`sliceAlongFirstAxis() received an unsupported tensor rank: ${e.rank}`)}})}function f(e,t,a){return(0,n.DZQ)(()=>{switch(e.rank){case 1:return n.Q$M(e,t,a);case 2:return n.zAd(e,[0,t],[e.shape[0],a]);case 3:return n.wck(e,[0,0,t],[e.shape[0],e.shape[1],a]);case 4:return n.R0O(e,[0,0,0,t],[e.shape[0],e.shape[1],e.shape[2],a]);default:throw new s.Qp(`sliceAlongLastAxis() received an unsupported tensor rank: ${e.rank}`)}})}function m(e,t,a,r){return(0,n.DZQ)(()=>{switch(e.rank){case 1:return n.Q$M(e,t,a);case 2:switch(r){case 1:return c(e,t,a);case 2:return f(e,t,a);default:throw new s.Qp(`The axis is not within the rank of the tensor ${r}`)}case 3:switch(r){case 1:return c(e,t,a);case 2:return n.wck(e,[0,t,0],[e.shape[0],a,e.shape[2]]);case 3:return f(e,t,a);default:throw new s.Qp(`The axis is not within the rank of the tensor ${r}`)}case 4:switch(r){case 1:return c(e,t,a);case 2:return n.R0O(e,[0,t,0,0],[e.shape[0],a,e.shape[2],e.shape[3]]);case 3:return n.R0O(e,[0,0,t,0],[e.shape[0],e.shape[1],a,e.shape[3]]);case 4:return f(e,t,a);default:throw new s.Qp(`The axis is not within the rank of the tensor ${r}`)}default:throw new s.Qp(`sliceAlongLastAxis() received an unsupported tensor rank: ${e.rank}`)}})}function g(e,t=-1){let a;return t<0&&(t=0!==(a=e[0].rank)?a:0),t===e[0].rank&&(t=-1),n.xWs(e,t)}function x(e,t){switch(e.rank){case 1:return n.I1m([e,t]);case 2:return n.RPU([e,t],0);case 3:return n.O5O([e,t],0);case 4:return n.P1l([e,t],0);default:throw new s.Qp(`concatAlongFirstAxis() received an unsupported tensor rank: ${e.rank}`)}}function b(e,t){if(Array.isArray(t)||(t=[t]),e.rank!==t.length)throw new s.Qp(`The length of input n (${t.length}) does not match the number of dimensions in input x (${e.rank})`);return n.Vsq(e,t)}function y(e,t=0,a=1,r,s){return n.FE$(e,t,a,r,s)}function v(e,t,a,r){if(e.rank<2||t.rank<2)throw new s.EH(`dot requires both inputs to be rank >= 2 but got x shape = ${e.shape} and y shape = ${t.shape}`);if(t.rank>=3&&e.shape.slice(-1)[0]!==t.shape.slice(-2)[0])throw new s.EH(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${e.shape} and  y shape = ${t.shape}`);if(2===e.rank&&2===t.rank)return n.cZk.matMul({a:e,b:t,transposeA:!1,transposeB:!1,bias:r?I(e.rank,r,(0,o.VI)()):null,activation:a});{let s=e.shape.slice(),i=s.pop();e=n.tQQ(e,[-1,i]);let l=t.shape.slice(),u=l.pop(),h=l.pop(),d=[...l,u],p=Array.from({length:t.rank},(e,a)=>0===a?t.rank-2:a<=t.rank-2?a-1:a);t=n.tQQ(n.mgz(t,p),[h,-1]);let c=[...s,...d];return n.tQQ(n.cZk.matMul({a:e,b:t,transposeA:!1,transposeB:!1,bias:r?I(e.rank,r,(0,o.VI)()):null,activation:a}),c)}}function C(e,t,a){return(0,n.DZQ)(()=>(t=Array.isArray(t)?(0,n.tGX)(t,"int32"):n.wgE(t,"int32"),n.kgh(e,t,a)))}function w(e){return n.lKK(e,e)}function I(e,t,a){let r=t.shape;if(1!==t.rank&&t.rank!==e)throw new s.Qp(`Unexpected bias dimensions: ${t.rank}; expected it to be 1 or ${e}`);if(5===e){if("channelsFirst"===a)if(1===r.length)return n.tQQ(t,[1,r[0],1,1,1]);else return n.tQQ(t,[1,r[3],r[0],r[1],r[2]]);else if("channelsLast"===a)if(1===r.length)return n.tQQ(t,[1,1,1,1,r[0]]);else return n.tQQ(t,[1].concat(r))}else if(4===e){if("channelsFirst"===a)if(1===r.length)return n.tQQ(t,[1,r[0],1,1]);else return n.tQQ(t,[1,r[2],r[0],r[1]]);else if("channelsLast"===a)if(1===r.length)return n.tQQ(t,[1,1,1,r[0]]);else return n.tQQ(t,[1].concat(r))}else if(3===e){if("channelsFirst"===a)if(1===r.length)return n.tQQ(t,[1,r[0],1]);else return n.tQQ(t,[1,r[1],r[0]]);else if("channelsLast"===a)if(1===r.length)return n.tQQ(t,[1,1,r[0]]);else return n.tQQ(t,[1].concat(r))}else if(e<3)return t;throw new s.Qp(`Unsupported input rank by biasAdd: ${t.rank}`)}function S(e,t,a){return(0,n.DZQ)(()=>(null==a&&(a=(0,o.VI)()),(0,r.uM)(a),n.WQq(e,I(e.rank,t,a))))}function k(e,t=1){if(1!==t)throw new s.EH(`Support for alpha values other than 1 (${t}) is not implemented yet.`);return n.Pqc(e)}function N(e){return(0,n.DZQ)(()=>n.y4m(e,n.WQq(n.tnl(e),1)))}function T(e,t,a,r){return(0,n.DZQ)(()=>n.EZY(e,t,a,r))}function $(e){return(0,n.DZQ)(()=>{let t=n.WQq(.5,n.lKK(.2,e));return n.zQh(t,0,1)})}function E(e,t,a=!1){return a?e():t()}},63440:(e,t,a)=>{a.d(t,{n:()=>l});var n=a(71411),r=a(25810),s=a(27793),i=a(94867),o=a(69123);class l{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];const t=(0,n._K2)().getNumber("WEBGL_VERSION");if(null!=e?(this.gl=e,(0,r.lj)(t,e)):this.gl=(0,r.bU)(t),e=this.gl,2===(0,n._K2)().getNumber("WEBGL_VERSION")){const t=e;this.createVertexArray=()=>o.callAndCheck(t,()=>t.createVertexArray()),this.bindVertexArray=e=>o.callAndCheck(t,()=>t.bindVertexArray(e)),this.deleteVertexArray=e=>o.callAndCheck(t,()=>t.deleteVertexArray(e)),this.getVertexArray=()=>o.callAndCheck(t,()=>t.getParameter(t.VERTEX_ARRAY_BINDING))}else if(null!=e){const t=e.getExtension("OES_vertex_array_object");if(null==t)throw Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>o.callAndCheck(e,()=>t.createVertexArrayOES()),this.bindVertexArray=a=>o.callAndCheck(e,()=>t.bindVertexArrayOES(a)),this.deleteVertexArray=a=>o.callAndCheck(e,()=>t.deleteVertexArrayOES(a)),this.getVertexArray=()=>o.callAndCheck(e,()=>e.getParameter(t.VERTEX_ARRAY_BINDING_OES))}let a="WEBGL_color_buffer_float";const l="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),1===(0,n._K2)().getNumber("WEBGL_VERSION")){const e="OES_texture_half_float";if(this.textureFloatExtension=o.getExtensionOrThrow(this.gl,"OES_texture_float"),o.hasExtension(this.gl,e))this.textureHalfFloatExtension=o.getExtensionOrThrow(this.gl,e);else if((0,n._K2)().get("WEBGL_FORCE_F16_TEXTURES"))throw Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(a),o.hasExtension(this.gl,l))this.colorBufferHalfFloatExtension=o.getExtensionOrThrow(this.gl,l);else if((0,n._K2)().get("WEBGL_FORCE_F16_TEXTURES"))throw Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(a="EXT_color_buffer_float",o.hasExtension(this.gl,a))this.colorBufferFloatExtension=this.gl.getExtension(a);else if(o.hasExtension(this.gl,l))this.colorBufferHalfFloatExtension=this.gl.getExtension(l);else throw Error("GL context does not support color renderable floats");this.vertexBuffer=s.createVertexBuffer(this.gl),this.indexBuffer=s.createIndexBuffer(this.gl),this.framebuffer=o.createFramebuffer(this.gl),this.textureConfig=i.EZ(this.gl,this.textureHalfFloatExtension)}get debug(){return(0,n._K2)().getBool("DEBUG")}dispose(){if(this.disposed)return;null!=this.program&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),null!=this.outputTexture&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;o.callAndCheck(e,()=>e.finish()),o.callAndCheck(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),o.callAndCheck(e,()=>e.deleteFramebuffer(this.framebuffer)),o.callAndCheck(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),o.callAndCheck(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),o.callAndCheck(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),s.createFloat32MatrixTexture(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),s.createFloat16MatrixTexture(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),s.createUnsignedBytesMatrixTexture(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),s.uploadPixelDataToTexture(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,a,n){this.throwIfDisposed(),s.uploadDenseMatrixToTexture(this.gl,e,t,a,n,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),s.createFloat16PackedMatrixTexture(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),s.createPackedMatrixTexture(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(o.unbindColorTextureFromFramebuffer(this.gl,this.framebuffer),this.outputTexture=null),o.callAndCheck(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,a){return this.downloadMatrixDriver(e,()=>s.downloadByteEncodedFloatMatrixFromOutputTexture(this.gl,t,a,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,a,n,r,i){return s.downloadPackedMatrixFromBuffer(this.gl,e,t,a,n,r,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return s.downloadFloat32MatrixFromBuffer(this.gl,e,t)}createBufferFromTexture(e,t,a){this.bindTextureToFrameBuffer(e);let n=s.createBufferFromOutputTexture(this.gl,t,a,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,a;if((0,n._K2)().getBool("WEBGL_FENCE_API_ENABLED")){let n=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),a=()=>{let t=e.clientWaitSync(n,0,0);return t===e.ALREADY_SIGNALED||t===e.CONDITION_SATISFIED},t=n}else(0,n._K2)().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),a=()=>this.isQueryAvailable(t,(0,n._K2)().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):a=()=>!0;return{query:t,isFencePassed:a}}downloadMatrixFromPackedTexture(e,t,a){return this.downloadMatrixDriver(e,()=>s.downloadMatrixFromPackedOutputTexture(this.gl,t,a))}createProgram(e){this.throwIfDisposed();let t=this.gl;null==this.vertexShader&&(this.vertexShader=s.createVertexShader(t));let a=o.createProgram(t);o.callAndCheck(t,()=>t.attachShader(a,this.vertexShader)),o.callAndCheck(t,()=>t.attachShader(a,e)),o.linkProgram(t,a);let n=Object.assign(a,{vao:this.createVertexArray()});return this.debug&&o.validateProgram(t,n),n}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;o.callAndCheck(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),s.bindVertexProgramAttributeStreams(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),null!=e&&(o.callAndCheck(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,null!=this.program&&this.debug&&o.validateProgram(this.gl,this.program),o.callAndCheck(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,a=!0){return(this.throwIfDisposed(),a)?o.getProgramUniformLocationOrThrow(this.gl,e,t):o.getProgramUniformLocation(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),o.callAndCheck(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,a){this.throwIfDisposed(),this.throwIfNoProgram(),o.bindTextureToProgramUniformSampler(this.gl,e,t,a)}setOutputMatrixTexture(e,t,a){this.setOutputMatrixTextureDriver(e,a,t)}setOutputPackedMatrixTexture(e,t,a){this.throwIfDisposed();let[n,r]=i.NO(t,a);this.setOutputMatrixTextureDriver(e,n,r)}setOutputMatrixWriteRegion(e,t,a,n){this.setOutputMatrixWriteRegionDriver(a,e,n,t)}setOutputPackedMatrixWriteRegion(e,t,a,n){throw Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){null!=this.program&&o.validateProgram(this.gl,this.program),o.validateFramebuffer(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;this.debug&&(console.assert(this.getVertexArray()===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()),o.callAndCheck(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),o.callAndCheck(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return null==this.disjointQueryTimerExtension&&(this.disjointQueryTimerExtension=o.getExtensionOrThrow(this.gl,2===(0,n._K2)().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(2===(0,n._K2)().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")){let e=this.gl,t=this.getQueryTimerExtensionWebGL2(),a=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,a),a}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if(2===(0,n._K2)().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")){let e=this.gl,t=this.getQueryTimerExtensionWebGL2();e.endQuery(t.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await n.ZSL.repeatedTry(()=>this.disposed||this.isQueryAvailable(e,(0,n._K2)().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,(0,n._K2)().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(0===t)return null;if(2===t){let t=this.gl;return t.getQueryParameter(e,t.QUERY_RESULT)/1e6}{let t=this.getQueryTimerExtensionWebGL1();return t.getQueryObjectEXT(e,t.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(0===t)return!0;if(2===t){let t=this.gl,a=this.getQueryTimerExtensionWebGL2(),n=t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE);return null==this.disjoint&&(this.disjoint=this.gl.getParameter(a.GPU_DISJOINT_EXT)),n&&!this.disjoint}{let t=this.getQueryTimerExtensionWebGL1(),a=t.getQueryObjectEXT(e,t.QUERY_RESULT_AVAILABLE_EXT);return null==this.disjoint&&(this.disjoint=this.gl.getParameter(t.GPU_DISJOINT_EXT)),a&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=function(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}(this.itemsToPoll.map(e=>e.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:e}=this.itemsToPoll[t];e()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){let a;this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1||("setTimeoutCustom"in(0,n._K2)().platform&&(a=(0,n._K2)().platform.setTimeoutCustom.bind((0,n._K2)().platform)),n.ZSL.repeatedTry(()=>(this.pollItems(),0===this.itemsToPoll.length),()=>0,null,a))}bindTextureToFrameBuffer(e){this.throwIfDisposed(),o.bindColorTextureToFramebuffer(this.gl,e,this.framebuffer),this.debug&&o.validateFramebuffer(this.gl)}unbindTextureToFrameBuffer(){null!=this.outputTexture?(o.bindColorTextureToFramebuffer(this.gl,this.outputTexture,this.framebuffer),this.debug&&o.validateFramebuffer(this.gl)):o.unbindColorTextureFromFramebuffer(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let a=t();return this.unbindTextureToFrameBuffer(),a}setOutputMatrixTextureDriver(e,t,a){this.throwIfDisposed();let n=this.gl;o.bindColorTextureToFramebuffer(n,e,this.framebuffer),this.debug&&o.validateFramebuffer(n),this.outputTexture=e,o.callAndCheck(n,()=>n.viewport(0,0,t,a)),o.callAndCheck(n,()=>n.scissor(0,0,t,a))}setOutputMatrixWriteRegionDriver(e,t,a,n){this.throwIfDisposed(),o.callAndCheck(this.gl,()=>this.gl.scissor(e,t,a,n))}throwIfDisposed(){if(this.disposed)throw Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(null==this.program)throw Error("No GPU program is currently set.")}}},64082:(e,t,a)=>{a.d(t,{o:()=>r});var n=a(9081);function r(e,t,a,i=console.log){var o;let l,u=function(e){let t=!0,a=[],n=[];for(let t in e.nodesByDepth)a.push(e.nodesByDepth[t]);for(let e of a){if(e.length>1||1===e.length&&e[0].inboundLayers.length>1){t=!1;break}n.push(...e)}if(t)for(let a of e.layers){let e=!1;for(let r of a.inboundNodes)if(-1!==n.indexOf(r))if(e){t=!1;break}else e=!0;if(!t)break}return t}(e),h=["Layer (type)","Input Shape","Output shape","Param #"];if(u?(t=t||90,a=a||[.32,.61,.89,1]):(t=t||115,a=a||[.24,.48,.7,.8,1]),a[a.length-1]<=1&&(a=a.map(e=>Math.floor(t*e))),!u)for(let t in h.push("Receives inputs"),l=[],e.nodesByDepth)l.push(...e.nodesByDepth[t]);i("_".repeat(t)),s(h,a,i),i("=".repeat(t));let d=e.layers;for(let e=0;e<d.length;++e)u?function(e,t,a){let n,r;try{r=e.inboundNodes.map(e=>JSON.stringify(e.inputShapes)).join(",")}catch(e){r="multiple"}try{n=JSON.stringify(e.outputShape)}catch(e){n="multiple"}let i=e.name,o=e.getClassName();s([`${i} (${o})`,r,n,e.countParams().toString()],t,a)}(d[e],a,i):function(e,t,a,n){let r,i;try{i=e.inboundNodes.map(e=>JSON.stringify(e.inputShapes)).join(",")}catch(e){i="multiple"}try{r=JSON.stringify(e.outputShape)}catch(e){r="multiple"}let o=[];for(let t of e.inboundNodes)if(null==a||!(a.length>0)||-1!==a.indexOf(t))for(let e=0;e<t.inboundLayers.length;++e){let a=t.inboundLayers[e].name,n=t.nodeIndices[e],r=t.tensorIndices[e];o.push(`${a}[${n}][${r}]`)}let l=e.name,u=e.getClassName(),h=0===o.length?"":o[0];s([`${l} (${u})`,i,r,e.countParams().toString(),h],t,n);for(let e=1;e<o.length;++e)s(["","","","",o[e]],t,n)}(d[e],a,l,i),i((e===d.length-1?"=":"_").repeat(t));e.checkTrainableWeightsConsistency();let p=null!=(o=e).collectedTrainableWeights?(0,n.Y)(o.collectedTrainableWeights):(0,n.Y)(o.trainableWeights),c=(0,n.Y)(e.nonTrainableWeights);i(`Total params: ${p+c}`),i(`Trainable params: ${p}`),i(`Non-trainable params: ${c}`),i("_".repeat(t))}function s(e,t,a=console.log){let n="";for(let a=0;a<e.length;++a)a>0&&(n=n.slice(0,n.length-1)+" "),n+=e[a],n=n.slice(0,t[a]),n+=" ".repeat(t[a]-n.length);a(n)}},65899:(e,t,a)=>{a.d(t,{BZ:()=>p,Eq:()=>f,H7:()=>c,J5:()=>u,dY:()=>g,g:()=>h,t6:()=>m});var n,r,s=a(71411),i=a(91138),o=a(80338),l=a(39278);(n=r||(r={}))[n.SILENT=0]="SILENT",n[n.VERBOSE=1]="VERBOSE";class u{constructor(){this.validationData=null}setParams(e){this.params=e}async onEpochBegin(e,t){}async onEpochEnd(e,t){}async onBatchBegin(e,t){}async onBatchEnd(e,t){}async onTrainBegin(e){}async onTrainEnd(e){}setModel(e){}}class h{constructor(e,t=10){null==e&&(e=[]),this.callbacks=e,this.queueLength=t}append(e){this.callbacks.push(e)}setParams(e){for(let t of this.callbacks)t.setParams(e)}setModel(e){for(let t of this.callbacks)t.setModel(e)}async onEpochBegin(e,t){for(let a of(null==t&&(t={}),this.callbacks))await a.onEpochBegin(e,t)}async onEpochEnd(e,t){for(let a of(null==t&&(t={}),this.callbacks))await a.onEpochEnd(e,t)}async onBatchBegin(e,t){for(let a of(null==t&&(t={}),this.callbacks))await a.onBatchBegin(e,t)}async onBatchEnd(e,t){for(let a of(null==t&&(t={}),this.callbacks))await a.onBatchEnd(e,t)}async onTrainBegin(e){for(let t of(null==e&&(e={}),this.callbacks))await t.onTrainBegin(e)}async onTrainEnd(e){for(let t of(null==e&&(e={}),this.callbacks))await t.onTrainEnd(e)}}class d extends u{constructor(){super()}async onEpochBegin(e){this.seen=0,this.totals={}}async onBatchEnd(e,t){null==t&&(t={});let a=null==t.size?0:t.size;for(let e in this.seen+=a,t){let n=t[e];if("number"==typeof n)this.totals.hasOwnProperty(e)||(this.totals[e]=0),this.totals[e]=this.totals[e]+n*a;else{let t;e in this.totals?t=this.totals[e]:this.totals[e]=0;let r=(0,s.DZQ)(()=>(0,s.WQq)(this.totals[e],(0,s.lKK)(n,a)));this.totals[e]=r,null!=t&&t.dispose()}}}async onEpochEnd(e,t){if(null!=t)for(let e of this.params.metrics)null!=this.totals[e]&&("number"==typeof this.totals[e]?t[e]=this.totals[e]/this.seen:(0,s.DZQ)(()=>{let a=(0,s.lKK)((0,s.y4m)(1,this.seen),this.totals[e]);t[e]=a,this.totals[e].dispose(),(0,s.aCs)(t[e])}))}}class p extends u{async onTrainBegin(e){this.epoch=[],this.history={}}async onEpochEnd(e,t){for(let a in null==t&&(t={}),this.epoch.push(e),t)null==this.history[a]&&(this.history[a]=[]),this.history[a].push(t[a])}async syncData(){let e=[],t=[],a=[];for(let n in this.history){let r=this.history[n];for(let s=0;s<r.length;++s)if("number"!=typeof r[s]){let i=r[s];e.push(i.data()),t.push(n),a.push(s)}}let n=await Promise.all(e);for(let e=0;e<n.length;++e)this.history[t[e]][a[e]].dispose(),this.history[t[e]][a[e]]=n[e][0]}}class c extends u{constructor(e,t){if(super(),this.currentEpoch=0,this.nowFunc=e.nowFunc,this.nextFrameFunc=e.nextFrameFunc||s.dA1,this.yieldEvery=t||"auto","auto"===this.yieldEvery&&(this.yieldEvery=125),"never"===this.yieldEvery&&null!=e.onYield)throw Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");s.ZSL.isNumber(this.yieldEvery)&&(this.maybeWait=l.sg(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=e.onTrainBegin,this.trainEnd=e.onTrainEnd,this.epochBegin=e.onEpochBegin,this.epochEnd=e.onEpochEnd,this.batchBegin=e.onBatchBegin,this.batchEnd=e.onBatchEnd,this.yield=e.onYield}async maybeWait(e,t,a){let n=[];null!=this.yield&&(await (0,o.I)(a),n.push(this.yield(e,t,a))),n.push(this.nextFrameFunc()),await Promise.all(n)}async onEpochBegin(e,t){this.currentEpoch=e,null!=this.epochBegin&&(await (0,o.I)(t),await this.epochBegin(e,t))}async onEpochEnd(e,t){let a=[];null!=this.epochEnd&&(await (0,o.I)(t),a.push(this.epochEnd(e,t))),"epoch"===this.yieldEvery&&a.push(this.nextFrameFunc()),await Promise.all(a)}async onBatchBegin(e,t){null!=this.batchBegin&&(await (0,o.I)(t),await this.batchBegin(e,t))}async onBatchEnd(e,t){let a=[];null!=this.batchEnd&&(await (0,o.I)(t),a.push(this.batchEnd(e,t))),"batch"===this.yieldEvery?a.push(this.nextFrameFunc()):s.ZSL.isNumber(this.yieldEvery)&&a.push(this.maybeWait(this.currentEpoch,e,t)),await Promise.all(a)}async onTrainBegin(e){null!=this.trainBegin&&(await (0,o.I)(e),await this.trainBegin(e))}async onTrainEnd(e){null!=this.trainEnd&&(await (0,o.I)(e),await this.trainEnd(e))}}function f(e,t){return(null==e&&(e={}),e instanceof u)?[e]:Array.isArray(e)&&e[0]instanceof u?e:l.st(e).map(e=>new c(e,t))}class m{static registerCallbackConstructor(e,t){s.ZSL.assert(e>=0&&Number.isInteger(e),()=>`Verbosity level is expected to be an integer >= 0, but got ${e}`),m.checkForDuplicate(t),null==m.constructors[e]&&(m.constructors[e]=[]),m.constructors[e].push(t)}static checkForDuplicate(e){for(let t in m.constructors)m.constructors[+t].forEach(t=>{if(t===e)throw new i.Qp("Duplicate callback constructor.")})}static clear(){m.constructors={}}static createCallbacks(e){let t=[];for(let a in m.constructors){let n=+a;e>=n&&t.push(...m.constructors[n])}return t.map(e=>new e)}}function g(e,t,a,n,r,s,i,o,l){let u=new p,c=[new d,...m.createCallbacks(t)];null!=e&&c.push(...e),c.push(u);let f=new h(c);return f.setParams({epochs:a,initialEpoch:n,samples:r,steps:s,batchSize:i,verbose:t,doValidation:o,metrics:l}),{callbackList:f,history:u}}m.constructors={}},67159:(e,t,a)=>{a.d(t,{EY:()=>s,To:()=>n,bb:()=>i,ft:()=>r,r$:()=>o});let n=["channelsFirst","channelsLast"],r=["nearest","bilinear"],s=["valid","same","causal"],i=["max","avg"],o=["sum","mul","concat","ave"]},68085:(e,t,a)=>{a.d(t,{K:()=>i});var n=a(71411),r=a(53133),s=a(91138);function i(e){let t={Adagrad:()=>n.BaG.adagrad(.01),Adadelta:()=>n.BaG.adadelta(1,.95,(0,r.Ni)()),Adam:()=>n.BaG.adam(.001,.9,.999,(0,r.Ni)()),Adamax:()=>n.BaG.adamax(.002,.9,.999,(0,r.Ni)(),0),RMSProp:()=>n.BaG.rmsprop(.001,.9,0,(0,r.Ni)()),SGD:()=>n.BaG.sgd(.01)};if(t.adagrad=t.Adagrad,t.adadelta=t.Adadelta,t.adam=t.Adam,t.adamax=t.Adamax,t.rmsprop=t.RMSProp,t.sgd=t.SGD,e in t)return t[e]();throw new s.Qp(`Unknown Optimizer ${e}`)}},69123:(e,t,a)=>{let n,r;a.r(t),a.d(t,{assertNotComplex:()=>ee,bindCanvasToFramebuffer:()=>A,bindColorTextureToFramebuffer:()=>R,bindTextureToProgramUniformSampler:()=>F,bindTextureUnit:()=>N,bindVertexBufferToProgramAttribute:()=>k,callAndCheck:()=>l,canBeRepresented:()=>u,createFragmentShader:()=>c,createFramebuffer:()=>S,createProgram:()=>g,createStaticIndexBuffer:()=>v,createStaticVertexBuffer:()=>y,createTexture:()=>w,createVertexShader:()=>p,getBatchDim:()=>M,getExtensionOrThrow:()=>d,getFramebufferErrorMessage:()=>O,getMaxTexturesInShader:()=>Q,getNumChannels:()=>C,getProgramUniformLocation:()=>E,getProgramUniformLocationOrThrow:()=>$,getRowsCols:()=>z,getShapeAs3D:()=>W,getTextureShapeFromLogicalShape:()=>B,getWebGLDisjointQueryTimerVersion:()=>H,getWebGLErrorMessage:()=>h,getWebGLMaxTextureSize:()=>U,hasExtension:()=>K,isCapableOfRenderingToFloatTexture:()=>X,isDownloadFloatTextureEnabled:()=>q,isReshapeFree:()=>V,isWebGLFenceEnabled:()=>Y,isWebGLVersionEnabled:()=>j,linkProgram:()=>x,logShaderSourceAndInfoLog:()=>m,resetMaxTextureSize:()=>G,resetMaxTexturesInShader:()=>Z,unbindColorTextureFromFramebuffer:()=>D,unbindTextureUnit:()=>T,validateFramebuffer:()=>L,validateProgram:()=>b,validateTextureSize:()=>I});var s=a(71411),i=a(25810),o=a(94867);function l(e,t){let a=t();return(0,s._K2)().getBool("DEBUG")&&function(e){let t=e.getError();if(t!==e.NO_ERROR)throw Error("WebGL Error: "+h(e,t))}(e),a}function u(e){return!!((0,s._K2)().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||0===e||596e-10<Math.abs(e)&&65504>Math.abs(e))}function h(e,t){switch(t){case e.NO_ERROR:return"NO_ERROR";case e.INVALID_ENUM:return"INVALID_ENUM";case e.INVALID_VALUE:return"INVALID_VALUE";case e.INVALID_OPERATION:return"INVALID_OPERATION";case e.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case e.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case e.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function d(e,t){return _(e,()=>e.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function p(e,t){let a=_(e,()=>e.createShader(e.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(l(e,()=>e.shaderSource(a,t)),l(e,()=>e.compileShader(a)),!1===e.getShaderParameter(a,e.COMPILE_STATUS))throw console.log(e.getShaderInfoLog(a)),Error("Failed to compile vertex shader.");return a}function c(e,t){let a=_(e,()=>e.createShader(e.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(l(e,()=>e.shaderSource(a,t)),l(e,()=>e.compileShader(a)),(0,s._K2)().get("ENGINE_COMPILE_ONLY"))return a;if(!1===e.getShaderParameter(a,e.COMPILE_STATUS))throw m(t,e.getShaderInfoLog(a)),Error("Failed to compile fragment shader.");return a}let f=/ERROR: [0-9]+:([0-9]+):/g;function m(e,t){let a=f.exec(t);if(null==a){console.log(`Couldn't parse line number in error: ${t}`),console.log(e);return}let n=+a[1],r=e.split("\n"),i=r.length.toString().length+2,o=r.map((e,t)=>s.ZSL.rightPad((t+1).toString(),i)+e),l=0;for(let e=0;e<o.length;e++)l=Math.max(o[e].length,l);let u=o.slice(0,n-1),h=o.slice(n-1,n),d=o.slice(n);console.log(u.join("\n")),console.log(t.split("\n")[0]),console.log(`%c ${s.ZSL.rightPad(h[0],l)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(d.join("\n"))}function g(e){return _(e,()=>e.createProgram(),"Unable to create WebGLProgram.")}function x(e,t){if(l(e,()=>e.linkProgram(t)),!(0,s._K2)().get("ENGINE_COMPILE_ONLY")&&!1===e.getProgramParameter(t,e.LINK_STATUS))throw console.log(e.getProgramInfoLog(t)),Error("Failed to link vertex and fragment shaders.")}function b(e,t){if(l(e,()=>e.validateProgram(t)),!1===e.getProgramParameter(t,e.VALIDATE_STATUS))throw console.log(e.getProgramInfoLog(t)),Error("Shader program validation failed.")}function y(e,t){let a=_(e,()=>e.createBuffer(),"Unable to create WebGLBuffer");return l(e,()=>e.bindBuffer(e.ARRAY_BUFFER,a)),l(e,()=>e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW)),a}function v(e,t){let a=_(e,()=>e.createBuffer(),"Unable to create WebGLBuffer");return l(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,a)),l(e,()=>e.bufferData(e.ELEMENT_ARRAY_BUFFER,t,e.STATIC_DRAW)),a}function C(){return 2===(0,s._K2)().getNumber("WEBGL_VERSION")?1:4}function w(e){return _(e,()=>e.createTexture(),"Unable to create WebGLTexture.")}function I(e,t){let a=(0,s._K2)().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(e<=0||t<=0)throw Error(`Requested texture size [${e}x${t}] is invalid.`);if(e>a||t>a)throw Error(`Requested texture size [${e}x${t}] greater than WebGL maximum on this browser / GPU [${a}x${a}].`)}function S(e){return _(e,()=>e.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function k(e,t,a,n,r,s,i){let o=e.getAttribLocation(t,a);return -1!==o&&(l(e,()=>e.bindBuffer(e.ARRAY_BUFFER,n)),l(e,()=>e.vertexAttribPointer(o,r,e.FLOAT,!1,s,i)),l(e,()=>e.enableVertexAttribArray(o)),!0)}function N(e,t,a){P(e,a),l(e,()=>e.activeTexture(e.TEXTURE0+a)),l(e,()=>e.bindTexture(e.TEXTURE_2D,t))}function T(e,t){P(e,t),l(e,()=>e.activeTexture(e.TEXTURE0+t)),l(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function $(e,t,a){return _(e,()=>e.getUniformLocation(t,a),'uniform "'+a+'" not present in program.')}function E(e,t,a){return e.getUniformLocation(t,a)}function F(e,t,a,n){l(e,()=>N(e,t,n)),l(e,()=>e.uniform1i(a,n))}function A(e){l(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),l(e,()=>e.viewport(0,0,e.canvas.width,e.canvas.height)),l(e,()=>e.scissor(0,0,e.canvas.width,e.canvas.height))}function R(e,t,a){l(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,a)),l(e,()=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0))}function D(e,t){l(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,t)),l(e,()=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0))}function L(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE)throw Error("Error binding framebuffer: "+O(e,t))}function O(e,t){switch(t){case e.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case e.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case e.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case e.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function _(e,t,a){let n=l(e,()=>t());if(null==n)throw Error(a);return n}function P(e,t){let a=e.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,n=t+e.TEXTURE0;if(n<e.TEXTURE0||n>a){let e=`[gl.TEXTURE0, gl.TEXTURE${a}]`;throw Error(`textureUnit must be in ${e}.`)}}function M(e,t=2){return s.ZSL.sizeFromShape(e.slice(0,e.length-t))}function z(e){if(0===e.length)throw Error("Cannot get rows and columns of an empty shape array.");return[e.length>1?e[e.length-2]:1,e[e.length-1]]}function W(e){let t=[1,1,1];return 0!==e.length&&(1!==e.length||1!==e[0])&&(t=[M(e),...z(e)]),t}function B(e,t=!1){let a=(0,s._K2)().getNumber("WEBGL_MAX_TEXTURE_SIZE"),n=(0,s._K2)().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");n===1/0&&(0,s._K2)().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(n=a/2),t&&(a*=2,n*=2,1===(e=e.map((t,a)=>a>=e.length-2?s.ZSL.nearestLargerEven(e[a]):e[a])).length&&(e=[2,e[0]])),2!==e.length&&(e=s.ZSL.squeezeShape(e).newShape);let r=s.ZSL.sizeFromShape(e),i=null;e.length<=1&&r<=a?i=[1,r]:2===e.length&&e[0]<=a&&e[1]<=a?i=e:3===e.length&&e[0]*e[1]<=a&&e[2]<=a?i=[e[0]*e[1],e[2]]:3===e.length&&e[0]<=a&&e[1]*e[2]<=a?i=[e[0],e[1]*e[2]]:4===e.length&&e[0]*e[1]*e[2]<=a&&e[3]<=a?i=[e[0]*e[1]*e[2],e[3]]:4===e.length&&e[0]<=a&&e[1]*e[2]*e[3]<=a&&(i=[e[0],e[1]*e[2]*e[3]]);let o=null!=i&&Math.max(...i)>n&&Math.min(...i)<=(t?2:1)&&Math.min(...i)>0;if(null==i||o)if(t){let t=M(e),a=2,n=2;e.length&&([a,n]=z(e)),r=a/2*t*(n/2),i=s.ZSL.sizeToSquarishShape(r).map(e=>2*e)}else i=s.ZSL.sizeToSquarishShape(r);return i}function V(e,t){if(e=e.slice(-2),t=t.slice(-2),s.ZSL.arraysEqual(e,t)||!e.length||!t.length||0===e[0]||0===e[1]||0===t[0]||0===t[1])return!0;if(e.length!==t.length){let a=e[e.length-1],n=t[t.length-1];if(a===n||a%2==0&&n%2==0&&(1===e[0]||1===t[0]))return!0}return e[1]===t[1]&&e[0]%2==0&&t[0]%2==0}function U(e){if(null==n){let t=(0,i.bU)(e);n=t.getParameter(t.MAX_TEXTURE_SIZE)}return n}function G(){n=null}function Z(){r=null}function Q(e){if(null==r){let t=(0,i.bU)(e);r=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,r)}function H(e){if(0===e)return 0;let t=(0,i.bU)(e);return K(t,"EXT_disjoint_timer_query_webgl2")&&2===e?2:+!!K(t,"EXT_disjoint_timer_query")}function K(e,t){return null!=e.getExtension(t)}function j(e){try{let t=(0,i.bU)(e);if(null!=t)return!0}catch(e){console.log("Error when getting WebGL context: ",e)}return!1}function X(e){if(0===e)return!1;let t=(0,i.bU)(e);if(1===e){if(!K(t,"OES_texture_float"))return!1}else if(!K(t,"EXT_color_buffer_float"))return!1;return J(t)}function q(e){if(0===e)return!1;let t=(0,i.bU)(e);if(1===e){if(!K(t,"OES_texture_float")||!K(t,"WEBGL_color_buffer_float"))return!1}else{if(K(t,"EXT_color_buffer_float"))return J(t);let e="EXT_color_buffer_half_float";if(K(t,e)){var a,n;let r,s,i,l,u=t.getExtension(e);return a=t,n=u,r=(0,o.EZ)(a,n),s=a.createTexture(),a.bindTexture(a.TEXTURE_2D,s),a.texImage2D(a.TEXTURE_2D,0,r.internalFormatHalfFloat,1,1,0,r.textureFormatFloat,r.textureTypeHalfFloat,null),i=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,s,0),l=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE,a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteTexture(s),a.deleteFramebuffer(i),l}return!1}return J(t)}function J(e){let t=(0,o.EZ)(e),a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let n=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(a),e.deleteFramebuffer(n),r}function Y(e){return 2===e&&null!=(0,i.bU)(e).fenceSync}function ee(e,t){Array.isArray(e)||(e=[e]),e.forEach(e=>{null!=e&&s.ZSL.assert("complex64"!==e.dtype,()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}},69133:(e,t,a)=>{a.d(t,{Ez:()=>c,RX:()=>f});var n=a(71411),r=a(70540),s=a(15029),i=a(91138),o=a(60699),l=a(50768),u=a(39278),h=a(52039),d=a(23710);function p(e,t,a,r,s,o=.001){let l;if(2===e.rank)l=n.BFc(e,t,a,r,s,o);else if(3===e.rank)l=n.kSi(e,t,a,r,s,o);else if(4===e.rank)l=n.T5N(e,t,a,r,s,o);else throw new i.EH(`batchNormalization is not implemented for array of rank ${e.rank} yet`);return l}class c extends s.Wd{constructor(e){null==e&&(e={}),super(e),this.supportsMasking=!0,this.axis=null==e.axis?-1:e.axis,this.momentum=null==e.momentum?.99:e.momentum,this.epsilon=null==e.epsilon?.001:e.epsilon,this.center=null==e.center||e.center,this.scale=null==e.scale||e.scale,this.betaInitializer=(0,o.Fe)(e.betaInitializer||"zeros"),this.gammaInitializer=(0,o.Fe)(e.gammaInitializer||"ones"),this.movingMeanInitializer=(0,o.Fe)(e.movingMeanInitializer||"zeros"),this.movingVarianceInitializer=(0,o.Fe)(e.movingVarianceInitializer||"ones"),this.betaConstraint=(0,r.YZ)(e.betaConstraint),this.gammaConstraint=(0,r.YZ)(e.gammaConstraint),this.betaRegularizer=(0,l.Bm)(e.betaRegularizer),this.gammaRegularizer=(0,l.Bm)(e.gammaRegularizer)}build(e){e=(0,d.U$)(e);let t=this.axis>=0?this.axis:this.axis+e.length,a=e[t];if(null==a)throw new i.Qp(`Axis ${t} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(e)}.`);this.inputSpec=[new s.eO({ndim:e.length,axes:{[t]:a}})];let n=[a];this.scale&&(this.gamma=this.addWeight("gamma",n,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight("beta",n,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight("moving_mean",n,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight("moving_variance",n,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(e,t){return(0,n.DZQ)(()=>{let a=null!=t.training&&t.training,r=(0,d.un)(e),s=r.shape,i=s.length,o=h.y1(0,i),l=this.axis>=0?this.axis:this.axis+i;o.splice(l,1);let c=u.fD(1,i);c[l]=s[l];let f=o.slice();f.sort();let m=!n.ZSL.arraysEqual(f,h.y1(0,i).slice(0,i-1)),g=()=>m?p(r,(0,n.tQQ)(this.movingMean.read(),c),(0,n.tQQ)(this.movingVariance.read(),c),this.center?(0,n.tQQ)(this.beta.read(),c):null,this.scale?(0,n.tQQ)(this.gamma.read(),c):null,this.epsilon):p(r,this.movingMean.read(),this.movingVariance.read(),null==this.beta?null:this.beta.read(),null==this.gamma?null:this.gamma.read(),this.epsilon);if(!a)return g();let[x,b,y]=function(e,t,a,r,s=.001){return n.ZSL.arraysEqual(r.slice().sort(),h.y1(0,e.rank-1))?function(e,t,a,r,s=.001){return(0,n.DZQ)(()=>{let i=n.Clk(e,r),o=i.mean,l=i.variance;return[p(e,o,l,a,t,s),o,l]})}(e,t,a,r,s):function(e,t,a,r,s=.001){return(0,n.DZQ)(()=>{let i=n.Clk(e,r),o=i.mean,l=i.variance,u=[];for(let t of h.y1(0,e.rank))-1!==r.indexOf(t)?u.push(1):u.push(e.shape[t]);let d=(0,n.tQQ)(o,u),c=(0,n.tQQ)(l,u),f=null==t?null:(0,n.tQQ)(t,u);return[p(e,d,c,null==a?null:(0,n.tQQ)(a,u),f,s),o,l]})}(e,t,a,r,s)}(r,this.gamma.read(),this.beta.read(),o,this.epsilon),v=(e,t,a)=>{n.DZQ(()=>{let r=e.read(),s=n.lKK(n.jbE(r,t),1-a);e.write(n.jbE(r,s))})};return v(this.movingMean,b,this.momentum),v(this.movingVariance,y,this.momentum),x})}getConfig(){let e={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:(0,o.zo)(this.betaInitializer),gammaInitializer:(0,o.zo)(this.gammaInitializer),movingMeanInitializer:(0,o.zo)(this.movingMeanInitializer),movingVarianceInitializer:(0,o.zo)(this.movingVarianceInitializer),betaRegularizer:(0,l.R9)(this.betaRegularizer),gammaRegularizer:(0,l.R9)(this.gammaRegularizer),betaConstraint:(0,r.uH)(this.betaConstraint),gammaConstraint:(0,r.uH)(this.gammaConstraint)};return Object.assign(e,super.getConfig()),e}}c.className="BatchNormalization",n.JFn.registerClass(c);class f extends s.Wd{constructor(e){if(null==e&&(e={}),super(e),this.axis=null==e.axis?-1:e.axis,"number"==typeof this.axis){if(!Number.isInteger(this.axis))throw Error(`Expected axis to be an integer, but received ${this.axis}`)}else if(Array.isArray(this.axis)){for(const e of this.axis)if(!Number.isInteger(e))throw Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}else throw Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);this.epsilon=null==e.epsilon?.001:e.epsilon,this.center=null==e.center||e.center,this.scale=null==e.scale||e.scale,this.betaInitializer=(0,o.Fe)(e.betaInitializer||"zeros"),this.gammaInitializer=(0,o.Fe)(e.gammaInitializer||"ones"),this.betaRegularizer=(0,l.Bm)(e.betaRegularizer),this.gammaRegularizer=(0,l.Bm)(e.gammaRegularizer),this.supportsMasking=!0}build(e){let t=(e=(0,d.U$)(e)).length;"number"==typeof this.axis&&(this.axis=[this.axis]);for(let e=0;e<this.axis.length;++e)this.axis[e]<0&&(this.axis[e]+=t);for(let e of this.axis)if(e<0||e>=t)throw Error(`Invalid axis: ${e}`);if(this.axis.length!==u.Am(this.axis).length)throw Error(`Found duplicate axes in: ${this.axis}`);let a=this.axis.map(t=>e[t]);this.scale?this.gamma=this.addWeight("gamma",a,"float32",this.gammaInitializer,this.gammaRegularizer,!0):this.gamma=null,this.center?this.beta=this.addWeight("beta",a,"float32",this.betaInitializer,this.betaRegularizer,!0):this.beta=null,this.built=!0}call(e,t){let a=(0,d.un)(e),r=a.shape,s=r.length;return(0,n.DZQ)(()=>{let{mean:e,variance:t}=(0,n.Clk)(a,this.axis,!0),i=u.fD(1,s);for(let e of this.axis)i[e]=r[e];let o=e=>null!=e&&e.shape.length!==s?n.tQQ(e,i):e,l=this.scale?o(this.gamma.read()):null,h=this.center?o(this.beta.read()):null,d=[],c=[];for(let e=0;e<s;++e)-1!==this.axis.indexOf(e)?(d.push(r[e]),c.push(1)):(d.push(1),c.push(r[e]));return e=n.Vsq(e,d),t=n.Vsq(t,d),null!=l&&(l=n.Vsq(l,c)),null!=h&&(h=n.Vsq(h,c)),p(a,e,t,h,l,this.epsilon)})}getConfig(){let e={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:(0,o.zo)(this.betaInitializer),gammaInitializer:(0,o.zo)(this.gammaInitializer),betaRegularizer:(0,l.R9)(this.betaRegularizer),gammaRegularizer:(0,l.R9)(this.gammaRegularizer)};return Object.assign(e,super.getConfig()),e}}f.className="LayerNormalization",n.JFn.registerClass(f)},70540:(e,t,a)=>{a.d(t,{DE:()=>l,YZ:()=>m,sQ:()=>h,uH:()=>c,vJ:()=>d,xS:()=>u});var n=a(71411),r=a(53133),s=a(39278);function i(e,t){return(0,n.DZQ)(()=>n.RZD(n.czq(n.lKK(e,e),t,!0)))}class o extends n.JFn.Serializable{getConfig(){return{}}}class l extends o{constructor(e){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=null!=e.maxValue?e.maxValue:this.defaultMaxValue,this.axis=null!=e.axis?e.axis:this.defaultAxis}apply(e){return(0,n.DZQ)(()=>{let t=i(e,this.axis),a=n.zQh(t,0,this.maxValue);return n.lKK(e,n.y4m(a,n.WQq((0,r.Ni)(),t)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}}l.className="MaxNorm",n.JFn.registerClass(l);class u extends o{constructor(e){super(),this.defaultAxis=0,this.axis=null!=e.axis?e.axis:this.defaultAxis}apply(e){return(0,n.DZQ)(()=>n.y4m(e,n.WQq((0,r.Ni)(),i(e,this.axis))))}getConfig(){return{axis:this.axis}}}u.className="UnitNorm",n.JFn.registerClass(u);class h extends o{apply(e){return n.VVh(e)}}h.className="NonNeg",n.JFn.registerClass(h);class d extends o{constructor(e){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=null!=e.minValue?e.minValue:this.defaultMinValue,this.maxValue=null!=e.maxValue?e.maxValue:this.defaultMaxValue,this.rate=null!=e.rate?e.rate:this.defaultRate,this.axis=null!=e.axis?e.axis:this.defaultAxis}apply(e){return(0,n.DZQ)(()=>{let t=i(e,this.axis),a=n.WQq(n.lKK(this.rate,n.zQh(t,this.minValue,this.maxValue)),n.lKK(1-this.rate,t));return n.lKK(e,n.y4m(a,n.WQq((0,r.Ni)(),t)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}}d.className="MinMaxNorm",n.JFn.registerClass(d);let p={maxNorm:"MaxNorm",minMaxNorm:"MinMaxNorm",nonNeg:"NonNeg",unitNorm:"UnitNorm"};function c(e){return(0,s.k4)(e)}function f(e,t={}){return(0,s.Xv)(e,n.JFn.SerializationMap.getMap().classNameMap,t,"constraint")}function m(e){return null==e?null:"string"==typeof e?f({className:e in p?p[e]:e,config:{}}):e instanceof o?e:f(e)}},77620:(e,t,a)=>{a.d(t,{K:()=>o});var n=a(1394),r=a(26811),s=a(42653),i=a(94867);class o{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=i.BB.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];const t=(0,n.B)();this.outputShape=e,this.enableShapeUniforms=(0,r.ik)(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?s.WA(["r","c","d"],e):s.UG(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}}},80338:(e,t,a)=>{a.d(t,{I:()=>r,i:()=>s});var n=a(71411);async function r(e){if(null==e)return;let t=[],a=[],r=[];for(let n in e){let s=e[n];"number"!=typeof s&&(t.push(s.data()),a.push(n),r.push(s))}if(t.length>0){let s=await Promise.all(t);for(let t=0;t<s.length;++t)e[a[t]]=s[t][0];(0,n.ASo)(r)}}function s(e){if(null!=e)for(let t in e){let a=e[t];"number"!=typeof a&&a.dispose()}}},84150:(e,t,a)=>{a.d(t,{Fz:()=>d,GT:()=>T,I9:()=>p,Jc:()=>c,Jt:()=>N,Ol:()=>w,ZY:()=>m,qp:()=>S,qv:()=>f,xM:()=>l,yP:()=>u});var n=a(71411),r=a(63222),s=a(91138),i=a(33506),o=a(39278);function l(e,t){return(0,n.DZQ)(()=>{let a=n.lKK(.5,n.P61(t)),s=r.wg(n.rhj(t,a),e.dtype);return n.i2o(n.LCg(e,s),-1)})}function u(e,t){return(0,n.DZQ)(()=>r.wg(n.LCg(n.FLi(e,-1),n.FLi(t,-1)),"float32"))}function h(e,t){return(0,n.DZQ)(()=>n.wgE(n.czq(n.n76(n.LCg(e,1),n.LCg(t,1))),"float32"))}function d(e,t){return(0,n.DZQ)(()=>{let a=h(e,t),r=(0,n.DZQ)(()=>n.wgE(n.czq(n.n76(n.LCg(e,0),n.LCg(t,1))),"float32")),s=n.WQq(a,r);return n.wgE(n._M9(n.rhj(s,0),n.y4m(a,s),0),"float32")})}function p(e,t){return(0,n.DZQ)(()=>{let a=h(e,t),r=(0,n.DZQ)(()=>n.wgE(n.czq(n.n76(n.LCg(e,1),n.LCg(t,0))),"float32")),s=n.WQq(a,r);return n.wgE(n._M9(n.rhj(s,0),n.y4m(a,s),0),"float32")})}function c(e,t){return(0,i.Jc)(e,t)}function f(e,t){return e.rank===t.rank&&(e=n.r2V(e,[e.rank-1])),(t=n.FLi(t,-1)).dtype!==e.dtype&&(t=n.wgE(t,e.dtype)),n.wgE(n.LCg(e,t),"float32")}function m(e,t){return(0,n.DZQ)(()=>{let a=e.sub(t).square().sum(),r=e.sub(e.mean()).square().sum();return n.d_2(1).sub(a.div(r))})}let g=i.bt,x=i.bt,b=i.Xv,y=i.Xv,v=i.VW,C=i.VW,w=i.Ol,I=i.Pg,S=i.qp,k={binaryAccuracy:l,categoricalAccuracy:u,precision:d,categoricalCrossentropy:w,sparseCategoricalCrossentropy:S,mse:g,MSE:x,mae:b,MAE:y,mape:v,MAPE:C,cosine:I};function N(e){if("string"==typeof e&&e in k)return k[e];if("string"!=typeof e&&null!=e)return e;throw new s.Qp(`Unknown metric ${e}`)}function T(e){if(o.vA(null!==e,`Unknown LossOrMetricFn ${e}`),"string"==typeof e)return e;{let t;for(let a of Object.keys(i.SO))if(i.SO[a]===e){t=a;break}if(void 0!==t)return t;for(let a of Object.keys(k))if(k[a]===e){t=a;break}return void 0!==t?t:e.name}}},85883:(e,t,a)=>{let n;a.r(t),a.d(t,{Abs:()=>f.ljI,Acos:()=>f.Vvy,Acosh:()=>f.PH8,AdadeltaOptimizer:()=>f.K$F,AdagradOptimizer:()=>f.ah4,AdamOptimizer:()=>f.FYc,AdamaxOptimizer:()=>f.oC7,Add:()=>f.OMN,AddN:()=>f.EkD,All:()=>f.u8Z,Any:()=>f.FSt,ArgMax:()=>f.Jp_,ArgMin:()=>f.p_m,Asin:()=>f.QKF,Asinh:()=>f.epO,Atan:()=>f.TyE,Atan2:()=>f.lxb,Atanh:()=>f.zP9,AvgPool:()=>f.ho8,AvgPool3D:()=>f.cS,AvgPool3DGrad:()=>f.wwC,AvgPoolGrad:()=>f.VCH,BatchMatMul:()=>f.jAQ,BatchToSpaceND:()=>f.Ik2,Bincount:()=>f.N4F,BitwiseAnd:()=>f.HNs,BroadcastArgs:()=>f.vj7,BroadcastTo:()=>f.LB5,Callback:()=>rh,CallbackList:()=>ri.g,Cast:()=>f.KXH,Ceil:()=>f.QDP,ClipByValue:()=>f.vaV,Complex:()=>f.pr3,ComplexAbs:()=>f.$zE,Concat:()=>f.$dB,Conv2D:()=>f.p2J,Conv2DBackpropFilter:()=>f.rFm,Conv2DBackpropInput:()=>f.jfg,Conv3D:()=>f.A1h,Conv3DBackpropFilterV2:()=>f.iGz,Conv3DBackpropInputV2:()=>f.gC7,Cos:()=>f.Mn0,Cosh:()=>f.MnK,CropAndResize:()=>f.MRQ,Cumprod:()=>f.jj_,Cumsum:()=>f.nY8,CustomCallback:()=>ri.H7,DataStorage:()=>f.GJx,DenseBincount:()=>f.wNW,DepthToSpace:()=>f.TMz,DepthwiseConv2dNative:()=>f.tGH,DepthwiseConv2dNativeBackpropFilter:()=>f.X$8,DepthwiseConv2dNativeBackpropInput:()=>f.nVu,Diag:()=>f.ORI,Dilation2D:()=>f.jxD,Dilation2DBackpropFilter:()=>f.pk0,Dilation2DBackpropInput:()=>f.bP9,Draw:()=>f.XmO,ENV:()=>f.Kmu,EarlyStopping:()=>rc,Einsum:()=>f.Qgm,Elu:()=>f.Pah,EluGrad:()=>f.rsH,Environment:()=>f.OH$,Equal:()=>f.BRl,Erf:()=>f._s9,Exp:()=>f.ox3,ExpandDims:()=>f.ybN,Expm1:()=>f.ybj,FFT:()=>f.rGP,Fill:()=>f.SQl,FlipLeftRight:()=>f.BxF,Floor:()=>f.ZgB,FloorDiv:()=>f.ElG,FromPixels:()=>f.awo,FusedBatchNorm:()=>f.i5R,FusedConv2D:()=>f.aAr,FusedDepthwiseConv2D:()=>f.T7M,GPGPUContext:()=>uZ.n,GatherNd:()=>f.O4G,GatherV2:()=>f.mxL,GraphModel:()=>rv.k7,Greater:()=>f.XhZ,GreaterEqual:()=>f.lLS,History:()=>ri.BZ,IFFT:()=>f.OAQ,Identity:()=>f.lzr,Imag:()=>f.dv8,InputSpec:()=>rm.eO,IsFinite:()=>f.gIW,IsInf:()=>f.E3$,IsNan:()=>f.iPs,KernelBackend:()=>f.uI_,LRN:()=>f.jM4,LRNGrad:()=>f.ToN,LayerVariable:()=>rb.eR,LayersModel:()=>ro.Gw,LeakyRelu:()=>f.X0$,Less:()=>f.mIA,LessEqual:()=>f.CwD,LinSpace:()=>f.mnI,Log:()=>f.tG8,Log1p:()=>f.Cg$,LogSoftmax:()=>f.zfU,LogicalAnd:()=>f.RUm,LogicalNot:()=>f.nZd,LogicalOr:()=>f.LXA,LogicalXor:()=>f.RW8,LowerBound:()=>f.yPW,MathBackendCPU:()=>sb,MathBackendWebGL:()=>uW.Q6,MatrixBandPart:()=>f.WRv,Max:()=>f.VAI,MaxPool:()=>f.t3d,MaxPool3D:()=>f.ySp,MaxPool3DGrad:()=>f.cHb,MaxPoolGrad:()=>f.RXX,MaxPoolWithArgmax:()=>f.TL8,Maximum:()=>f.LDN,Mean:()=>f.g5A,Min:()=>f.lNG,Minimum:()=>f.LG0,MirrorPad:()=>f.x7F,Mod:()=>f.BLA,MomentumOptimizer:()=>f.Qu_,Multinomial:()=>f.WT3,Multiply:()=>f.xu7,Neg:()=>f.l0G,NonMaxSuppressionV3:()=>f.SDM,NonMaxSuppressionV4:()=>f.Zl4,NonMaxSuppressionV5:()=>f.e0f,NotEqual:()=>f.ylV,OP_SCOPE_SUFFIX:()=>f.BTT,OneHot:()=>f.urI,OnesLike:()=>f.LWX,Optimizer:()=>f.ELo,OptimizerConstructors:()=>f.L5p,Pack:()=>f.mM$,PadV2:()=>f.ODT,Pool:()=>f.bCz,Pow:()=>f.pyJ,Prelu:()=>f.Ncv,Prod:()=>f.kdj,RMSPropOptimizer:()=>f.PS5,RNN:()=>rx.VS,RaggedGather:()=>f.oJ2,RaggedRange:()=>f.CQC,RaggedTensorToTensor:()=>f.mH5,Range:()=>f.Q6t,Rank:()=>f.rgM,Real:()=>f.LRy,RealDiv:()=>f.sDr,Reciprocal:()=>f.huO,Reduction:()=>f.iDl,Relu:()=>f.fUj,Relu6:()=>f.P_L,Reshape:()=>f.R23,ResizeBilinear:()=>f.hgw,ResizeBilinearGrad:()=>f.FCQ,ResizeNearestNeighbor:()=>f.jOE,ResizeNearestNeighborGrad:()=>f.XQy,Reverse:()=>f.D7i,RotateWithOffset:()=>f.BK4,Round:()=>f.hVg,Rsqrt:()=>f.TOR,SGDOptimizer:()=>f.SYI,ScatterNd:()=>f.pJc,SearchSorted:()=>f.uWl,Select:()=>f.l6P,Selu:()=>f.u$b,Sequential:()=>rt.Gx,Sigmoid:()=>f.vI1,Sign:()=>f.YVe,Sin:()=>f.hql,Sinh:()=>f.J3C,Slice:()=>f.JiE,Softmax:()=>f.rFG,Softplus:()=>f.Fin,SpaceToBatchND:()=>f.A8B,SparseFillEmptyRows:()=>f.C8s,SparseReshape:()=>f.BoJ,SparseSegmentMean:()=>f.L6G,SparseSegmentSum:()=>f.DvZ,SparseToDense:()=>f.jgd,SplitV:()=>f.Blb,Sqrt:()=>f.dFH,Square:()=>f.M6A,SquaredDifference:()=>f.Ddj,StaticRegexReplace:()=>f.GZp,Step:()=>f.pnw,StridedSlice:()=>f.UcO,StringNGrams:()=>f.YAb,StringSplit:()=>f.iW0,StringToHashBucketFast:()=>f.$jE,Sub:()=>f.PbM,Sum:()=>f.WuN,SymbolicTensor:()=>rm.Ar,Tan:()=>f.oFs,Tanh:()=>f.iuW,Tensor:()=>f.qYS,TensorBuffer:()=>f.ylz,TensorScatterUpdate:()=>f.X4r,Tile:()=>f.FAs,TopK:()=>f.TBb,Transform:()=>f.dLy,Transpose:()=>f.wx0,Unique:()=>f.EwU,Unpack:()=>f.dXR,UnsortedSegmentSum:()=>f.pPe,UpperBound:()=>f.RMm,Variable:()=>f.rTt,ZerosLike:()=>f.xJ3,_FusedMatMul:()=>f.Dr,abs:()=>f.tnl,acos:()=>f.HQu,acosh:()=>f.FqL,add:()=>f.WQq,addN:()=>f.QiD,all:()=>f.Q7R,any:()=>f.bzn,argMax:()=>f.FLi,argMin:()=>f.XRg,asin:()=>f.qRo,asinh:()=>f.yHs,atan:()=>f.rYl,atan2:()=>f.FPz,atanh:()=>f.rfv,avgPool:()=>f.$jT,avgPool3d:()=>f.sub,backend:()=>f.Hs,backend_util:()=>f.C0T,basicLSTMCell:()=>f.lZX,batchNorm:()=>f.$v7,batchNorm2d:()=>f.BFc,batchNorm3d:()=>f.kSi,batchNorm4d:()=>f.T5N,batchToSpaceND:()=>f.GTe,bincount:()=>f.HbZ,bitwiseAnd:()=>f.vjT,booleanMaskAsync:()=>f.ftb,broadcastArgs:()=>f.ROE,broadcastTo:()=>f.hOW,broadcast_util:()=>f.ZEY,browser:()=>f.TaL,buffer:()=>f.ra8,callbacks:()=>rf,cast:()=>f.wgE,ceil:()=>f.mkO,clipByValue:()=>f.zQh,clone:()=>f.o8B,complex:()=>f.faB,concat:()=>f.xWs,concat1d:()=>f.I1m,concat2d:()=>f.RPU,concat3d:()=>f.O5O,concat4d:()=>f.P1l,constraints:()=>l,conv1d:()=>f.kA9,conv2d:()=>f.Xtf,conv2dTranspose:()=>f.wX9,conv3d:()=>f.IPL,conv3dTranspose:()=>f.jIJ,copyRegisteredKernels:()=>f.Cfv,cos:()=>f.gnS,cosh:()=>f.yIG,cosineWindow:()=>f._jP,cumprod:()=>f.Lp0,cumsum:()=>f.rCv,customGrad:()=>f._Xg,data:()=>c,denseBincount:()=>f.aOp,deprecationWarn:()=>f.fLc,depthToSpace:()=>f.Rj8,depthwiseConv2d:()=>f.Gl3,deregisterOp:()=>rv.Ad,device_util:()=>f.eMq,diag:()=>f.smy,dilation2d:()=>f.X7t,disableDeprecationWarnings:()=>f.ISJ,dispose:()=>f.ASo,disposeVariables:()=>f.rm6,div:()=>f.y4m,divNoNan:()=>f.ek5,dot:()=>f.Omf,dropout:()=>f.EZY,einsum:()=>f._3C,elu:()=>f.Pqc,enableDebugMode:()=>f.gYU,enableProdMode:()=>f.SmG,enclosingPowerOfTwo:()=>f.FJY,engine:()=>f.Hi9,ensureShape:()=>f.QP2,env:()=>f._K2,equal:()=>f.LCg,erf:()=>f.Y12,euclideanNorm:()=>f.p4S,exp:()=>f.oNF,expandDims:()=>f.UG6,expm1:()=>f.IYd,eye:()=>f.y5U,fft:()=>f.hVP,fill:()=>f.GSj,findBackend:()=>f.goy,findBackendFactory:()=>f.W4C,floor:()=>f.RIf,floorDiv:()=>f.wh_,forceHalfFloat:()=>uQ,fused:()=>f.cZk,gather:()=>f.kgh,gatherND:()=>f.SY9,gather_util:()=>f.FJy,getBackend:()=>f.jz4,getGradient:()=>f.vQR,getKernel:()=>f._5H,getKernelsForBackend:()=>f.OpK,gpgpu_util:()=>uV,grad:()=>f.Dvk,grads:()=>f.ok9,greater:()=>f.rhj,greaterEqual:()=>f.DQN,ifft:()=>f.KGM,imag:()=>f.ngS,image:()=>f.Slp,inTopKAsync:()=>f.U4u,initializers:()=>u,input:()=>rg.hF,io:()=>f.io,irfft:()=>f.ggX,isFinite:()=>f.MIs,isInf:()=>f.EN4,isNaN:()=>f.yrW,keep:()=>f.aCs,kernel_impls:()=>f.kpo,layers:()=>nQ,leakyRelu:()=>f.H8d,less:()=>f.M7h,lessEqual:()=>f.InN,linalg:()=>f.mPL,linspace:()=>f.mT8,loadGraphModel:()=>rv.ox,loadGraphModelSync:()=>rv.R9,loadLayersModel:()=>rg.O0,localResponseNormalization:()=>f.Kgs,log:()=>f.Rm2,log1p:()=>f.Kko,logSigmoid:()=>f.nqI,logSoftmax:()=>f.HPB,logSumExp:()=>f.VZ,logicalAnd:()=>f.n76,logicalNot:()=>f.NSZ,logicalOr:()=>f.ztW,logicalXor:()=>f.rxB,losses:()=>f.YYh,lowerBound:()=>f.yzS,matMul:()=>f.NoW,math:()=>f.DyF,max:()=>f.T9B,maxPool:()=>f.jgi,maxPool3d:()=>f.NYV,maxPoolWithArgmax:()=>f.RO,maximum:()=>f.PhQ,mean:()=>f.i2o,memory:()=>f.m1Z,meshgrid:()=>f.OYQ,metrics:()=>h,min:()=>f.jkA,minimum:()=>f.BpO,mirrorPad:()=>f.FFZ,mod:()=>f.ziu,model:()=>rg.ge,models:()=>d,moments:()=>f.Clk,movingAverage:()=>f.CRk,mul:()=>f.lKK,multiRNNCell:()=>f.YDF,multinomial:()=>f.OjQ,neg:()=>f.HZy,nextFrame:()=>f.dA1,norm:()=>f.xbf,notEqual:()=>f.Ec,oneHot:()=>f.Mw0,ones:()=>f.SaS,onesLike:()=>f.P61,op:()=>f.op,outerProduct:()=>f.X4o,pad:()=>f.eVF,pad1d:()=>f.BZs,pad2d:()=>f.grY,pad3d:()=>f.XHu,pad4d:()=>f.WLX,pool:()=>f.dzn,pow:()=>f.n7C,prelu:()=>f.NsG,print:()=>f.yyV,prod:()=>f._eU,profile:()=>f.MEE,raggedGather:()=>f.whe,raggedRange:()=>f.iyU,raggedTensorToTensor:()=>f.Q0_,rand:()=>f._9M,randomGamma:()=>f.pR9,randomNormal:()=>f.FE$,randomStandardNormal:()=>f.m0H,randomUniform:()=>f.YeY,randomUniformInt:()=>f.HYA,range:()=>f.y17,ready:()=>f.Gc4,real:()=>f.xav,reciprocal:()=>f.VOZ,registerBackend:()=>f.gJX,registerCallbackConstructor:()=>rg.ZS,registerGradient:()=>f.krJ,registerKernel:()=>f.tAK,registerOp:()=>rv.Nn,regularizers:()=>p,relu:()=>f.VVh,relu6:()=>f.j__,removeBackend:()=>f.rEj,reshape:()=>f.tQQ,reverse:()=>f.BEg,reverse1d:()=>f.QD2,reverse2d:()=>f.LMr,reverse3d:()=>f.I2l,reverse4d:()=>f.JYU,rfft:()=>f.z8$,round:()=>f.LIG,rsqrt:()=>f.Z$r,scalar:()=>f.d_2,scatterND:()=>f.NFr,scatter_util:()=>f.g23,searchSorted:()=>f.sZg,selu:()=>f.WfX,separableConv2d:()=>f.wdz,sequential:()=>rg.il,serialization:()=>f.JFn,setBackend:()=>f.jh6,setPlatform:()=>f.OkC,setWebGLContext:()=>uG.lj,setdiff1dAsync:()=>f.F12,shared:()=>sy,sigmoid:()=>f.ry7,sign:()=>f._SZ,signal:()=>f.vPA,sin:()=>f.F8e,sinh:()=>f.L0l,slice:()=>f.dik,slice1d:()=>f.Q$M,slice2d:()=>f.zAd,slice3d:()=>f.wck,slice4d:()=>f.R0O,slice_util:()=>f.Kro,softmax:()=>f.Vs9,softplus:()=>f.lw0,spaceToBatchND:()=>f.eDJ,sparse:()=>f.lMo,sparseToDense:()=>f.Zhr,spectral:()=>f.lOn,split:()=>f.lDo,sqrt:()=>f.RZD,square:()=>f.EwI,squaredDifference:()=>f.Pbu,squeeze:()=>f.r2V,stack:()=>f.t$z,step:()=>f.PMw,stridedSlice:()=>f.Ym9,string:()=>f.YjP,sub:()=>f.jbE,sum:()=>f.czq,sumOutType:()=>f.chL,tan:()=>f.Mlm,tanh:()=>f.ymU,tensor:()=>f.OEK,tensor1d:()=>f.tGX,tensor2d:()=>f.KtR,tensor3d:()=>f.$_$,tensor4d:()=>f.g9W,tensor5d:()=>f.Lpo,tensor6d:()=>f.yxw,tensorScatterUpdate:()=>f.NNh,tensor_util:()=>f.d_S,test_util:()=>f.Obs,tidy:()=>f.DZQ,tile:()=>f.Vsq,time:()=>f.kBw,topk:()=>f.rfw,train:()=>f.BaG,transpose:()=>f.mgz,truncatedNormal:()=>f.efE,unique:()=>f.AmM,unregisterGradient:()=>f.rYx,unregisterKernel:()=>f.iPt,unsortedSegmentSum:()=>f.zAU,unstack:()=>f.K$i,upcastType:()=>f.TuY,upperBound:()=>f.rni,util:()=>f.ZSL,valueAndGrad:()=>f.jYt,valueAndGrads:()=>f.muS,variable:()=>f.bvq,variableGrads:()=>f.y7e,version:()=>mz,version_converter:()=>rv.uW,version_core:()=>f.bgA,version_cpu:()=>sv,version_layers:()=>ry.r,version_webgl:()=>uB,webgl:()=>uH,webgl_util:()=>uU,where:()=>f._M9,whereAsync:()=>f.YJN,zeros:()=>f.Ul9,zerosLike:()=>f.POl});var r,s,i,o,l={};a.r(l),a.d(l,{maxNorm:()=>nN,minMaxNorm:()=>nE,nonNeg:()=>n$,unitNorm:()=>nT});var u={};a.r(u),a.d(u,{constant:()=>nD,glorotNormal:()=>nW,glorotUniform:()=>nz,heNormal:()=>nB,heUniform:()=>nV,identity:()=>nP,leCunNormal:()=>nU,leCunUniform:()=>nG,ones:()=>nR,orthogonal:()=>nZ,randomNormal:()=>nO,randomUniform:()=>nL,truncatedNormal:()=>n_,varianceScaling:()=>nM,zeros:()=>nA});var h={};a.r(h),a.d(h,{MAPE:()=>n5,MSE:()=>n6,binaryAccuracy:()=>nj,binaryCrossentropy:()=>nX,categoricalAccuracy:()=>nJ,categoricalCrossentropy:()=>nY,cosineProximity:()=>n2,mape:()=>n8,meanAbsoluteError:()=>n3,meanAbsolutePercentageError:()=>n4,meanSquaredError:()=>n9,mse:()=>n7,precision:()=>n0,r2Score:()=>re,recall:()=>n1,sparseCategoricalAccuracy:()=>nq});var d={};a.r(d),a.d(d,{modelFromJSON:()=>rt.U3});var p={};a.r(p),a.d(p,{l1:()=>rr,l1l2:()=>rn,l2:()=>rs});var c={};a.r(c),a.d(c,{CSVDataset:()=>r3,Dataset:()=>rQ,FileDataSource:()=>sl,TextLineDataset:()=>rq,URLDataSource:()=>su,array:()=>rK,csv:()=>sh,func:()=>sd,generator:()=>sp,microphone:()=>sf,version_data:()=>sm,webcam:()=>sc,zip:()=>rj});var f=a(71411),m=a(12746),g=a(38398),x=a(23325),b=a(18111);let y={kernelName:m.ljI,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)(e,(0,b.P)((0,g.w)(a,"float32"),-1))}}};var v=a(80924),C=a(5213),w=a(98105),I=a(72595),S=a(95302),k=a(52953);let N={kernelName:m.Vvy,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>{let t=(0,S.E)((0,g.w)(a,"float32")),n=(0,I.R)((0,k.j)((0,w.d)(1),t));return(0,C.H)((0,v.y)(e,n))}}}},T={kernelName:m.PH8,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>{let t=(0,I.R)((0,k.j)((0,S.E)((0,g.w)(a,"float32")),1));return(0,v.y)(e,t)}}}};var $=a(79173),E=a(44825),F=a(96060);let A={kernelName:m.OMN,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=$.assertAndGetBroadcastShape(a.shape,n.shape);return{a:()=>{let t=e,n=$.getReductionAxes(a.shape,r);return n.length>0&&(t=(0,F.c)(t,n)),(0,E.t)(t,a.shape)},b:()=>{let t=e,a=$.getReductionAxes(n.shape,r);return a.length>0&&(t=(0,F.c)(t,a)),(0,E.t)(t,n.shape)}}}},R={kernelName:m.EkD,saveAllInputs:!0,gradFunc:(e,t)=>{let a={};return t.forEach((t,n)=>{a[n]=()=>e.clone()}),a}};var D=a(65926);let L={kernelName:m.Jp_,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,D.P)(a)}}},O={kernelName:m.p_m,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,D.P)(a)}}},_={kernelName:m.QKF,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,I.R)((0,k.j)((0,w.d)(1),(0,S.E)((0,g.w)(a,"float32")))))}}};var P=a(75852);let M={kernelName:m.epO,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>{let t=(0,I.R)((0,P.W)((0,w.d)(1),(0,S.E)((0,g.w)(a,"float32"))));return(0,v.y)(e,t)}}}},z={kernelName:m.lxb,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=(0,$.assertAndGetBroadcastShape)(a.shape,n.shape);return{a:()=>{let t=(0,P.W)((0,S.E)(a),(0,S.E)(n)),s=(0,x.l)(e,(0,v.y)(n,t)),i=(0,$.getReductionAxes)(a.shape,r);return i.length>0&&(s=(0,F.c)(s,i)),(0,E.t)(s,a.shape)},b:()=>{let t=(0,P.W)((0,S.E)(a),(0,S.E)(n)),s=(0,C.H)((0,x.l)(e,(0,v.y)(a,t))),i=(0,$.getReductionAxes)(n.shape,r);return i.length>0&&(s=(0,F.c)(s,i)),(0,E.t)(s,n.shape)}}}},W={kernelName:m.TyE,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,P.W)((0,S.E)((0,g.w)(a,"float32")),1))}}},B={kernelName:m.zP9,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,k.j)((0,w.d)(1),(0,S.E)((0,g.w)(a,"float32"))))}}};var V=a(59299),U=a(78394),G=a(73384),Z=a(16296),Q=a(7458);let H=(0,Q.op)({avgPool3dGrad_:function(e,t,a,n,r,s){let i=(0,U.YT)(e,"dy","avgPool3dGrad"),o=(0,U.YT)(t,"input","avgPool3dGrad"),l=i,u=o,h=!1;4===o.rank&&(h=!0,l=(0,E.t)(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]]),u=(0,E.t)(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),G.vA(5===l.rank,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),G.vA(5===u.rank,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${u.rank}.`),(0,Z.s_)("avgPool3dGrad",r,s);let d={dy:l,input:u},p=V.T2.runKernel(m.wwC,d,{filterSize:a,strides:n,pad:r,dimRoundingMode:s});return h?(0,E.t)(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}}),K={kernelName:m.cS,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{filterSize:r,strides:s,pad:i,dimRoundingMode:o}=a;return{x:()=>H(e,n,r,s,i,o)}}},j=(0,Q.op)({avgPoolGrad_:function(e,t,a,n,r){let s=(0,U.YT)(e,"dy","avgPoolGrad"),i=(0,U.YT)(t,"input","avgPoolGrad");G.vA(i.rank===s.rank,()=>`Rank of input (${i.rank}) does not match rank of dy (${s.rank})`);let o=i,l=s,u=!1;3===i.rank&&(u=!0,o=(0,E.t)(i,[1,i.shape[0],i.shape[1],i.shape[2]]),l=(0,E.t)(s,[1,s.shape[0],s.shape[1],s.shape[2]])),G.vA(4===l.rank,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),G.vA(4===o.rank,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${o.rank}.`);let h={dy:l,input:o},d=V.T2.runKernel(m.VCH,h,{filterSize:a,strides:n,pad:r});return u?(0,E.t)(d,[d.shape[1],d.shape[2],d.shape[3]]):d}}),X={kernelName:m.ho8,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{filterSize:r,strides:s,pad:i}=a;return{x:()=>j(e,n,r,s,i)}}};var q=a(28756);let J={kernelName:m.jAQ,inputsToSave:["a","b"],gradFunc:(e,t,a)=>{let[n,r]=t,{transposeA:s,transposeB:i}=a;return s||i?!s&&i?{a:()=>(0,q.N)(e,r,!1,!1),b:()=>(0,q.N)(e,n,!0,!1)}:s&&!i?{a:()=>(0,q.N)(r,e,!1,!0),b:()=>(0,q.N)(n,e,!1,!1)}:{a:()=>(0,q.N)(r,e,!0,!0),b:()=>(0,q.N)(e,n,!0,!0)}:{a:()=>(0,q.N)(e,r,!1,!0),b:()=>(0,q.N)(n,e,!0,!1)}}};var Y=a(85479);let ee={kernelName:m.Ik2,gradFunc:(e,t,a)=>{let{blockShape:n,crops:r}=a;return{x:()=>(0,Y.e)(e,n,r)}}},et={kernelName:m.LB5,gradFunc:(e,t,a)=>{let n=a.inputShape,r=a.shape,s=Array.from(r);for(let e=n.length-1;e>=0;e--)if(n[e]===r[e])s[e]=1;else if(1!==n[e])throw Error(`broadcastTo(): [${n}] cannot be broadcast to [${r}].`);let i=[];for(let e=0;e<s.length;e++)s[e]>1&&i.push(e);return{x:()=>(0,F.c)(e,i,!0)}}},ea={kernelName:m.KXH,gradFunc:e=>({x:()=>e.clone()})},en={kernelName:m.QDP,gradFunc:e=>({x:()=>(0,D.P)(e)})};var er=a(9482),es=a(70479),ei=a(80426),eo=a(8768);let el={kernelName:m.vaV,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{clipValueMin:r,clipValueMax:s}=a;return{x:()=>(0,eo._)((0,ei.n)((0,er.D)(n,r),(0,es.I)(n,s)),e,(0,D.P)(e))}}},eu={kernelName:m.$zE,inputsToSave:["x"],gradFunc:y.gradFunc};var eh=a(55599);let ed={kernelName:m.$dB,saveAllInputs:!0,gradFunc:(e,t,a)=>{let n=t.map(e=>e.shape),{axis:r}=a,s=(0,G.Y6)(r,t[0].shape)[0],i=n.map(e=>e[s]);return(0,eh.l)(e,i,s).map(e=>()=>e)}};var ep=a(92399),ec=a(83579);let ef={kernelName:m.p2J,inputsToSave:["x","filter"],gradFunc:(e,t,a)=>{let[n,r]=t,{dilations:s,strides:i,pad:o,dataFormat:l}=a;return G.vA(Z.Dh(s),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`),{x:()=>(0,ec.v)(n.shape,e,r,i,o,l),filter:()=>(0,ep.H)(n,e,r.shape,i,o,l)}}};var em=a(41141);let eg={kernelName:m.jfg,inputsToSave:["dy","filter"],gradFunc:(e,t,a)=>{let[n,r]=t,{strides:s,pad:i,dataFormat:o,dimRoundingMode:l}=a;return{dy:()=>(0,em.X)(e,r,s,i,o,1,l),filter:()=>(0,ep.H)(e,n,r.shape,s,i,o,l)}}},ex=(0,Q.op)({conv3DBackpropFilter_:function(e,t,a,n,r){let s=e;4===e.rank&&(s=(0,E.t)(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]));let i=t;4===i.rank&&(i=(0,E.t)(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]])),G.vA(5===s.rank,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${s.shape}.`),G.vA(5===i.rank,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${i.shape}.`),G.vA(5===a.length,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${a}.`),G.vA(s.shape[4]===a[3],()=>`Error in conv3dDerFilter: depth of input ${s.shape[4]}) must match input depth in filter (${a[3]}.`),G.vA(i.shape[4]===a[4],()=>`Error in conv3dDerFilter: depth of dy (${i.shape[4]}) must match output depth for filter (${a[4]}).`);let o={x:s,dy:i};return V.T2.runKernel(m.iGz,o,{strides:n,pad:r,filterShape:a})}});var eb=a(11388);let ey={kernelName:m.A1h,inputsToSave:["x","filter"],gradFunc:(e,t,a)=>{let{dilations:n,strides:r,pad:s}=a;G.vA((0,Z.Dh)(n),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${n}'`);let[i,o]=t;return{x:()=>(0,eb.c)(i.shape,e,o,r,s),filter:()=>ex(i,e,o.shape,r,s)}}};var ev=a(74081);let eC={kernelName:m.Mn0,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)((0,C.H)((0,ev.F)((0,g.w)(a,"float32"))),e)}}};var ew=a(95891);let eI={kernelName:m.MnK,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)((0,ew.L)((0,g.w)(a,"float32")),e)}}};var eS=a(74673),ek=a(24935),eN=a(48932);let eT={kernelName:m.nY8,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{axis:r,exclusive:s,reverse:i}=a;return{x:()=>{let t=(0,eS.Em)([r],n.rank),a=(0,ek.r)(e,r,s,!i);return null!=t&&(a=(0,eN.m)(a,t)),a}}}};var e$=a(15997),eE=a(87209);let eF={kernelName:m.tGH,inputsToSave:["x","filter"],gradFunc:(e,t,a)=>{let{dilations:n,strides:r,pad:s,dimRoundingMode:i}=a,o=null==n?[1,1]:n;G.vA(Z.Dh(o),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${o}'`);let[l,u]=t;return G.vA(4===l.rank,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),G.vA(4===u.rank,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${u.rank}.`),G.vA(l.shape[3]===u.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${u.shape[2]}.`),G.vA(Z.G0(r,o),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${r} and dilations '${o}'.`),Z.s_("depthwiseConv2d",s,i),{x:()=>(0,eE.l)(l.shape,e,u,r,s,o,i),filter:()=>(0,e$.x)(l,e,u.shape,r,s,o,i)}}},eA={kernelName:m.jxD,inputsToSave:["x","filter"],gradFunc:(e,t,a)=>{let[n,r]=t,s={x:n,filter:r,dy:e},i={x:n,filter:r,dy:e};return{x:()=>V.T2.runKernel(m.bP9,s,a),filter:()=>V.T2.runKernel(m.pk0,i,a)}}},eR={kernelName:m.Pah,outputsToSave:[!0],gradFunc:(e,t)=>{let[a]=t,n={dy:e,y:a};return{x:()=>V.T2.runKernel(m.rsH,n)}}};var eD=a(87632);let eL={kernelName:m._s9,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t,n=(0,x.l)((0,eD.o)((0,C.H)((0,S.E)(a))),2/Math.sqrt(Math.PI));return{x:()=>(0,x.l)(e,n)}}},eO={kernelName:m.ox3,outputsToSave:[!0],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)(e,a)}}},e_={kernelName:m.ybN,inputsToSave:["input"],gradFunc:(e,t)=>{let[a]=t;return{input:()=>(0,E.t)(e,a.shape)}}},eP={kernelName:m.ybj,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)(e,(0,eD.o)(a))}}},eM={kernelName:m.ZgB,gradFunc:e=>({x:()=>(0,D.P)(e)})},ez={kernelName:m.ElG,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=(0,$.assertAndGetBroadcastShape)(a.shape,n.shape);return{a:()=>{let t=(0,v.y)(e,(0,g.w)(n,"float32")),s=(0,$.getReductionAxes)(a.shape,r);return s.length>0?(0,E.t)((0,F.c)(t,s),a.shape):t},b:()=>{let t=(0,x.l)(e,(0,g.w)(a,"float32")),s=(0,$.getReductionAxes)(n.shape,r);s.length>0&&(t=(0,E.t)((0,F.c)(t,s),n.shape));let i=(0,S.E)(n);return(0,C.H)((0,v.y)(t,(0,g.w)(i,"float32")))}}}};var eW=a(25611),eB=a(56113);let eV={kernelName:m.i5R,inputsToSave:["x","mean","variance","scale"],gradFunc:(e,t,a)=>{let{varianceEpsilon:n}=a,[r,s,i,o]=t,l=null==o?(0,w.d)(1):o,u=(0,$.getReductionAxes)(s.shape,r.shape),h=[];if(1===s.rank){for(let e=0;e<r.shape.length-1;++e)h.push(r.shape[e]);h.push(1)}let d=(0,k.j)(r,s),p=(0,x.l)(e,l),c=(0,eW.Z)((0,P.W)(i,(0,w.d)(n))),f=(0,x.l)((0,x.l)((0,x.l)(c,c),c),(0,w.d)(-.5));return{x:()=>1===s.rank?(0,E.t)((0,x.l)((0,x.l)(e,(0,eB.V)((0,E.t)(c,[1,1,1,s.shape[0]]),h)),l),r.shape):(0,E.t)((0,x.l)((0,x.l)(e,c),l),r.shape),mean:()=>{let e=(0,x.l)((0,x.l)(c,(0,w.d)(-1)),p);return 1===s.rank&&(e=(0,F.c)(e,u)),(0,E.t)(e,s.shape)},variance:()=>{let e=(0,x.l)((0,x.l)(f,d),p);return 1===s.rank&&(e=(0,F.c)(e,u)),(0,E.t)(e,s.shape)},scale:()=>{let t=(0,x.l)(d,c),a=(0,x.l)(e,t);return 1===s.rank&&(a=(0,F.c)(a,u)),(0,E.t)(a,s.shape)},offset:()=>{let t=e;return 1===s.rank&&(t=(0,F.c)(t,u)),(0,E.t)(t,s.shape)}}}};var eU=a(21467),eG=a(38177);let eZ={kernelName:m.mxL,inputsToSave:["x","indices"],gradFunc:(e,t,a)=>{let[n,r]=t,{axis:s,batchDims:i}=a,o=(0,G.Y6)(s,n.shape)[0],l=(e,t,a)=>()=>{let n=e.shape,r=t.size,i=n.slice(0,o),l=i.length,u=n.slice(s,n.length).slice(1),h=u.length,d=eQ(0,l),p=eQ(l+1,l+1+h),c=eH([i,[r],u]),f=(0,E.t)(a,c),m=(0,E.t)(t,[r]),g=eH([[l],d,p]),x=(0,eN.m)(f,g),b=(0,eG.z)(x,m,e.shape[o]),y=(0,eS.gx)(g);return(0,eN.m)(b,y)};if(1!==i)return{x:l(n,r,e),indices:()=>r};{let t=n.shape[0],a=n.split(t,0);return{x:()=>(0,eU.t)(a.map((t,a)=>l(t,r.slice(a,1),e.slice(a,1))())).reshape(n.shape),indices:()=>r}}}};function eQ(e,t){let a=[];for(let n=e;n<t;++n)a.push(n);return a}function eH(e){let t=[];for(let a=0;a<e.length;++a)for(let n=0;n<e[a].length;++n)t.push(e[a][n]);return t}let eK={kernelName:m.lLS,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t;return{a:()=>(0,D.P)(a),b:()=>(0,D.P)(n)}}},ej={kernelName:m.lzr,gradFunc:e=>({x:()=>(0,g.w)(e,"float32")})},eX={kernelName:m.gIW,gradFunc:e=>({x:()=>(0,D.P)(e)})},eq={kernelName:m.E3$,gradFunc:e=>({x:()=>(0,D.P)(e)})},eJ={kernelName:m.iPs,gradFunc:e=>({x:()=>(0,D.P)(e)})};var eY=a(41345);let e0={kernelName:m.X0$,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{alpha:r}=a,s=(0,eY.r)(n,0);return{x:()=>(0,eo._)(s,e,(0,x.l)(e,r))}}},e1={kernelName:m.Cg$,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,P.W)(a,1))}}},e2={kernelName:m.tG8,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,g.w)(a,"float32"))}}},e3={kernelName:m.zfU,inputsToSave:[],outputsToSave:[!0],gradFunc:(e,t,a)=>{let[n]=t,{axis:r}=a;return{logits:()=>{let t=(0,eD.o)(n);return(0,k.j)(e,(0,x.l)((0,F.c)(e,r,!0),t))}}}},e4=(0,Q.op)({localResponseNormalizationBackprop_:function(e,t,a,n=5,r=1,s=1,i=.5){return V.T2.runKernel(m.ToN,{x:e,y:t,dy:a},{depthRadius:n,bias:r,alpha:s,beta:i})}}),e5={kernelName:m.jM4,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,a)=>{let[n,r]=t,{depthRadius:s,bias:i,alpha:o,beta:l}=a;return{x:()=>e4(n,r,e,s,i,o,l)}}};var e8=a(87159);function e9(e,t,a,n){return t.rank<a.rank&&(t=(0,E.t)(t,eS.SM(t.shape,n))),e.rank<a.rank&&(e=(0,E.t)(e,eS.SM(e.shape,n))),{x:()=>(0,x.l)(e,(0,g.w)((0,e8.L)(a,t),e.dtype))}}let e6={kernelName:m.VAI,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,a)=>{let{reductionIndices:n}=a,r=t[0],s=t[1],i=G.Y6(n,r.shape),o=e9(e,s,r,i);return{x:()=>o.x()}}};var e7=a(43780);let te={kernelName:m.LDN,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t;return{a:()=>(0,x.l)(e,(0,g.w)((0,er.D)(a,n),"float32")),b:()=>(0,x.l)(e,(0,g.w)((0,e7.M)(a,n),"float32"))}}},tt=(0,Q.op)({maxPool3dGrad_:function(e,t,a,n,r,s,i){let o=(0,U.YT)(e,"dy","maxPool3dGrad"),l=(0,U.YT)(t,"input","maxPool3dGrad"),u=(0,U.YT)(a,"output","maxPool3dGrad"),h=o,d=l,p=u,c=!1;4===l.rank&&(c=!0,h=(0,E.t)(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]]),d=(0,E.t)(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),p=(0,E.t)(u,[1,u.shape[0],u.shape[1],u.shape[2],u.shape[3]])),G.vA(5===h.rank,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${h.rank}.`),G.vA(5===d.rank,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${d.rank}.`),G.vA(5===p.rank,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${p.rank}.`),(0,Z.s_)("maxPool3dGrad",s,i);let f={dy:h,input:d,output:p},g=V.T2.runKernel(m.cHb,f,{filterSize:n,strides:r,pad:s,dimRoundingMode:i});return c?(0,E.t)(g,[g.shape[1],g.shape[2],g.shape[3],g.shape[4]]):g}}),ta={kernelName:m.ySp,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,a)=>{let[n,r]=t,{filterSize:s,strides:i,pad:o,dimRoundingMode:l}=a;return{x:()=>tt(e,n,r,s,i,o,l)}}},tn=(0,Q.op)({maxPoolGrad_:function(e,t,a,n,r,s,i){let o=(0,U.YT)(e,"dy","maxPoolGrad"),l=(0,U.YT)(t,"input","maxPoolGrad"),u=(0,U.YT)(a,"output","maxPoolGrad");return G.vA(l.rank===o.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${o.rank})`),G.vA(4===o.rank,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${o.rank}.`),G.vA(4===l.rank,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),Z.s_("maxPoolGrad",s,i),V.T2.runKernel(m.RXX,{dy:o,input:l,output:u},{filterSize:n,strides:r,pad:s,dimRoundingMode:i})}}),tr={kernelName:m.t3d,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,a)=>{let[n,r]=t,{filterSize:s,strides:i,pad:o}=a;return{x:()=>tn(e,n,r,s,i,o)}}};var ts=a(40908);let ti={kernelName:m.g5A,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{axis:r}=a,s=G.Y6(r,n.shape),i=(0,eS.lb)(n.shape,s)[1],o=G.Ze(i);return{x:()=>{let t=n.shape.slice();s.forEach(e=>{t[e]=1});let a=(0,E.t)(e,t);return(0,v.y)((0,x.l)(a,(0,ts.S)(n.shape,"float32")),o)}}}},to={kernelName:m.lNG,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(e,t,a)=>{let{axis:n}=a,[r,s]=t,i=G.Y6(n,r.shape),o=e9(e,s,r,i);return{x:()=>o.x()}}},tl={kernelName:m.LG0,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t;return{a:()=>(0,x.l)(e,(0,g.w)((0,es.I)(a,n),"float32")),b:()=>(0,x.l)(e,(0,g.w)((0,eY.r)(a,n),"float32"))}}};var tu=a(34221);let th={kernelName:m.x7F,inputsToSave:["x"],gradFunc:(e,t,a)=>{let n=t[0],{paddings:r}=a,s=r.map(e=>e[0]);return{x:()=>(0,tu.d)(e,s,n.shape)}}};var td=a(12473);let tp={kernelName:m.BLA,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=(0,$.assertAndGetBroadcastShape)(a.shape,n.shape);return{a:()=>{let t=(0,$.getReductionAxes)(a.shape,r);return t.length>0?(0,E.t)((0,F.c)(e,t),a.shape):e},b:()=>{let t=(0,x.l)(e,(0,C.H)((0,td.R)((0,v.y)(a,n)))),s=(0,$.getReductionAxes)(n.shape,r);return s.length>0?(0,E.t)((0,F.c)(t,s),n.shape):t}}}},tc={kernelName:m.xu7,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=(0,$.assertAndGetBroadcastShape)(a.shape,n.shape);return{a:()=>{let t=(0,x.l)(e,(0,g.w)(n,"float32")),s=(0,$.getReductionAxes)(a.shape,r);return s.length>0?(0,E.t)((0,F.c)(t,s),a.shape):t},b:()=>{let t=(0,x.l)(e,(0,g.w)(a,"float32")),s=(0,$.getReductionAxes)(n.shape,r);return s.length>0?(0,E.t)((0,F.c)(t,s),n.shape):t}}}},tf={kernelName:m.l0G,gradFunc:e=>({x:()=>(0,C.H)(e)})};var tm=a(4816);let tg={kernelName:m.urI,inputsToSave:["indices"],gradFunc:(e,t)=>{let a=t[0];return{indices:()=>(0,tm.U)(a.shape,"float32")}}},tx={kernelName:m.LWX,gradFunc:e=>({x:()=>(0,D.P)(e)})};var tb=a(47942);let ty={kernelName:m.mM$,saveAllInputs:!0,gradFunc:(e,t,a)=>{let{axis:n}=a;return(0,tb.K)(e,n).map(e=>()=>e)}},tv={kernelName:m.ODT,inputsToSave:["x"],gradFunc:(e,t,a)=>{let n=t[0],{paddings:r}=a,s=r.map(e=>e[0]);return{x:()=>(0,tu.d)(e,s,n.shape)}}};var tC=a(31165),tw=a(6969);let tI={kernelName:m.pyJ,inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(e,t)=>{let[a,n,r]=t,s=$.assertAndGetBroadcastShape(a.shape,n.shape);return{a:()=>{let t=(0,g.w)(n,"float32"),r=(0,x.l)(e,(0,x.l)(t,(0,tw.n)(a,(0,k.j)(t,(0,w.d)(1))))),i=$.getReductionAxes(a.shape,s);return i.length>0&&(r=(0,F.c)(r,i)),(0,E.t)(r,a.shape)},b:()=>{let t=(0,eY.r)(a,0),i=(0,eo._)(t,(0,tC.R)(a),(0,D.P)(a)),o=(0,x.l)(e,(0,x.l)(r,i)),l=$.getReductionAxes(n.shape,s);return l.length>0&&(o=(0,F.c)(o,l)),(0,E.t)(o,n.shape)}}}},tS={kernelName:m.Ncv,inputsToSave:["x","alpha"],gradFunc:(e,t)=>{let[a,n]=t,r=(0,eY.r)(a,0);return{x:()=>(0,eo._)(r,e,(0,x.l)(e,n)),alpha:()=>{let t=(0,eo._)(r,(0,D.P)(e),(0,x.l)(e,a)),s=(0,$.getReductionAxes)(n.shape,e.shape);return s.length>0&&(t=(0,F.c)(t,s)),(0,E.t)(t,n.shape)}}}};var tk=a(39773);let tN={kernelName:m.kdj,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{axis:r}=a,s=[];return s=null==r?n.shape.map((e,t)=>t):"number"==typeof r?[r]:r,{x:()=>(function(e,t,a){var n;let r,s,i,o,l,u=e.shape.length,h=u-a.length,d=eS.Em(a,u),p=e;null!=d&&(p=(0,eN.m)(e,d));let c=p.shape.slice(),f=c.splice(u-a.length,a.length).reduce((e,t)=>e*t,1);c.push(f);let m=(n=p.reshape(c),(r=n.shape.slice())[h]=1,s=(0,E.t)(t,r),i=(0,tk.L)(n,h,!0,!1),o=(0,tk.L)(n,h,!0,!0),l=(0,x.l)(i,o),(0,x.l)(s,l));if(m=m.reshape(p.shape),null!=d){let e=eS.gx(d);m=(0,eN.m)(m,e)}return m})(n,e,s)}}},tT={kernelName:m.sDr,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=$.assertAndGetBroadcastShape(a.shape,n.shape);return{a:()=>{let t=(0,v.y)(e,(0,g.w)(n,"float32")),s=$.getReductionAxes(a.shape,r);return s.length>0?(0,E.t)((0,F.c)(t,s),a.shape):t},b:()=>{let t=(0,x.l)(e,(0,g.w)(a,"float32")),s=$.getReductionAxes(n.shape,r);s.length>0&&(t=(0,E.t)((0,F.c)(t,s),n.shape));let i=(0,S.E)(n);return(0,C.H)((0,v.y)(t,(0,g.w)(i,"float32")))}}}},t$={kernelName:m.huO,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,C.H)((0,S.E)(a)))}}},tE={kernelName:m.P_L,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t,n=(0,x.l)((0,es.I)(a,6),(0,b.P)(a));return{x:()=>(0,x.l)(e,(0,g.w)(n,"float32"))}}},tF={kernelName:m.fUj,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)(e,(0,g.w)((0,b.P)(a),"float32"))}}},tA={kernelName:m.R23,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,E.t)(e,a.shape)}}},tR={kernelName:m.hgw,inputsToSave:["images"],gradFunc:(e,t,a)=>{let[n]=t,r={dy:e,images:n};return{images:()=>V.T2.runKernel(m.FCQ,r,a)}}},tD={kernelName:m.jOE,inputsToSave:["images"],gradFunc:(e,t,a)=>{let[n]=t,r={dy:e,images:n};return{images:()=>V.T2.runKernel(m.XQy,r,a)}}};var tL=a(59985);let tO={kernelName:m.D7i,gradFunc:(e,t,a)=>{let{dims:n}=a,r=(0,G.Y6)(n,e.shape);return{x:()=>(0,tL.B)(e,r)}}},t_={kernelName:m.hVg,gradFunc:e=>({x:()=>(0,D.P)(e)})},tP={kernelName:m.TOR,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,C.H)((0,v.y)(e,(0,x.l)((0,tw.n)(a,1.5),2)))}}};var tM=a(13002);let tz={kernelName:m.l6P,inputsToSave:["condition"],gradFunc:(e,t)=>{let[a]=t;return{condition:()=>(0,g.w)((0,D.P)(a),"float32"),t:()=>(0,x.l)(e,(0,g.w)(a,e.dtype)),e:()=>(0,x.l)(e,(0,g.w)((0,tM.N)(a),e.dtype))}}};var tW=a(90083);let tB={kernelName:m.u$b,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>{let t=(0,eY.r)(a,(0,w.d)(0)),n=(0,w.d)(tW.j),r=(0,w.d)(tW.X),s=(0,x.l)(e,r),i=(0,x.l)((0,x.l)(e,n),(0,eD.o)((0,g.w)(a,"float32")));return(0,eo._)(t,s,i)}}}},tV={kernelName:m.vI1,outputsToSave:[!0],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)(e,(0,x.l)(a,(0,k.j)((0,w.d)(1),a)))}}},tU={kernelName:m.YVe,gradFunc:e=>({x:()=>(0,D.P)(e)})};var tG=a(12624);let tZ={kernelName:m.hql,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)((0,tG.g)((0,g.w)(a,"float32")),e)}}};var tQ=a(652);let tH={kernelName:m.J3C,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)((0,tQ.y)((0,g.w)(a,"float32")),e)}}};var tK=a(59438),tj=a(96354);let tX={kernelName:m.JiE,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{begin:r,size:s}=a,i=n.shape,[o,l]=(0,tj.parseSliceParams)(n,r,s),u=[];for(let t=0;t<e.rank;t++)u.push([o[t],i[t]-o[t]-l[t]]);return{x:()=>(0,tK.e)(e,u)}}},tq={kernelName:m.rFG,outputsToSave:[!0],gradFunc:(e,t,a)=>{let[n]=t,{dim:r}=a,s=(0,x.l)(e,n);return{logits:()=>(0,k.j)(s,(0,x.l)((0,F.c)(s,[r],!0),n))}}};var tJ=a(50583);let tY={kernelName:m.Fin,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)(e,(0,tJ.r)(a))}}};var t0=a(61563);let t1={kernelName:m.A8B,gradFunc:(e,t,a)=>{let{blockShape:n,paddings:r}=a;return{x:()=>(0,t0.G)(e,n,r)}}};var t2=a(2717);let t3={kernelName:m.Blb,gradFunc:(e,t,a)=>{let{axis:n}=a;return{x:()=>(0,t2.x)(e,n)}}},t4={kernelName:m.dFH,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,x.l)((0,I.R)((0,g.w)(a,"float32")),2))}}},t5={kernelName:m.M6A,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)(e,(0,x.l)((0,g.w)(a,"float32"),2))}}},t8={kernelName:m.Ddj,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=(0,w.d)(2);return{a:()=>(0,x.l)(e,(0,x.l)(r,(0,k.j)(a,n))),b:()=>(0,x.l)(e,(0,x.l)(r,(0,k.j)(n,a)))}}},t9={kernelName:m.pnw,gradFunc:e=>({x:()=>(0,D.P)(e)})},t6={kernelName:m.PbM,inputsToSave:["a","b"],gradFunc:(e,t)=>{let[a,n]=t,r=$.assertAndGetBroadcastShape(a.shape,n.shape);return{a:()=>{let t=e,n=$.getReductionAxes(a.shape,r);return n.length>0&&(t=(0,F.c)(t,n)),(0,E.t)(t,a.shape)},b:()=>{let t=e,a=$.getReductionAxes(n.shape,r);return a.length>0&&(t=(0,F.c)(t,a)),(0,E.t)((0,C.H)(t),n.shape)}}}},t7={kernelName:m.WuN,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,r=n.shape.slice(),{axis:s}=a;(0,G.Y6)(s,n.shape).forEach(e=>{r[e]=1});let i=(0,E.t)(e,r),o=(0,x.l)(i,(0,ts.S)(n.shape,"float32"));return{x:()=>o}}},ae={kernelName:m.oFs,inputsToSave:["x"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,v.y)(e,(0,S.E)((0,tG.g)(a)))}}},at={kernelName:m.iuW,outputsToSave:[!0],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(0,x.l)((0,k.j)((0,w.d)(1),(0,S.E)(a)),e)}}},aa={kernelName:m.FAs,inputsToSave:["x"],gradFunc:(e,t,a)=>{let[n]=t,{reps:r}=a;return{x:()=>{let t=(0,D.P)(n);if(1===n.rank)for(let a=0;a<r[0];++a)t=(0,P.W)(t,(0,tu.d)(e,[a*n.shape[0]],[n.shape[0]]));else if(2===n.rank)for(let a=0;a<r[0];++a)for(let s=0;s<r[1];++s)t=(0,P.W)(t,(0,tu.d)(e,[a*n.shape[0],s*n.shape[1]],[n.shape[0],n.shape[1]]));else if(3===n.rank)for(let a=0;a<r[0];++a)for(let s=0;s<r[1];++s)for(let i=0;i<r[2];++i)t=(0,P.W)(t,(0,tu.d)(e,[a*n.shape[0],s*n.shape[1],i*n.shape[2]],[n.shape[0],n.shape[1],n.shape[2]]));else if(4===n.rank)for(let a=0;a<r[0];++a)for(let s=0;s<r[1];++s)for(let i=0;i<r[2];++i)for(let o=0;o<r[3];++o)t=(0,P.W)(t,(0,tu.d)(e,[a*n.shape[0],s*n.shape[1],i*n.shape[2],o*n.shape[3]],[n.shape[0],n.shape[1],n.shape[2],n.shape[3]]));else throw Error(`Gradient for tile operation is not implemented for rank-${n.rank} tensors yet.`);return t}}}},an={kernelName:m.wx0,gradFunc:(e,t,a)=>{let{perm:n}=a,r=eS.gx(n);return{x:()=>(0,eN.m)(e,r)}}},ar={kernelName:m.dXR,gradFunc:(e,t,a)=>{let{axis:n}=a;return{value:()=>(0,eU.t)(e,n)}}};var as=a(34061),ai=a(9466),ao=a(91397);let al={kernelName:m.pPe,inputsToSave:["segmentIds"],gradFunc:(e,t)=>{let[a]=t;return{x:()=>(function(e,t){let a=(0,ao.P)(t,(0,D.P)(t)),n=(0,ai.k)(e,a),r=(0,er.D)(t,(0,w.d)(0,"int32")),s=n.rank-r.rank;for(let e=0;e<s;++e)r=(0,as.U)(r,e+1);r=(0,ei.n)(r,(0,ts.S)(n.shape,"bool"));let i=(0,D.P)(n);return(0,eo._)(r,n,i)})(e,a)}}},au={kernelName:m.xJ3,gradFunc:e=>({x:()=>(0,D.P)(e)})};var ah=a(20889);for(let e of[y,N,T,A,R,L,O,_,M,z,W,B,K,X,J,ee,et,ea,en,el,eu,ed,eg,ef,ey,eC,eI,eT,eF,eA,tT,eR,eL,eO,e_,eP,ez,eM,eV,eZ,eK,ej,eX,eq,eJ,e0,e1,e2,e3,e5,e6,e6,te,ta,tr,ti,to,tl,th,tp,tc,tf,tg,tx,ty,tv,tv,tI,tS,tN,t$,tE,tF,tA,tR,tD,tO,t_,tP,tz,tB,tV,tU,tZ,tH,tX,tq,tY,t1,t1,t3,t3,t4,t8,t5,t9,t6,t7,ae,at,aa,an,ar,al,au])(0,ah.kr)(e);var ad=a(88651),ap=a(64547);(0,ap.tp)().prototype.abs=function(){return this.throwIfDisposed(),(0,ad.t)(this)};var ac=a(32431);(0,ap.tp)().prototype.acos=function(){return this.throwIfDisposed(),(0,ac.H)(this)};var af=a(52957);(0,ap.tp)().prototype.acosh=function(){return this.throwIfDisposed(),(0,af.F)(this)},(0,ap.tp)().prototype.add=function(e){return this.throwIfDisposed(),(0,P.W)(this,e)};var am=a(55132);(0,ap.tp)().prototype.all=function(e,t){return this.throwIfDisposed(),(0,am.Q)(this,e,t)};var ag=a(17933);(0,ap.tp)().prototype.any=function(e,t){return this.throwIfDisposed(),(0,ag.b)(this,e,t)};var ax=a(12454);(0,ap.tp)().prototype.argMax=function(e){return this.throwIfDisposed(),(0,ax.F)(this,e)};var ab=a(78644);(0,ap.tp)().prototype.argMin=function(e){return this.throwIfDisposed(),(0,ab.X)(this,e)},(0,ap.tp)().prototype.asScalar=function(){return this.throwIfDisposed(),(0,G.vA)(1===this.size,()=>"The array must have only 1 element."),(0,E.t)(this,[])},(0,ap.tp)().prototype.asType=function(e){return this.throwIfDisposed(),(0,g.w)(this,e)},(0,ap.tp)().prototype.as1D=function(){return this.throwIfDisposed(),(0,E.t)(this,[this.size])},(0,ap.tp)().prototype.as2D=function(e,t){return this.throwIfDisposed(),(0,E.t)(this,[e,t])},(0,ap.tp)().prototype.as3D=function(e,t,a){return this.throwIfDisposed(),(0,E.t)(this,[e,t,a])},(0,ap.tp)().prototype.as4D=function(e,t,a,n){return this.throwIfDisposed(),(0,E.t)(this,[e,t,a,n])},(0,ap.tp)().prototype.as5D=function(e,t,a,n,r){return this.throwIfDisposed(),(0,E.t)(this,[e,t,a,n,r])};var ay=a(48246);(0,ap.tp)().prototype.asin=function(){return this.throwIfDisposed(),(0,ay.q)(this)};var av=a(46);(0,ap.tp)().prototype.asinh=function(){return this.throwIfDisposed(),(0,av.y)(this)};var aC=a(47487);(0,ap.tp)().prototype.atan=function(){return this.throwIfDisposed(),(0,aC.r)(this)};var aw=a(71583);(0,ap.tp)().prototype.atan2=function(e){return this.throwIfDisposed(),(0,aw.F)(this,e)};var aI=a(97261);(0,ap.tp)().prototype.atanh=function(){return this.throwIfDisposed(),(0,aI.r)(this)};var aS=a(44446);(0,ap.tp)().prototype.avgPool=function(e,t,a,n){return this.throwIfDisposed(),(0,aS.$)(this,e,t,a,n)},(0,ap.tp)().prototype.batchToSpaceND=function(e,t){return this.throwIfDisposed(),(0,t0.G)(this,e,t)};var ak=a(87876);(0,ap.tp)().prototype.batchNorm=function(e,t,a,n,r){return this.throwIfDisposed(),(0,ak.$)(this,e,t,a,n,r)};var aN=a(87032);(0,ap.tp)().prototype.broadcastTo=function(e){return this.throwIfDisposed(),(0,aN.h)(this,e)},(0,ap.tp)().prototype.cast=function(e){return this.throwIfDisposed(),(0,g.w)(this,e)};var aT=a(97872);(0,ap.tp)().prototype.ceil=function(){return this.throwIfDisposed(),(0,aT.m)(this)};var a$=a(74183);(0,ap.tp)().prototype.clipByValue=function(e,t){return this.throwIfDisposed(),(0,a$.z)(this,e,t)},(0,ap.tp)().prototype.concat=function(e,t){return this.throwIfDisposed(),e instanceof ap.qY&&(e=[e]),(0,t2.x)([this,...e],t)};var aE=a(45906);(0,ap.tp)().prototype.conv1d=function(e,t,a,n,r,s){return this.throwIfDisposed(),(0,aE.k)(this,e,t,a,n,r,s)};var aF=a(9461);(0,ap.tp)().prototype.conv2dTranspose=function(e,t,a,n,r){return this.throwIfDisposed(),(0,aF.w)(this,e,t,a,n,r)},(0,ap.tp)().prototype.conv2d=function(e,t,a,n,r,s){return this.throwIfDisposed(),(0,em.X)(this,e,t,a,n,r,s)},(0,ap.tp)().prototype.cos=function(){return this.throwIfDisposed(),(0,tG.g)(this)},(0,ap.tp)().prototype.cosh=function(){return this.throwIfDisposed(),(0,tQ.y)(this)},(0,ap.tp)().prototype.cumprod=function(e,t,a){return this.throwIfDisposed(),(0,tk.L)(this,e,t,a)},(0,ap.tp)().prototype.cumsum=function(e,t,a){return this.throwIfDisposed(),(0,ek.r)(this,e,t,a)};var aA=a(85707);(0,ap.tp)().prototype.depthToSpace=function(e,t){return this.throwIfDisposed(),(0,aA.R)(this,e,t)};var aR=a(56203);(0,ap.tp)().prototype.depthwiseConv2d=function(e,t,a,n,r,s){return this.throwIfDisposed(),(0,aR.G)(this,e,t,a,n,r,s)};var aD=a(11629);(0,ap.tp)().prototype.dilation2d=function(e,t,a,n,r){return this.throwIfDisposed(),(0,aD.X)(this,e,t,a,n,r)};var aL=a(44152);(0,ap.tp)().prototype.divNoNan=function(e){return this.throwIfDisposed(),(0,aL.e)(this,e)},(0,ap.tp)().prototype.div=function(e){return this.throwIfDisposed(),(0,v.y)(this,e)};var aO=a(58700);(0,ap.tp)().prototype.dot=function(e){return this.throwIfDisposed(),(0,aO.O)(this,e)};var a_=a(18355);(0,ap.tp)().prototype.elu=function(){return this.throwIfDisposed(),(0,a_.P)(this)},(0,ap.tp)().prototype.equal=function(e){return this.throwIfDisposed(),(0,e8.L)(this,e)};var aP=a(55472);(0,ap.tp)().prototype.erf=function(){return this.throwIfDisposed(),(0,aP.Y)(this)};var aM=a(59022);(0,ap.tp)().prototype.euclideanNorm=function(e,t){return this.throwIfDisposed(),(0,aM.p)(this,e,t)},(0,ap.tp)().prototype.exp=function(){return this.throwIfDisposed(),(0,eD.o)(this)},(0,ap.tp)().prototype.expandDims=function(e){return this.throwIfDisposed(),(0,as.U)(this,e)};var az=a(3630);(0,ap.tp)().prototype.expm1=function(){return this.throwIfDisposed(),(0,az.I)(this)};var aW=a(54662);(0,ap.tp)().prototype.fft=function(){return this.throwIfDisposed(),(0,aW.h)(this)},(0,ap.tp)().prototype.flatten=function(){return this.throwIfDisposed(),(0,E.t)(this,[this.size])},(0,ap.tp)().prototype.floor=function(){return this.throwIfDisposed(),(0,td.R)(this)};var aB=a(45504);(0,ap.tp)().prototype.floorDiv=function(e){return this.throwIfDisposed(),(0,aB.w)(this,e)},(0,ap.tp)().prototype.gather=function(e,t,a){return this.throwIfDisposed(),(0,ai.k)(this,e,t,a)},(0,ap.tp)().prototype.greaterEqual=function(e){return this.throwIfDisposed(),(0,er.D)(this,e)},(0,ap.tp)().prototype.greater=function(e){return this.throwIfDisposed(),(0,eY.r)(this,e)};var aV=a(56695);(0,ap.tp)().prototype.ifft=function(){return this.throwIfDisposed(),(0,aV.K)(this)};var aU=a(84295);(0,ap.tp)().prototype.irfft=function(){return this.throwIfDisposed(),(0,aU.g)(this)};var aG=a(66225);(0,ap.tp)().prototype.isFinite=function(){return this.throwIfDisposed(),(0,aG.M)(this)};var aZ=a(42789);(0,ap.tp)().prototype.isInf=function(){return this.throwIfDisposed(),(0,aZ.E)(this)};var aQ=a(29715);(0,ap.tp)().prototype.isNaN=function(){return this.throwIfDisposed(),(0,aQ.y)(this)};var aH=a(59768);(0,ap.tp)().prototype.leakyRelu=function(e){return this.throwIfDisposed(),(0,aH.H)(this,e)},(0,ap.tp)().prototype.lessEqual=function(e){return this.throwIfDisposed(),(0,es.I)(this,e)},(0,ap.tp)().prototype.less=function(e){return this.throwIfDisposed(),(0,e7.M)(this,e)};var aK=a(30020);(0,ap.tp)().prototype.localResponseNormalization=function(e,t,a,n){return this.throwIfDisposed(),(0,aK.K)(this,e,t,a,n)};var aj=a(81758);(0,ap.tp)().prototype.logSigmoid=function(){return this.throwIfDisposed(),(0,aj.n)(this)};var aX=a(94080);(0,ap.tp)().prototype.logSoftmax=function(e){return this.throwIfDisposed(),(0,aX.H)(this,e)};var aq=a(98225);(0,ap.tp)().prototype.logSumExp=function(e,t){return this.throwIfDisposed(),(0,aq.V)(this,e,t)},(0,ap.tp)().prototype.log=function(){return this.throwIfDisposed(),(0,tC.R)(this)};var aJ=a(9304);(0,ap.tp)().prototype.log1p=function(){return this.throwIfDisposed(),(0,aJ.K)(this)},(0,ap.tp)().prototype.logicalAnd=function(e){return this.throwIfDisposed(),(0,ei.n)(this,e)},(0,ap.tp)().prototype.logicalNot=function(){return this.throwIfDisposed(),(0,tM.N)(this)};var aY=a(66148);(0,ap.tp)().prototype.logicalOr=function(e){return this.throwIfDisposed(),(0,aY.z)(this,e)};var a0=a(74070);(0,ap.tp)().prototype.logicalXor=function(e){return this.throwIfDisposed(),(0,a0.r)(this,e)},(0,ap.tp)().prototype.matMul=function(e,t,a){return this.throwIfDisposed(),(0,q.N)(this,e,t,a)};var a1=a(82592);(0,ap.tp)().prototype.maxPool=function(e,t,a,n){return this.throwIfDisposed(),(0,a1.j)(this,e,t,a,n)};var a2=a(68293);(0,ap.tp)().prototype.max=function(e,t){return this.throwIfDisposed(),(0,a2.T)(this,e,t)},(0,ap.tp)().prototype.maximum=function(e){return this.throwIfDisposed(),(0,ao.P)(this,e)};var a3=a(46292);(0,ap.tp)().prototype.mean=function(e,t){return this.throwIfDisposed(),(0,a3.i)(this,e,t)};var a4=a(81283);(0,ap.tp)().prototype.min=function(e,t){return this.throwIfDisposed(),(0,a4.j)(this,e,t)};var a5=a(56299);(0,ap.tp)().prototype.minimum=function(e){return this.throwIfDisposed(),(0,a5.B)(this,e)};var a8=a(73416);(0,ap.tp)().prototype.mirrorPad=function(e,t){return this.throwIfDisposed(),(0,a8.F)(this,e,t)};var a9=a(42143);(0,ap.tp)().prototype.mod=function(e){return this.throwIfDisposed(),(0,a9.z)(this,e)},(0,ap.tp)().prototype.mul=function(e){return this.throwIfDisposed(),(0,x.l)(this,e)},(0,ap.tp)().prototype.neg=function(){return this.throwIfDisposed(),(0,C.H)(this)};var a6=a(12239);(0,ap.tp)().prototype.norm=function(e,t,a){return this.throwIfDisposed(),(0,a6.x)(this,e,t,a)};var a7=a(38005);(0,ap.tp)().prototype.notEqual=function(e){return this.throwIfDisposed(),(0,a7.E)(this,e)};var ne=a(42379);(0,ap.tp)().prototype.oneHot=function(e,t=1,a=0){return this.throwIfDisposed(),(0,ne.M)(this,e,t,a)};var nt=a(44770);(0,ap.tp)().prototype.onesLike=function(){return this.throwIfDisposed(),(0,nt.P)(this)},(0,ap.tp)().prototype.pad=function(e,t){return this.throwIfDisposed(),(0,tK.e)(this,e,t)};var na=a(4967);(0,ap.tp)().prototype.pool=function(e,t,a,n,r,s){return this.throwIfDisposed(),(0,na.d)(this,e,t,a,n,r,s)},(0,ap.tp)().prototype.pow=function(e){return this.throwIfDisposed(),(0,tw.n)(this,e)};var nn=a(81217);(0,ap.tp)().prototype.prelu=function(e){return this.throwIfDisposed(),(0,nn.N)(this,e)};var nr=a(65424);(0,ap.tp)().prototype.prod=function(e,t){return this.throwIfDisposed(),(0,nr._)(this,e,t)};var ns=a(16537);(0,ap.tp)().prototype.reciprocal=function(){return this.throwIfDisposed(),(0,ns.V)(this)};var ni=a(8907);(0,ap.tp)().prototype.relu=function(){return this.throwIfDisposed(),(0,ni.V)(this)};var no=a(31175);(0,ap.tp)().prototype.relu6=function(){return this.throwIfDisposed(),(0,no.j)(this)},(0,ap.tp)().prototype.reshapeAs=function(e){return this.throwIfDisposed(),(0,E.t)(this,e.shape)},(0,ap.tp)().prototype.reshape=function(e){return this.throwIfDisposed(),(0,E.t)(this,e)};var nl=a(43412);(0,ap.tp)().prototype.resizeBilinear=function(e,t,a){return this.throwIfDisposed(),(0,nl.v)(this,e,t,a)};var nu=a(22585);(0,ap.tp)().prototype.resizeNearestNeighbor=function(e,t,a){return this.throwIfDisposed(),(0,nu.b)(this,e,t,a)},(0,ap.tp)().prototype.reverse=function(e){return this.throwIfDisposed(),(0,tL.B)(this,e)};var nh=a(56100);(0,ap.tp)().prototype.rfft=function(){return this.throwIfDisposed(),(0,nh.z)(this)};var nd=a(46319);(0,ap.tp)().prototype.round=function(){return this.throwIfDisposed(),(0,nd.L)(this)},(0,ap.tp)().prototype.rsqrt=function(){return this.throwIfDisposed(),(0,eW.Z)(this)};var np=a(28838);(0,ap.tp)().prototype.selu=function(){return this.throwIfDisposed(),(0,np.W)(this)};var nc=a(47549);(0,ap.tp)().prototype.separableConv2d=function(e,t,a,n,r,s){return this.throwIfDisposed(),(0,nc.w)(this,e,t,a,n,r,s)},(0,ap.tp)().prototype.sigmoid=function(){return this.throwIfDisposed(),(0,tJ.r)(this)};var nf=a(65036);(0,ap.tp)().prototype.sign=function(){return this.throwIfDisposed(),(0,nf._)(this)},(0,ap.tp)().prototype.sin=function(){return this.throwIfDisposed(),(0,ev.F)(this)},(0,ap.tp)().prototype.sinh=function(){return this.throwIfDisposed(),(0,ew.L)(this)},(0,ap.tp)().prototype.slice=function(e,t){return this.throwIfDisposed(),(0,tu.d)(this,e,t)};var nm=a(40993);(0,ap.tp)().prototype.softmax=function(e){return this.throwIfDisposed(),(0,nm.V)(this,e)};var ng=a(13557);(0,ap.tp)().prototype.softplus=function(){return this.throwIfDisposed(),(0,ng.l)(this)},(0,ap.tp)().prototype.spaceToBatchND=function(e,t){return this.throwIfDisposed(),(0,Y.e)(this,e,t)},(0,ap.tp)().prototype.split=function(e,t){return this.throwIfDisposed(),(0,eh.l)(this,e,t)},(0,ap.tp)().prototype.sqrt=function(){return this.throwIfDisposed(),(0,I.R)(this)},(0,ap.tp)().prototype.square=function(){return this.throwIfDisposed(),(0,S.E)(this)};var nx=a(45856);(0,ap.tp)().prototype.squaredDifference=function(e){return this.throwIfDisposed(),(0,nx.P)(this,e)};var nb=a(74887);(0,ap.tp)().prototype.squeeze=function(e){return this.throwIfDisposed(),(0,nb.r)(this,e)},(0,ap.tp)().prototype.stack=function(e,t){this.throwIfDisposed();let a=e instanceof ap.qY?[this,e]:[this,...e];return(0,eU.t)(a,t)},(0,ap.tp)().prototype.step=function(e){return this.throwIfDisposed(),(0,b.P)(this,e)};var ny=a(79437);(0,ap.tp)().prototype.stridedSlice=function(e,t,a,n,r,s,i,o){return this.throwIfDisposed(),(0,ny.Y)(this,e,t,a,n,r,s,i,o)},(0,ap.tp)().prototype.sub=function(e){return this.throwIfDisposed(),(0,k.j)(this,e)},(0,ap.tp)().prototype.sum=function(e,t){return this.throwIfDisposed(),(0,F.c)(this,e,t)};var nv=a(59724);(0,ap.tp)().prototype.tan=function(){return this.throwIfDisposed(),(0,nv.M)(this)};var nC=a(51984);(0,ap.tp)().prototype.tanh=function(){return this.throwIfDisposed(),(0,nC.y)(this)},(0,ap.tp)().prototype.tile=function(e){return this.throwIfDisposed(),(0,eB.V)(this,e)},(0,ap.tp)().prototype.toBool=function(){return this.throwIfDisposed(),(0,g.w)(this,"bool")},(0,ap.tp)().prototype.toFloat=function(){return this.throwIfDisposed(),(0,g.w)(this,"float32")},(0,ap.tp)().prototype.toInt=function(){return this.throwIfDisposed(),(0,g.w)(this,"int32")};var nw=a(69053);(0,ap.tp)().prototype.topk=function(e,t){return this.throwIfDisposed(),(0,nw.r)(this,e,t)},(0,ap.tp)().prototype.transpose=function(e){return this.throwIfDisposed(),(0,eN.m)(this,e)};var nI=a(91234);(0,ap.tp)().prototype.unique=function(e){return this.throwIfDisposed(),(0,nI.A)(this,e)},(0,ap.tp)().prototype.unsortedSegmentSum=function(e,t){return this.throwIfDisposed(),(0,eG.z)(this,e,t)},(0,ap.tp)().prototype.unstack=function(e){return this.throwIfDisposed(),(0,tb.K)(this,e)},(0,ap.tp)().prototype.where=function(e,t){return this.throwIfDisposed(),(0,eo._)(e,this,t)},(0,ap.tp)().prototype.zerosLike=function(){return this.throwIfDisposed(),(0,D.P)(this)};var nS=a(34231);(0,f._K2)().registerFlag("TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES",()=>100,nS.oR);var nk=a(70540);function nN(e){return new nk.DE(e)}function nT(e){return new nk.xS(e)}function n$(){return new nk.sQ}function nE(e){return new nk.vJ(e)}var nF=a(60699);function nA(){return new nF._c}function nR(){return new nF.sN}function nD(e){return new nF.h8(e)}function nL(e){return new nF.m9(e)}function nO(e){return new nF.rZ(e)}function n_(e){return new nF.EE(e)}function nP(e){return new nF.lz(e)}function nM(e){return new nF.Lm(e)}function nz(e){return new nF.Ux(e)}function nW(e){return new nF.xd(e)}function nB(e){return new nF.bL(e)}function nV(e){return new nF.KJ(e)}function nU(e){return new nF.TO(e)}function nG(e){return new nF.Gs(e)}function nZ(e){return new nF.iv(e)}var nQ=a(86891),nH=a(33506),nK=a(84150);function nj(e,t){return nK.xM(e,t)}function nX(e,t){return nK.Jc(e,t)}function nq(e,t){return nK.qv(e,t)}function nJ(e,t){return nK.yP(e,t)}function nY(e,t){return nK.Ol(e,t)}function n0(e,t){return nK.Fz(e,t)}function n1(e,t){return nK.I9(e,t)}function n2(e,t){return nH.Pg(e,t)}function n3(e,t){return nH.Xv(e,t)}function n4(e,t){return nH.VW(e,t)}function n5(e,t){return nH.VW(e,t)}function n8(e,t){return nH.VW(e,t)}function n9(e,t){return nH.bt(e,t)}function n6(e,t){return nH.bt(e,t)}function n7(e,t){return nH.bt(e,t)}function re(e,t){return nK.ZY(e,t)}var rt=a(95415),ra=a(50768);function rn(e){return new ra.G2(e)}function rr(e){return ra.l1(e)}function rs(e){return ra.l2(e)}var ri=a(65899),ro=a(71206),rl=a(91138),ru=a(80338);class rh extends ri.J5{constructor(){super(...arguments),this.model=null}setModel(e){if(!(e instanceof ro.Gw))throw Error("model must be a LayersModel, not some other Container");this.model=e}}function rd(e,t){return e<t}function rp(e,t){return e>t}class rc extends rh{constructor(e){if(super(),null==e&&(e={}),e.restoreBestWeights)throw new rl.EH("restoreBestWeights = True is not implemented in EarlyStopping yet.");this.monitor=e.monitor||"val_loss",this.minDelta=Math.abs(e.minDelta||0),this.patience=e.patience||0,this.verbose=e.verbose||0,this.mode=e.mode||"auto",this.baseline=e.baseline,-1===["auto","min","max"].indexOf(this.mode)&&(console.warn(`EarlyStopping mode '${this.mode}' is invalid. Falling back to mode 'auto'.`),this.mode="auto"),"min"===this.mode?this.monitorFunc=rd:"max"===this.mode||-1!==this.monitor.indexOf("acc")?this.monitorFunc=rp:this.monitorFunc=rd,this.monitorFunc===rd&&(this.minDelta*=-1)}async onTrainBegin(e){this.wait=0,this.stoppedEpoch=0,null!=this.baseline?this.best=this.baseline:this.best=this.monitorFunc===rd?1/0:-1/0}async onEpochEnd(e,t){await (0,ru.I)(t);let a=this.getMonitorValue(t);null!=a&&(this.monitorFunc(a-this.minDelta,this.best)?(this.best=a,this.wait=0):(this.wait++,this.wait>=this.patience&&(this.stoppedEpoch=e,this.model.stopTraining=!0)))}async onTrainEnd(e){this.stoppedEpoch>0&&this.verbose&&console.log(`Epoch ${this.stoppedEpoch}: early stopping.`)}getMonitorValue(e){null==e&&(e={});let t=e[this.monitor];return null==t&&console.warn(`Metric for EarlyStopping ${this.monitor} is not available. Available metrics are: ${Object.keys(e)}`),t}}let rf={earlyStopping:function(e){return new rc(e)}};var rm=a(15029),rg=a(96276),rx=a(10070),rb=a(19174),ry=a(38019),rv=a(81740),rC=a(64168);function rw(e,t,a=new Map,n=new Set){if(null==e)return null;if("function"==typeof Blob&&e instanceof Blob)return e.slice();if(n.has(e))throw Error("Circular references are not supported.");if(a.has(e))return a.get(e);let r=t(e);if(r.recurse&&null!==r.value)throw Error("A deep map function may not return both a value and recurse=true.");if(!r.recurse)return a.set(e,r.value),r.value;if(rk(e)){let r=Array.isArray(e)?[]:{};for(let s in n.add(e),e){let i=rw(e[s],t,a,n);r[s]=i}return n.delete(e),e.__proto__&&(r.__proto__=e.__proto__),r}throw Error(`Can't recurse into non-iterable type: ${e}`)}function rI(e){return null===e?null:rk(e[0])?{value:null,recurse:!0}:{value:e,recurse:!1}}async function rS(e,t){let a=new Map;for(let n of(rw(e,t,a),Array.from(a.keys()))){let e=a.get(n);if(f.ZSL.isPromise(e)){let t=await e;a.set(n,t)}}return rw(e,t,a)}function rk(e){let t=!1;if(f._K2().get("IS_BROWSER"))t=e instanceof TextDecoder;else{let{StringDecoder:n}=a(80551);t=e instanceof n}return null!=e&&!ArrayBuffer.isView(e)&&(Array.isArray(e)||"object"==typeof e&&!(e instanceof f.qYS)&&!(e instanceof Promise)&&!t)}function rN(e){return e instanceof f.qYS?{value:e.clone(),recurse:!1}:rk(e)?{value:null,recurse:!0}:{value:e,recurse:!1}}class rT{constructor(e){if(this.capacity=e,this.begin=0,this.end=0,null==e)throw RangeError("Can't create a ring buffer of unknown capacity.");if(e<1)throw RangeError("Can't create ring buffer of capacity < 1.");this.data=Array(e),this.doubledCapacity=2*e}wrap(e){for(;e<0;)e+=this.doubledCapacity;return e%this.doubledCapacity}get(e){if(e<0)throw RangeError("Can't get item at a negative index.");return this.data[e%this.capacity]}set(e,t){if(e<0)throw RangeError("Can't set item at a negative index.");this.data[e%this.capacity]=t}length(){let e=this.end-this.begin;return e<0&&(e=this.doubledCapacity+e),e}isFull(){return this.length()===this.capacity}isEmpty(){return 0===this.length()}push(e){if(this.isFull())throw RangeError("Ring buffer is full.");this.set(this.end,e),this.end=this.wrap(this.end+1)}pushAll(e){for(let t of e)this.push(t)}pop(){if(this.isEmpty())throw RangeError("Ring buffer is empty.");this.end=this.wrap(this.end-1);let e=this.get(this.end);return this.set(this.end,void 0),e}unshift(e){if(this.isFull())throw RangeError("Ring buffer is full.");this.begin=this.wrap(this.begin-1),this.set(this.begin,e)}shift(){if(this.isEmpty())throw RangeError("Ring buffer is empty.");let e=this.get(this.begin);return this.set(this.begin,void 0),this.begin=this.wrap(this.begin+1),e}shuffleExcise(e){if(this.isEmpty())throw RangeError("Ring buffer is empty.");let t=this.wrap(this.begin+e),a=this.get(t);return this.set(t,this.pop()),a}}class r$ extends rT{constructor(){super(r$.INITIAL_CAPACITY)}isFull(){return!1}push(e){super.isFull()&&this.expand(),super.push(e)}unshift(e){super.isFull()&&this.expand(),super.unshift(e)}expand(){let e=2*this.capacity,t=Array(e),a=this.length();for(let e=0;e<a;e++)t[e]=this.get(this.wrap(this.begin+e));this.data=t,this.capacity=e,this.doubledCapacity=2*this.capacity,this.begin=0,this.end=a}}r$.INITIAL_CAPACITY=32;class rE{async toArray(){let e=[],t=await this.next();for(;!t.done;)e.push(t.value),t=await this.next();return e}async toArrayForTest(){let e=this.prefetch(100),t=[],a=await e.next();for(;!a.done;)t.push(a.value),a=await e.next();return t}async resolveFully(){let e=await this.next();for(;!e.done;)e=await this.next()}async resolveWhile(e){let t=await this.next(),a=e(t.value);for(;!t.done&&a;)a=e((t=await this.next()).value)}handleErrors(e){return new rM(this,e)}filter(e){return new r_(this,e)}map(e){return new rP(this,e)}mapAsync(e){return new rz(this,e)}serialMapAsync(e){return new rz(this,e).serial()}flatmap(e){return new rB(this,e)}async forEachAsync(e){return this.map(e).resolveFully()}async serialForEach(e){return this.serialMapAsync(e).resolveWhile(e=>!0===e)}rowMajorBatch(e,t=!0){return new rO(this,e,t)}columnMajorBatch(e,t=!0,a=rI){return this.rowMajorBatch(e,t).map(e=>(function(e,t=rI){return function e(t,a,n=new Set){let r=t[0];if(n.has(r))throw Error("Circular references are not supported.");let s=a(t);if(s.recurse&&null!==s.value)throw Error("A deep zip function may not return both a value and recurse=true.");if(!s.recurse)return s.value;if(rk(r)){let s=Array.isArray(r)?[]:{};for(let i in n.add(r),r){let r=e(t.map(e=>e[i]),a,n);s[i]=r}return n.delete(r),s}throw Error(`Can't recurse into non-iterable type: ${r}`)}(e,t)})(e,a))}concatenate(e,t){return new rV(new rF([this,e]),t)}take(e){return e<0||null==e?this:new rL(this,e)}skip(e){return e<0||null==e?this:new rD(this,e)}prefetch(e){return new rG(this,e)}shuffle(e,t){return new rZ(this,e,t)}serial(){return new rR(this)}}class rF extends rE{constructor(e){super(),this.items=e,this.trav=0}summary(){return`Array of ${this.items.length} items`}async next(){if(this.trav>=this.items.length)return{value:null,done:!0};let e=this.items[this.trav];return this.trav++,{value:rw(e,rN),done:!1}}}class rA extends rE{constructor(e){super(),this.nextFn=e}summary(){return"Function call"}async next(){try{return this.nextFn()}catch(e){throw e.message=`Error thrown while iterating through a dataset: ${e.message}`,e}}}class rR extends rE{constructor(e){super(),this.upstream=e,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Serial`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){return this.upstream.next()}}class rD extends rE{constructor(e,t){super(),this.upstream=e,this.maxCount=t,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Skip`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;this.count++<this.maxCount;){let e=await this.upstream.next();if(e.done)return e;f.ASo(e.value)}return this.upstream.next()}}class rL extends rE{constructor(e,t){super(),this.upstream=e,this.maxCount=t,this.count=0}summary(){return`${this.upstream.summary()} -> Take`}async next(){return this.count++>=this.maxCount?{value:null,done:!0}:this.upstream.next()}}class rO extends rE{constructor(e,t,a=!0){super(),this.upstream=e,this.batchSize=t,this.enableSmallLastBatch=a,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> RowMajorBatch`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){let e=[];for(;e.length<this.batchSize;){let t=await this.upstream.next();if(t.done){if(this.enableSmallLastBatch&&e.length>0)return{value:e,done:!1};return{value:null,done:!0}}e.push(t.value)}return{value:e,done:!1}}}class r_ extends rE{constructor(e,t){super(),this.upstream=e,this.predicate=t,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Filter`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;){let e=await this.upstream.next();if(e.done||this.predicate(e.value))return e;f.ASo(e.value)}}}class rP extends rE{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> Map`}async next(){let e=await this.upstream.next();if(e.done)return{value:null,done:!0};let t=f.d_S.getTensorsInContainer(e.value),a=this.transform(e.value),n=f.d_S.getTensorsInContainer(a);for(let e of t)f.d_S.isTensorInList(e,n)||e.dispose();return{value:a,done:!1}}}class rM extends rE{constructor(e,t){super(),this.upstream=e,this.handler=t,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> handleErrors`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;)try{return await this.upstream.next()}catch(e){if(!this.handler(e))return{value:null,done:!0}}}}class rz extends rE{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> AsyncMap`}async next(){let e=await this.upstream.next();if(e.done)return{value:null,done:!0};let t=f.d_S.getTensorsInContainer(e.value),a=await this.transform(e.value),n=f.d_S.getTensorsInContainer(a);for(let e of t)f.d_S.isTensorInList(e,n)||e.dispose();return{value:a,done:!1}}}class rW extends rE{constructor(){super(),this.outputQueue=new r$,this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;0===this.outputQueue.length();)if(!await this.pump())return{value:null,done:!0};return{value:this.outputQueue.shift(),done:!1}}}class rB extends rW{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> Flatmap`}async pump(){let e=await this.upstream.next();if(e.done)return!1;let t=f.d_S.getTensorsInContainer(e.value),a=this.transform(e.value),n=f.d_S.getTensorsInContainer(a);for(let e of(this.outputQueue.pushAll(a),t))f.d_S.isTensorInList(e,n)||e.dispose();return!0}}class rV extends rE{constructor(e,t){super(),this.baseErrorHandler=t,this.lastRead=null,this.iterator=null,this.moreIterators=e}summary(){return"TODO: fill in upstream of chained summaries -> Chained"}async next(){return this.lastRead=this.readFromChain(this.lastRead),this.lastRead}async readFromChain(e){if(await e,null==this.iterator){let e=await this.moreIterators.next();if(e.done)return{value:null,done:!0};this.iterator=e.value,null!=this.baseErrorHandler&&(this.iterator=this.iterator.handleErrors(this.baseErrorHandler))}let t=await this.iterator.next();return t.done?(this.iterator=null,this.readFromChain(e)):t}}(r=i||(i={}))[r.FAIL=0]="FAIL",r[r.SHORTEST=1]="SHORTEST",r[r.LONGEST=2]="LONGEST";class rU extends rE{constructor(e,t=i.FAIL){super(),this.iterators=e,this.mismatchMode=t,this.count=0,this.currentPromise=null}summary(){return"{TODO: fill in upstream of zip summaries} -> Zip"}async nextState(e){await e;let t=0,a=0,n=await rS(this.iterators,function(e){return e instanceof rE?{value:e.next().then(e=>(t++,e.done&&a++,e.value)),recurse:!1}:{value:null,recurse:!0}});if(t===a)return{value:null,done:!0};if(a>0)switch(this.mismatchMode){case i.FAIL:throw Error(`Zipped streams should have the same length. Mismatched at element ${this.count}.`);case i.SHORTEST:return{value:null,done:!0};case i.LONGEST:}return this.count++,{value:n,done:!1}}async next(){return this.currentPromise=this.nextState(this.currentPromise),this.currentPromise}}class rG extends rE{constructor(e,t){super(),this.upstream=e,this.bufferSize=t,this.buffer=new rT(t)}summary(){return`${this.upstream.summary()} -> Prefetch`}refill(){for(;!this.buffer.isFull();){let e=this.upstream.next();this.buffer.push(e)}}next(){return this.refill(),this.buffer.shift()}}class rZ extends rG{constructor(e,t,a){super(e,t),this.upstream=e,this.windowSize=t,this.upstreamExhausted=!1,this.random=rC.alea(a||f.ZSL.now().toString()),this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}randomInt(e){return Math.floor(this.random()*e)}chooseIndex(){return this.randomInt(this.buffer.length())}async serialNext(){for(this.upstreamExhausted||this.refill();!this.buffer.isEmpty();){let e=this.chooseIndex(),t=await this.buffer.shuffleExcise(e);if(!t.done)return this.refill(),t;this.upstreamExhausted=!0}return{value:null,done:!0}}}class rQ{constructor(){this.size=null}batch(e,t=!0){let a=this;return f.ZSL.assert(e>0,()=>`batchSize needs to be positive, but it is
      ${e}`),rH(async()=>(await a.iterator()).columnMajorBatch(e,t,rX),this.size===1/0||null==this.size?this.size:t?Math.ceil(this.size/e):Math.floor(this.size/e))}concatenate(e){let t=this;return rH(async()=>(await t.iterator()).concatenate(await e.iterator()),this.size===1/0||e.size===1/0?1/0:null!=this.size&&null!=e.size?this.size+e.size:null)}filter(e){let t=this;return rH(async()=>(await t.iterator()).filter(t=>f.DZQ(()=>e(t))),this.size===1/0?1/0:null)}async forEachAsync(e){return(await this.iterator()).forEachAsync(e)}map(e){let t=this;return rH(async()=>(await t.iterator()).map(t=>f.DZQ(()=>e(t))),this.size)}mapAsync(e){let t=this;return rH(async()=>(await t.iterator()).mapAsync(e),this.size)}prefetch(e){if(null==e)throw RangeError("`Dataset.prefetch()` requires bufferSize to be specified.");let t=this;return rH(async()=>(await t.iterator()).prefetch(e),this.size)}repeat(e){let t=this;return rH(async()=>new rV(new rA(async()=>({value:await t.iterator(),done:!1})).take(e),void 0),null!=this.size&&e>0?this.size*e:0===e?0:null!=this.size&&(void 0===e||e<0)?1/0:null)}skip(e){let t=this;return rH(async()=>(await t.iterator()).skip(e),null!=this.size&&e>=0&&this.size>=e?this.size-e:null!=this.size&&(this.size<e||void 0===e||e<0)?0:null)}shuffle(e,t,a=!0){if(null==e||e<0)if(null==this.size)throw RangeError("`Dataset.shuffle()` requires bufferSize to be specified.");else throw RangeError(`\`Dataset.shuffle()\` requires bufferSize to be specified.  If your data fits in main memory (for regular JS objects), and/or GPU memory (for \`tf.Tensor\`s), consider setting bufferSize to the dataset size (${this.size} elements)`);let n=this,r=rC.alea(t||f.ZSL.now().toString());return rH(async()=>{let t=r.int32();return a&&(t+=r.int32()),(await n.iterator()).shuffle(e,t.toString())},this.size)}take(e){let t=this;return rH(async()=>(await t.iterator()).take(e),null!=this.size&&this.size>e?e:null!=this.size&&this.size<=e?this.size:null)}async toArray(){if(this.size===1/0)throw Error("Can not convert infinite data stream to array.");return(await this.iterator()).toArray()}async toArrayForTest(){if(this.size===1/0)throw Error("Can not convert infinite data stream to array.");return(await this.iterator()).toArrayForTest()}}function rH(e,t=null){return new class extends rQ{constructor(){super(...arguments),this.size=t}async iterator(){return e()}}}function rK(e){return rH(async()=>new rF(e),e.length)}function rj(e){let t;if(!rk(e))throw Error("The argument to zip() must be an object or array.");if(Array.isArray(e))for(let a=0;a<e.length;a++)t=null==t?e[a].size:Math.min(t,e[a].size);else if(e instanceof Object)for(let a in e)t=null==t?e[a].size:Math.min(t,e[a].size);return rH(async()=>(function(e,t=i.FAIL){return new rU(e,t)})(await rS(e,e=>{if(e instanceof rQ)return{value:e.iterator(),recurse:!1};if(rk(e))return{value:null,recurse:!0};throw Error("Leaves of the structure passed to zip() must be Datasets, not primitives.")}),i.SHORTEST),t)}function rX(e){var t,a;if(null===e)return null;return null==(t=e[0])||null===(a=t)||"object"!=typeof a&&"function"!=typeof a||Array.isArray(t)||"object"==typeof t&&t instanceof f.qYS||f.ZSL.isTypedArray(t)?{value:function(e){if(0===e.length)throw Error("Can't make a batch of zero elements.");return e[0]instanceof f.qYS?f.t$z(e):f.OEK(e)}(e),recurse:!1}:{value:null,recurse:!0}}rQ.MAX_BUFFER_SIZE=1e4;class rq extends rQ{constructor(e){super(),this.input=e}async iterator(){return(await this.input.iterator()).decodeUTF8().split("\n").map(e=>(e.endsWith("\r")&&(e=e.slice(0,-1)),e))}}let rJ=Symbol("out"),rY=Symbol("field"),r0=Symbol("quote"),r1=Symbol("quoteafterquote"),r2=Symbol("quoteinquote");class r3 extends rQ{async columnNames(){return this.columnNamesValidated||await this.setColumnNames(),this.configuredColumnsOnly?Object.keys(this.columnConfigs):this.fullColumnNames}async setColumnNames(){let e=await this.maybeReadHeaderLine();if(this.fullColumnNames||e)this.fullColumnNames&&e&&f.ZSL.assert(e.length===this.fullColumnNames.length,()=>"The length of provided columnNames ("+this.fullColumnNames.length.toString()+") does not match the length of the header line read from file ("+e.length.toString()+").");else throw Error("Column names must be provided if there is no header line.");this.fullColumnNames||(this.fullColumnNames=e);let t=this.fullColumnNames.reduce((e,t)=>(e[t]=e[t]+1||1,e),{}),a=Object.keys(t).filter(e=>t[e]>1);if(f.ZSL.assert(0===a.length,()=>"Duplicate column names found: "+a.toString()),this.columnConfigs){for(let e of Object.keys(this.columnConfigs))if(-1===this.fullColumnNames.indexOf(e))throw Error('The key "'+e+'" provided in columnConfigs does not match any of the column names ('+this.fullColumnNames.toString()+").")}this.columnNamesValidated=!0}async maybeReadHeaderLine(){if(!this.hasHeader)return null;{let e=await this.base.iterator(),t=await e.next();if(t.done)throw Error("No data was found for CSV parsing.");let a=t.value;return this.parseRow(a,!1)}}constructor(e,t){super(),this.input=e,this.hasHeader=!0,this.fullColumnNames=null,this.columnNamesValidated=!1,this.columnConfigs=null,this.configuredColumnsOnly=!1,this.delimiter=",",this.delimWhitespace=!1,this.base=new rq(e),t||(t={}),this.hasHeader=!1!==t.hasHeader,this.fullColumnNames=t.columnNames,this.columnConfigs=t.columnConfigs,this.configuredColumnsOnly=t.configuredColumnsOnly,t.delimWhitespace?(f.ZSL.assert(null==t.delimiter,()=>"Delimiter should not be provided when delimWhitespace is true."),this.delimWhitespace=!0,this.delimiter=" "):this.delimiter=t.delimiter?t.delimiter:","}async iterator(){this.columnNamesValidated||await this.setColumnNames();let e=await this.base.iterator();return this.hasHeader&&(e=e.skip(1)),e.map(e=>this.makeDataElement(e))}makeDataElement(e){let t=this.parseRow(e),a={},n={};for(let r=0;r<this.fullColumnNames.length;r++){let s=this.fullColumnNames[r],i=this.columnConfigs?this.columnConfigs[s]:null;if(!this.configuredColumnsOnly||i){let o=t[r],l=null;if(""===o)if(i&&void 0!==i.default)l=i.default;else if(i&&(i.required||i.isLabel))throw Error(`Required column ${s} is empty in this line: ${e}`);else l=void 0;else{let e=Number(o);if(isNaN(e))l=i&&"bool"===i.dtype?this.getBoolean(o):o;else if(i&&i.dtype)switch(i.dtype){case"float32":default:l=e;break;case"int32":l=Math.floor(e);break;case"bool":l=this.getBoolean(o)}else l=e}i&&i.isLabel?n[s]=l:a[s]=l}}return 0===Object.keys(n).length?a:{xs:a,ys:n}}getBoolean(e){return+("1"===e||"true"===e.toLowerCase())}parseRow(e,t=!0){let a=[],n=0,r=e.length,s=rJ;for(let t=0;t<r;t++)switch(s){case rJ:switch(e.charAt(t)){case'"':n=t+1,s=r0;break;case this.delimiter:if(n=t+1," "===this.delimiter&&this.delimWhitespace)break;a.push(""),s=rJ;break;default:s=rY,n=t}break;case rY:e.charAt(t)===this.delimiter&&(a.push(e.substring(n,t)),s=rJ,n=t+1);break;case r0:'"'===e.charAt(t)&&(s=r1);break;case r1:switch(e.charAt(t)){case this.delimiter:a.push(e.substring(n,t-1)),s=rJ,n=t+1;break;case'"':s=r0;break;default:s=r2}break;case r2:'"'===e.charAt(t)&&(s=r0)}if(s===r1?a.push(e.substring(n,r-1)):a.push(e.substring(n)),t&&a.length!==this.fullColumnNames.length)throw Error(`Invalid row in csv file. Should have ${this.fullColumnNames.length} elements in a row, but got ${a}`);return a}}class r4 extends rE{constructor(e){super(),this.microphoneConfig=e,this.isClosed=!1,this.fftSize=e.fftSize||1024;const t=Math.log2(this.fftSize);if(this.fftSize<0||t<4||t>14||!Number.isInteger(t))throw Error(`Invalid fftSize: it must be a power of 2 between 2 to 4 and 2 to 14, but got ${this.fftSize}`);if(this.numFrames=e.numFramesPerSpectrogram||43,this.sampleRateHz=e.sampleRateHz,this.columnTruncateLength=e.columnTruncateLength||this.fftSize,this.audioTrackConstraints=e.audioTrackConstraints,this.smoothingTimeConstant=e.smoothingTimeConstant||0,this.includeSpectrogram=!1!==e.includeSpectrogram,this.includeWaveform=!0===e.includeWaveform,!this.includeSpectrogram&&!this.includeWaveform)throw Error("Both includeSpectrogram and includeWaveform are false. At least one type of data should be returned.")}summary(){return"microphone"}static async create(e={}){if(!(0,f._K2)().get("IS_BROWSER"))throw Error("microphone API is only supported in browser environment.");let t=new r4(e);return await t.start(),t}async start(){try{this.stream=await navigator.mediaDevices.getUserMedia({audio:null==this.audioTrackConstraints||this.audioTrackConstraints,video:!1})}catch(e){throw Error(`Error thrown while initializing video stream: ${e.message}`)}if(!this.stream)throw Error("Could not obtain audio from microphone.");let e=window.AudioContext||window.webkitAudioContext;if(this.audioContext=new e,this.sampleRateHz){if(this.audioContext.sampleRate!==this.sampleRateHz)throw Error(`Mismatch in sampling rate: Expected: ${this.sampleRateHz}; Actual: ${this.audioContext.sampleRate}`)}else this.sampleRateHz=this.audioContext.sampleRate;let t=this.audioContext.createMediaStreamSource(this.stream);this.analyser=this.audioContext.createAnalyser(),this.analyser.fftSize=2*this.fftSize,this.analyser.smoothingTimeConstant=this.smoothingTimeConstant,t.connect(this.analyser),this.freqData=new Float32Array(this.fftSize),this.timeData=new Float32Array(this.fftSize)}async next(){let e,t;if(this.isClosed)return{value:null,done:!0};let a=await this.getAudioData();if(this.includeSpectrogram){let t=this.flattenQueue(a.freqDataQueue);e=this.getTensorFromAudioDataArray(t,[this.numFrames,this.columnTruncateLength,1])}if(this.includeWaveform){let e=this.flattenQueue(a.timeDataQueue);t=this.getTensorFromAudioDataArray(e,[this.numFrames*this.fftSize,1])}return{value:{spectrogram:e,waveform:t},done:!1}}async capture(){return(await this.next()).value}async getAudioData(){let e=[],t=[],a=0;return new Promise(n=>{let r=setInterval(()=>{this.includeSpectrogram&&(this.analyser.getFloatFrequencyData(this.freqData),this.freqData[0]===-1/0&&n({freqDataQueue:e,timeDataQueue:t}),e.push(this.freqData.slice(0,this.columnTruncateLength))),this.includeWaveform&&(this.analyser.getFloatTimeDomainData(this.timeData),t.push(this.timeData.slice())),++a===this.numFrames&&(clearInterval(r),n({freqDataQueue:e,timeDataQueue:t}))},this.fftSize/this.sampleRateHz*1e3)})}stop(){!this.isClosed&&(this.isClosed=!0,this.analyser.disconnect(),this.audioContext.close(),null!=this.stream&&this.stream.getTracks().length>0&&this.stream.getTracks()[0].stop())}toArray(){throw Error("Can not convert infinite audio stream to array.")}getSampleRate(){return this.sampleRateHz}flattenQueue(e){let t=e[0].length,a=new Float32Array(e.length*t);return e.forEach((e,n)=>a.set(e,n*t)),a}getTensorFromAudioDataArray(e,t){let a=new Float32Array(f.ZSL.sizeFromShape(t));return a.set(e,a.length-e.length),(0,f.OEK)(a,t)}}class r5 extends rE{constructor(e,t){if(super(),this.webcamVideoElement=e,this.webcamConfig=t,this.isClosed=!0,this.resize=!1,this.needToResize())if(this.resize=!0,this.cropSize=[this.webcamConfig.resizeHeight,this.webcamConfig.resizeWidth],this.cropBoxInd=(0,f.tGX)([0],"int32"),this.webcamConfig.centerCrop){const e=this.webcamConfig.resizeWidth/this.webcamVideoElement.width,t=this.webcamConfig.resizeHeight/this.webcamVideoElement.height,a=(1-e)/2,n=(1-t)/2;this.cropBox=(0,f.KtR)([n,a,t+n,a+e],[1,4])}else this.cropBox=(0,f.KtR)([0,0,1,1],[1,4])}summary(){return"webcam"}static async create(e,t={}){if(!(0,f._K2)().get("IS_BROWSER"))throw Error("tf.data.webcam is only supported in browser environment.");if(!e){if(e=document.createElement("video"),!t.resizeWidth||!t.resizeHeight)throw Error("Please provide webcam video element, or resizeWidth and resizeHeight to create a hidden video element.");e.width=t.resizeWidth,e.height=t.resizeHeight}let a=new r5(e,t);return await a.start(),a}async start(){this.webcamConfig.facingMode&&f.ZSL.assert("user"===this.webcamConfig.facingMode||"environment"===this.webcamConfig.facingMode,()=>`Invalid webcam facing mode: ${this.webcamConfig.facingMode}. Please provide 'user' or 'environment'`);try{this.stream=await navigator.mediaDevices.getUserMedia({video:{deviceId:this.webcamConfig.deviceId,facingMode:this.webcamConfig.facingMode?this.webcamConfig.facingMode:"user",width:this.webcamVideoElement.width,height:this.webcamVideoElement.height}})}catch(e){throw e.message=`Error thrown while initializing video stream: ${e.message}`,e}if(!this.stream)throw Error("Could not obtain video from webcam.");try{this.webcamVideoElement.srcObject=this.stream}catch(e){console.log(e),this.webcamVideoElement.src=window.URL.createObjectURL(this.stream)}return this.webcamVideoElement.play(),this.isClosed=!1,new Promise(e=>{this.webcamVideoElement.onloadedmetadata=()=>{e()}})}async next(){let e;if(this.isClosed)return{value:null,done:!0};try{e=f.TaL.fromPixels(this.webcamVideoElement)}catch(e){throw Error(`Error thrown converting video to pixels: ${JSON.stringify(e)}`)}if(!this.resize)return{value:e,done:!1};try{return{value:this.cropAndResizeFrame(e),done:!1}}catch(e){throw Error(`Error thrown cropping the video: ${e.message}`)}finally{e.dispose()}}needToResize(){return!!this.webcamConfig.resizeWidth&&!!this.webcamConfig.resizeHeight&&(this.webcamVideoElement.width!==this.webcamConfig.resizeWidth||this.webcamVideoElement.height!==this.webcamConfig.resizeHeight)}cropAndResizeFrame(e){return(0,f.DZQ)(()=>{let t,a=(0,f.UG6)((0,f.wgE)(e,"float32"),0),n=(t=f.Slp.cropAndResize(a,this.cropBox,this.cropBoxInd,this.cropSize,"bilinear")).shape;return(0,f.tQQ)(t,n.slice(1))})}async capture(){return(await this.next()).value}stop(){this.stream.getTracks().forEach(e=>e.stop());try{this.webcamVideoElement.srcObject=null}catch(e){console.log(e),this.webcamVideoElement.src=null}this.isClosed=!0}toArray(){throw Error("Can not convert infinite video stream to array.")}}class r8{}class r9 extends rE{split(e){return new r6(this,e)}}class r6 extends r9{constructor(e,t){super(),this.upstream=e,this.impl=new r7(e,t)}summary(){return this.impl.summary()}async next(){return this.impl.next()}}class r7 extends rW{constructor(e,t){super(),this.upstream=e,this.separator=t,this.carryover=""}summary(){return`${this.upstream.summary()} -> Split('${this.separator}')`}async pump(){let e=await this.upstream.next();if(e.done)return""!==this.carryover&&(this.outputQueue.push(this.carryover),this.carryover="",!0);let t=e.value.split(this.separator);for(let e of(t[0]=this.carryover+t[0],t.slice(0,-1)))this.outputQueue.push(e);return this.carryover=t[t.length-1],!0}}var se=a(92619).Buffer;class st extends rE{decodeUTF8(){return new sa(this)}}class sa extends r9{constructor(e){super(),this.upstream=e,this.impl=new sn(e)}summary(){return this.impl.summary()}async next(){return this.impl.next()}}class sn extends rW{constructor(e){if(super(),this.upstream=e,(0,f._K2)().get("IS_BROWSER"))this.decoder=new TextDecoder("utf-8");else{const{StringDecoder:e}=a(4530);this.decoder=new e("utf8")}}summary(){return`${this.upstream.summary()} -> Utf8`}async pump(){let e,t,a=await this.upstream.next();return!a.done&&(e=a.value,t=(0,f._K2)().get("IS_BROWSER")?this.decoder.decode(e,{stream:!0}):this.decoder.write(se.from(e.buffer)),this.outputQueue.push(t),!0)}}class sr extends st{constructor(e,t={}){super(),this.file=e,this.options=t,f.ZSL.assert(e instanceof Uint8Array||!!(0,f._K2)().get("IS_BROWSER")&&(e instanceof File||e instanceof Blob),()=>"FileChunkIterator only supports File, Blob and Uint8Array right now."),this.offset=t.offset||0,this.chunkSize=t.chunkSize||1048576}summary(){return`FileChunks ${this.file}`}async next(){if(this.offset>=(this.file instanceof Uint8Array?this.file.byteLength:this.file.size))return{value:null,done:!0};let e=new Promise((e,t)=>{let a=this.offset+this.chunkSize;if(this.file instanceof Uint8Array)e(new Uint8Array(this.file.slice(this.offset,a)));else{let n=new FileReader;n.onload=a=>{let r=n.result;if(r instanceof ArrayBuffer&&(r=new Uint8Array(r)),!(r instanceof Uint8Array))return t(TypeError("FileReader returned unknown type."));e(r)},n.onabort=e=>t(Error("Aborted")),n.onerror=e=>t(Error(e.type));let r=this.file.slice(this.offset,a);n.readAsArrayBuffer(r)}this.offset=a});return{value:await e,done:!1}}}async function ss(e,t={},a){let n,r;"string"==typeof e?n=e:(n=e.url,r=si(e));let s=await (a||f.ZSL.fetch)(n,r);if(s.ok)return new sr(new Uint8Array(await s.arrayBuffer()),t);throw Error(s.statusText)}let si=e=>({method:e.method,headers:e.headers,body:e.body,mode:e.mode,credentials:e.credentials,cache:e.cache,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity});function so(e){return"string"==typeof e&&"file://"===e.slice(0,7)}class sl extends r8{constructor(e,t={}){super(),this.input=e,this.options=t}async iterator(){if(so(this.input)&&(0,f._K2)().get("IS_NODE")){let e=a(8108);this.input=e.readFileSync(this.input.slice(7))}return new sr(this.input,this.options)}}class su extends r8{constructor(e,t={}){super(),this.url=e,this.fileOptions=t}async iterator(){return so(this.url)?new sl(this.url,this.fileOptions).iterator():ss(this.url,this.fileOptions)}}function sh(e,t={}){return new r3(new su(e),t)}function sd(e){let t=new rA(e);return rH(async()=>t)}function sp(e){return rH(async()=>{let t=await e();return new rA(()=>t.next())})}async function sc(e,t){return r5.create(e,t)}async function sf(e){return r4.create(e)}let sm="4.22.0";var sg=a(12493);let sx=f.kpo.whereImpl;class sb extends f.uI_{nextDataId(){return sb.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new f.GJx(this,(0,f.Hi9)())}write(e,t,a){this.firstUse&&(this.firstUse=!1,(0,f._K2)().get("IS_NODE")&&f.C0T.warn("\n============================\nHi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. \n============================"));let n={id:this.nextDataId()};return this.data.set(n,{values:e,dtype:a,refCount:1}),n}makeTensorInfo(e,t,a){let n;if("string"===t&&null!=a&&a.length>0&&f.ZSL.isString(a[0])){let r=a.map(e=>f.ZSL.encodeString(e));n=this.write(r,e,t)}else n=this.write(a,e,t);return{dataId:n,shape:e,dtype:t}}refCount(e){return this.data.has(e)?this.data.get(e).refCount:0}incRef(e){let t=this.data.get(e);t.refCount++}decRef(e){if(this.data.has(e)){let t=this.data.get(e);t.refCount--}}move(e,t,a,n,r){this.data.set(e,{values:t,dtype:n,refCount:r})}numDataIds(){return this.data.numDataIds()}async read(e){return this.readSync(e)}readSync(e){let{dtype:t,complexTensorInfos:a}=this.data.get(e);if("complex64"===t){let e=this.readSync(a.real.dataId),t=this.readSync(a.imag.dataId);return f.C0T.mergeRealAndImagArrays(e,t)}return f.ZSL.convertBackendValuesAndArrayBuffer(this.data.get(e).values,t)}bufferSync(e){let t=this.readSync(e.dataId);if("string"===e.dtype)try{let a=t.map(e=>f.ZSL.decodeString(e));return(0,f.ra8)(e.shape,e.dtype,a)}catch(e){throw Error("Failed to decode encoded string bytes into utf-8")}return(0,f.ra8)(e.shape,e.dtype,t)}makeOutput(e,t,a){return(0,f.Hi9)().makeTensorFromTensorInfo(this.makeTensorInfo(t,a,e),this)}disposeData(e,t=!1){if(this.data.has(e)){if(this.data.get(e).refCount--,!t&&this.data.get(e).refCount>0)return!1;let{complexTensorInfos:a}=this.data.get(e);null!=a&&(this.disposeData(a.real.dataId,!0),this.disposeData(a.imag.dataId,!0)),this.data.delete(e)}return!0}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}async time(e){let t=f.ZSL.now();return e(),{kernelMs:f.ZSL.now()-t}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(e){(0,sg.C)([e],"where");let t=this.readSync(e.dataId);return sx(e.shape,t)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}}sb.nextDataId=0;var sy=a(8483);let sv="4.22.0";(0,f.gJX)("cpu",()=>new sb,1);var sC=a(42329);let sw=(0,sC.v)(f.Pah,e=>e>=0?e:Math.exp(e)-1),sI={kernelName:f.Pah,backendName:"cpu",kernelFunc:sw};var sS=a(59607);function sk(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{alpha:s}=n;(0,sg.C)([r],"leakyRelu");let i=f.ZSL.sizeFromShape(r.shape),o=a.data.get(r.dataId).values,l=f.ZSL.getTypedArrayFromDType("float32",i);for(let e=0;e<o.length;e++)l[e]=o[e]<0?s*o[e]:o[e];return a.makeTensorInfo(r.shape,"float32",l)}let sN={kernelName:f.X0$,backendName:"cpu",kernelFunc:sk};var sT=a(90612);let s$=(0,sT.Z)((e,t)=>e<0?t*e:e);function sE(e){let{inputs:t,backend:a}=e,{x:n,alpha:r}=t;(0,sg.C)([n,r],"prelu");let s=a.data.get(n.dataId).values,i=a.data.get(r.dataId).values,[o,l]=s$(n.shape,r.shape,s,i,"float32");return a.makeTensorInfo(l,"float32",o)}let sF={kernelName:f.Ncv,backendName:"cpu",kernelFunc:sE},sA=(0,sC.v)(f.fUj,e=>Math.max(0,e)),sR={kernelName:f.fUj,backendName:"cpu",kernelFunc:sA},sD=(0,sC.v)(f.P_L,e=>Math.min(Math.max(0,e),6)),sL={kernelName:f.P_L,backendName:"cpu",kernelFunc:sD};var sO=a(30147);function s_(e,t,a,n,r){if("linear"===a)return(0,sS.D)({inputs:{x:t},backend:e});if("relu"===a)return sA({inputs:{x:t},backend:e});if("elu"===a)return sw({inputs:{x:t},backend:e});if("relu6"===a)return sD({inputs:{x:t},backend:e});if("prelu"===a)return sE({inputs:{x:t,alpha:n},backend:e});else if("leakyrelu"===a)return sk({inputs:{x:t},backend:e,attrs:{alpha:r}});else if("sigmoid"===a)return(0,sO.ry)({inputs:{x:t},backend:e});throw Error(`Activation ${a} has not been implemented for the CPU backend.`)}var sP=a(91944);function sM(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{shape:s}=n,i=f.ZSL.sizeFromShape(r.shape),o=f.ZSL.inferFromImplicitShape(s,i),l=f.ZSL.sizeFromShape(o);f.ZSL.assert(i===l,()=>`The new shape (${o}) has ${l} elements and the old shape (${r.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`),a.incRef(r.dataId);let u=a.data.get(r.dataId);if(null!=u.complexTensorInfos){let e=u.complexTensorInfos.real,t=u.complexTensorInfos.imag;e.shape=o,t.shape=o}return{dataId:r.dataId,shape:o,dtype:r.dtype}}let sz={kernelName:f.R23,backendName:"cpu",kernelFunc:sM};function sW(e){let{inputs:t,backend:a,attrs:n}=e,{a:r,b:s}=t,{transposeA:i,transposeB:o}=n;(0,sg.C)([r,s],"matMul");let l=r.shape.length,u=s.shape.length,h=i?r.shape[l-2]:r.shape[l-1],d=o?s.shape[u-1]:s.shape[u-2],p=i?r.shape[l-1]:r.shape[l-2],c=o?s.shape[u-2]:s.shape[u-1],m=r.shape.slice(0,-2),g=s.shape.slice(0,-2),x=f.ZSL.sizeFromShape(m),b=f.ZSL.sizeFromShape(g),y=f.ZEY.assertAndGetBroadcastShape(r.shape.slice(0,-2),s.shape.slice(0,-2)).concat([p,c]);f.ZSL.assert(h===d,()=>`Error in matMul: inner shapes (${h}) and (${d}) of Tensors with shapes ${r.shape} and ${s.shape} and transposeA=${i} and transposeB=${o} must match.`);let v=sM({inputs:{x:r},backend:a,attrs:{shape:i?[x,h,p]:[x,p,h]}}),C=sM({inputs:{x:s},backend:a,attrs:{shape:o?[b,c,d]:[b,d,c]}}),w=i?v.shape[1]:v.shape[2],I=i?v.shape[2]:v.shape[1],S=o?C.shape[1]:C.shape[2],k=Math.max(x,b),N=a.data.get(v.dataId).values,T=a.data.get(C.dataId).values,$=f.ZSL.computeStrides(v.shape),E=f.ZSL.computeStrides(C.shape),[F,A,R]=i?[$[0],1,$[1]]:[$[0],$[1],1],[D,L,O]=o?[1,E[1],E[0]]:[E[1],1,E[0]],_=I*S,P=(0,f.ra8)([k,I,S],v.dtype),M=P.values,z=a.blockSize;for(let e=0;e<k;e++){let t=e%x,a=e%b;for(let n=0;n<I;n+=z){let r=Math.min(n+z,I);for(let s=0;s<S;s+=z){let i=Math.min(s+z,S);for(let o=0;o<w;o+=z){let l=Math.min(o+z,w);for(let u=n;u<r;u++)for(let n=s;n<i;n++){let r=0;for(let e=o;e<l;e++)r+=N[t*F+u*A+e*R]*T[e*D+n*L+a*O];M[e*_+(u*S+n)]+=r}}}}}return a.disposeIntermediateTensorInfo(v),a.disposeIntermediateTensorInfo(C),a.makeTensorInfo(y,P.dtype,P.values)}let sB={kernelName:f.jAQ,backendName:"cpu",kernelFunc:sW},sV={kernelName:f.Dr,backendName:"cpu",kernelFunc:function(e){let t,a,n,{inputs:r,backend:s,attrs:i}=e,{a:o,b:l,bias:u,preluActivationWeights:h}=r,{transposeA:d,transposeB:p,activation:c,leakyreluAlpha:f}=i,m=[];for(let e of(t=sW({inputs:{a:o,b:l},attrs:{transposeA:d,transposeB:p},backend:s}),u&&(a=(0,sP.WQ)({inputs:{a:t,b:u},backend:s}),m.push(t),t=a),c&&(n=s_(s,t,c,h,f),m.push(t),t=n),m))s.disposeIntermediateTensorInfo(e);return t}};var sU=a(67143);let sG=(0,sC.v)(f.Vvy,e=>Math.acos(e)),sZ={kernelName:f.Vvy,backendName:"cpu",kernelFunc:sG},sQ=(0,sC.v)(f.PH8,e=>Math.acosh(e)),sH={kernelName:f.PH8,backendName:"cpu",kernelFunc:sQ},sK={kernelName:f.EkD,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e;(0,sg.C)(t,"addN");let n=t.map(e=>a.data.get(e.dataId).values),r=(0,f.ra8)(t[0].shape,t[0].dtype),s=r.values;for(let e=0;e<t.length;e++){let t=n[e];for(let e=0;e<s.length;e++)s[e]+=t[e]}return a.makeTensorInfo(r.shape,r.dtype,r.values)}};var sj=a(15744);let sX={kernelName:f.u8Z,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,keepDims:i}=n;(0,sg.C)(r,"all");let o=f.ZSL.parseAxisParam(s,r.shape),l=o,u=f.C0T.getAxesPermutation(l,r.shape.length),h=r;null!=u&&(h=(0,sj.m)({inputs:{x:r},backend:a,attrs:{perm:u}}),l=f.C0T.getInnerMostAxes(l.length,r.shape.length)),f.C0T.assertAxesAreInnerMostDims("all",l,h.shape.length);let[d,p]=f.C0T.computeOutAndReduceShapes(h.shape,l),c=f.ZSL.sizeFromShape(p),m=f.ZSL.makeZerosTypedArray(f.ZSL.sizeFromShape(d),h.dtype),g=a.data.get(h.dataId).values;for(let e=0;e<m.length;++e){let t=e*c,a=g[t];for(let e=0;e<c;++e){let n=g[t+e];a=a&&n}m[e]=a}null!=u&&a.disposeIntermediateTensorInfo(h);let x=a.makeTensorInfo(d,h.dtype,m);if(i){let e=sM({inputs:{x:x},backend:a,attrs:{shape:f.C0T.expandShapeToKeepDim(d,o)}});return a.disposeIntermediateTensorInfo(x),e}return x}},sq={kernelName:f.FSt,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,keepDims:i}=n;(0,sg.C)(r,"any");let o=f.ZSL.parseAxisParam(s,r.shape),l=o,u=f.C0T.getAxesPermutation(l,r.shape.length),h=r;null!=u&&(h=(0,sj.m)({inputs:{x:r},backend:a,attrs:{perm:u}}),l=f.C0T.getInnerMostAxes(l.length,r.shape.length)),f.C0T.assertAxesAreInnerMostDims("any",l,h.shape.length);let[d,p]=f.C0T.computeOutAndReduceShapes(h.shape,l),c=f.ZSL.sizeFromShape(p),m=f.ZSL.makeZerosTypedArray(f.ZSL.sizeFromShape(d),h.dtype),g=a.data.get(h.dataId).values;for(let e=0;e<m.length;++e){let t=e*c,a=g[t];for(let e=0;e<c;++e){let n=g[t+e];a=a||n}m[e]=a}null!=u&&a.disposeIntermediateTensorInfo(h);let x=a.makeTensorInfo(d,h.dtype,m);if(i){let e=sM({inputs:{x:x},backend:a,attrs:{shape:f.C0T.expandShapeToKeepDim(d,o)}});return a.disposeIntermediateTensorInfo(x),e}return x}},sJ={kernelName:f.Jp_,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s}=n;(0,sg.C)(r,"argMax");let i=f.ZSL.parseAxisParam(s,r.shape),o=f.C0T.getAxesPermutation(i,r.shape.length),l=r,u=[];null!=o&&(u.push(l=(0,sj.m)({inputs:{x:r},backend:a,attrs:{perm:o}})),i=f.C0T.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],f.C0T.assertAxesAreInnerMostDims("argMax",i,l.shape.length);let[h,d]=f.C0T.computeOutAndReduceShapes(l.shape,i),p=f.ZSL.sizeFromShape(h),c=f.ZSL.makeZerosTypedArray(p,"int32"),m=f.ZSL.sizeFromShape(d),g=a.data.get(l.dataId).values;for(let e=0;e<c.length;++e){let t=e*m,a=g[t],n=0;for(let e=0;e<m;++e){let r=g[t+e];r>a&&(a=r,n=e)}c[e]=n}return u.forEach(e=>a.disposeIntermediateTensorInfo(e)),a.makeTensorInfo(h,"int32",c)}},sY={kernelName:f.p_m,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s}=n;(0,sg.C)(r,"argMin");let i=f.ZSL.parseAxisParam(s,r.shape),o=f.C0T.getAxesPermutation(i,r.shape.length),l=r,u=[];null!=o&&(u.push(l=(0,sj.m)({inputs:{x:r},backend:a,attrs:{perm:o}})),i=f.C0T.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],f.C0T.assertAxesAreInnerMostDims("argMin",i,l.shape.length);let[h,d]=f.C0T.computeOutAndReduceShapes(l.shape,i),p=f.ZSL.sizeFromShape(h),c=f.ZSL.makeZerosTypedArray(p,"int32"),m=f.ZSL.sizeFromShape(d),g=a.data.get(l.dataId).values;for(let e=0;e<c.length;++e){let t=e*m,a=g[t],n=0;for(let e=0;e<m;++e){let r=g[t+e];r<a&&(a=r,n=e)}c[e]=n}return u.forEach(e=>a.disposeIntermediateTensorInfo(e)),a.makeTensorInfo(h,"int32",c)}},s0=(0,sC.v)(f.QKF,e=>Math.asin(e)),s1={kernelName:f.QKF,backendName:"cpu",kernelFunc:s0},s2=(0,sC.v)(f.epO,e=>Math.asinh(e)),s3={kernelName:f.epO,backendName:"cpu",kernelFunc:s2},s4=(0,sC.v)(f.TyE,e=>Math.atan(e)),s5={kernelName:f.TyE,backendName:"cpu",kernelFunc:s4};var s8=a(18027);let s9=(0,sT.Z)((e,t)=>Math.atan2(e,t)),s6=(0,s8.j)(f.lxb,s9),s7={kernelName:f.lxb,backendName:"cpu",kernelFunc:s6},ie=(0,sC.v)(f.zP9,e=>Math.atanh(e)),it={kernelName:f.zP9,backendName:"cpu",kernelFunc:ie};function ia(e,t,a,n,r,s){let i=r.strideHeight,o=r.strideWidth,l=r.dilationHeight,u=r.dilationWidth,h=r.effectiveFilterHeight,d=r.effectiveFilterWidth,p=r.padInfo.top,c=r.padInfo.left,m="max"===s?-1/0:1/0,g=(0,f.ra8)(r.outShape,a),x=g.values,b=r.outShape[1]*r.outShape[2]*r.outShape[3],y=r.outShape[2]*r.outShape[3],v=r.outShape[3];for(let t=0;t<r.batchSize;++t){let a=t*b,f=t*n[0];for(let t=0;t<r.inChannels;++t)for(let g=0;g<r.outHeight;++g){let b=g*i-p,C=Math.max(0,b),w=Math.min(r.inHeight,h+b),I=a+g*y;for(let a=0;a<r.outWidth;++a){let i=a*o-c,h=Math.max(0,i),p=Math.min(r.inWidth,d+i),g=m,b=0,y=0;for(let a=C;a<w;a+=l){let r=f+a*n[1];for(let a=h;a<p;a+=u){let i=e[r+a*n[2]+t];"max"===s&&i>g?g=i:"avg"===s&&(b+=i,y++)}if(isNaN(g))break}x[I+a*v+t]="avg"===s?b/y:g}}}return g}function ir(e,t,a,n,r=!1,s=!1){let i=(0,f.ra8)(n.outShape,"int32"),o=n.strideHeight,l=n.strideWidth,u=n.dilationHeight,h=n.dilationWidth,d=n.effectiveFilterHeight,p=n.effectiveFilterWidth,c=n.padInfo.top,m=n.padInfo.left,g=(0,f.ra8)(t,a,e);for(let e=0;e<n.batchSize;++e)for(let t=0;t<n.inChannels;++t)for(let a=0;a<n.outHeight;++a){let f=a*o-c,x=f;for(;x<0;)x+=u;let b=Math.min(n.inHeight,d+f);for(let o=0;o<n.outWidth;++o){let d=o*l-m,c=d;for(;c<0;)c+=h;let y=Math.min(n.inWidth,p+d),v=-1/0,C=-1;for(let a=x;a<b;a+=u){let i=a-f;for(let o=c;o<y;o+=h){let l=o-d,u=g.get(e,a,o,t);u>v&&(v=u,C=r?s?((e*n.inHeight+a)*n.inWidth+o)*n.inChannels+t:(a*n.inWidth+o)*n.inChannels+t:i*p+l)}}i.set(C,e,a,o,t)}}return i}function is(e,t,a,n,r,s){let i=r.strideDepth,o=r.strideHeight,l=r.strideWidth,u=r.dilationDepth,h=r.dilationHeight,d=r.dilationWidth,p=r.effectiveFilterDepth,c=r.effectiveFilterHeight,m=r.effectiveFilterWidth,g=r.padInfo.front,x=r.padInfo.top,b=r.padInfo.left,y="max"===s?-1/0:1/0,v=(0,f.ra8)(r.outShape,a),C=v.values,w=r.outShape[1]*r.outShape[2]*r.outShape[3]*r.outShape[4],I=r.outShape[2]*r.outShape[3]*r.outShape[4],S=r.outShape[3]*r.outShape[4],k=r.outShape[4];for(let t=0;t<r.batchSize;++t){let a=t*w,f=t*n[0];for(let t=0;t<r.inChannels;++t)for(let v=0;v<r.outDepth;++v){let w=v*i-g,N=w;for(;N<0;)N+=u;let T=Math.min(r.inDepth,p+w),$=a+v*I;for(let a=0;a<r.outHeight;++a){let i=a*o-x,p=i;for(;p<0;)p+=h;let g=Math.min(r.inHeight,c+i),v=$+a*S;for(let a=0;a<r.outWidth;++a){let i=a*l-b,o=i;for(;o<0;)o+=d;let c=Math.min(r.inWidth,m+i),x=v+a*k,w=y,I=0,S=0;for(let a=N;a<T;a+=u){let r=f+a*n[1];for(let a=p;a<g;a+=h){let i=r+a*n[2];for(let a=o;a<c;a+=d){let r=e[i+a*n[3]+t];if("max"===s&&r>w?w=r:"avg"===s&&(I+=r,S++),isNaN(w))break}if(isNaN(w))break}if(isNaN(w))break}C[x+t]="avg"===s?I/Math.max(S,1):w}}}}return v}let ii={kernelName:f.ho8,backendName:"cpu",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a;(0,sg.C)(s,"avgPool");let{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=r;f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(o,1),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${o} and dilations '1'`);let h=f.C0T.computePool2DInfo(s.shape,i,o,1,l,u);if(1===h.filterWidth&&1===h.filterHeight&&f.ZSL.arraysEqual(h.inShape,h.outShape))t=(0,sS.D)({inputs:{x:s},backend:n});else{let e=n.data.get(s.dataId).values,a=f.ZSL.computeStrides(s.shape),r=ia(e,s.shape,s.dtype,a,h,"avg");t=n.makeTensorInfo(h.outShape,s.dtype,r.values)}return t}},io={kernelName:f.cS,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{filterSize:s,strides:i,pad:o,dimRoundingMode:l,dataFormat:u}=n;(0,sg.C)(r,"avgPool3d");let h=f.C0T.computePool3DInfo(r.shape,s,i,1,o,l,u),d=is(a.data.get(r.dataId).values,r.shape,r.dtype,f.ZSL.computeStrides(r.shape),h,"avg");return a.makeTensorInfo(d.shape,"float32",d.values)}},il={kernelName:f.wwC,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s}=t,{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=n;(0,sg.C)([r,s],"avgPool3DGrad");let h=f.C0T.computePool3DInfo(s.shape,i,o,1,l,u),d=h.strideDepth,p=h.strideHeight,c=h.strideWidth,m=h.filterDepth,g=h.filterHeight,x=h.filterWidth,b=h.dilationDepth,y=h.dilationHeight,v=h.dilationWidth,C=h.effectiveFilterDepth,w=h.effectiveFilterHeight,I=h.effectiveFilterWidth,S=C-1-h.padInfo.front,k=I-1-h.padInfo.left,N=w-1-h.padInfo.top,T=(0,f.ra8)(s.shape,"float32"),$=1/(m*g*x),E=a.bufferSync(r);for(let e=0;e<h.batchSize;++e)for(let t=0;t<h.inChannels;++t)for(let a=0;a<h.inDepth;++a)for(let n=0;n<h.inHeight;++n)for(let r=0;r<h.inWidth;++r){let s=a-S,i=n-N,o=r-k,l=0;for(let a=0;a<C;a+=b){let n=(s+a)/d;if(!(n<0)&&!(n>=h.outDepth)&&Math.floor(n)===n)for(let a=0;a<w;a+=y){let r=(i+a)/p;if(!(r<0)&&!(r>=h.outHeight)&&Math.floor(r)===r)for(let a=0;a<I;a+=v){let s=(o+a)/c;s<0||s>=h.outWidth||Math.floor(s)!==s||(l+=E.get(e,n,r,s,t))}}}T.set(l*$,e,a,n,r,t)}return a.makeTensorInfo(T.shape,T.dtype,T.values)}},iu={kernelName:f.VCH,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s}=t;(0,sg.C)([r,s],"avgPoolGrad");let{filterSize:i,strides:o,pad:l}=n,u=f.C0T.computePool2DInfo(s.shape,i,o,1,l),h=u.strideHeight,d=u.strideWidth,p=u.filterHeight,c=u.filterWidth,m=u.dilationHeight,g=u.dilationWidth,x=u.effectiveFilterHeight,b=u.effectiveFilterWidth,y=b-1-u.padInfo.left,v=x-1-u.padInfo.top,C=(0,f.ra8)(s.shape,"float32"),w=1/(p*c),I=a.data.get(r.dataId).values,S=(0,f.ra8)(r.shape,"float32",I);for(let e=0;e<u.batchSize;++e)for(let t=0;t<u.inChannels;++t)for(let a=0;a<u.inHeight;++a)for(let n=0;n<u.inWidth;++n){let r=a-v,s=n-y,i=0;for(let a=0;a<x;a+=m){let n=(r+a)/h;if(!(n<0)&&!(n>=u.outHeight)&&Math.floor(n)===n)for(let a=0;a<b;a+=g){let r=(s+a)/d;r<0||r>=u.outWidth||Math.floor(r)!==r||(i+=S.get(e,n,r,t))}}C.set(i*w,e,a,n,t)}return a.makeTensorInfo(C.shape,C.dtype,C.values)}},ih={kernelName:f.i5R,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,scale:s,offset:i,mean:o,variance:l}=t;f.ZSL.assert(o.shape.length===l.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),f.ZSL.assert(null==i||o.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),f.ZSL.assert(null==s||o.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),(0,sg.C)([r,o,l,s,i],"batchNorm");let{varianceEpsilon:u}=n;null==u&&(u=.001);let h=a.data.get(r.dataId).values,d=a.data.get(o.dataId).values,p=a.data.get(l.dataId).values,c=s?a.data.get(s.dataId).values:new Float32Array([1]),m=i?a.data.get(i.dataId).values:new Float32Array([0]),g=new Float32Array(h.length),x=m.length,b=c.length,y=p.length,v=d.length,C=0,w=0,I=0,S=0;for(let e=0;e<h.length;++e)g[e]=m[C++]+(h[e]-d[w++])*c[I++]/Math.sqrt(p[S++]+u),C>=x&&(C=0),w>=v&&(w=0),I>=b&&(I=0),S>=y&&(S=0);return a.makeTensorInfo(r.shape,r.dtype,g)}};var id=a(5401);let ip={kernelName:f.Ik2,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{blockShape:s,crops:i}=n;(0,sg.C)([r],"batchToSpaceND");let o=s.reduce((e,t)=>e*t),l=f.C0T.getReshaped(r.shape,s,o),u=f.C0T.getPermuted(l.length,s.length),h=f.C0T.getReshapedPermuted(r.shape,s,o),d=f.C0T.getSliceBeginCoords(i,s.length),p=f.C0T.getSliceSize(h,i,s.length),c=sM({inputs:{x:r},backend:a,attrs:{shape:l}}),m=(0,sj.m)({inputs:{x:c},backend:a,attrs:{perm:u}}),g=sM({inputs:{x:m},backend:a,attrs:{shape:h}}),x=(0,id.di)({inputs:{x:g},backend:a,attrs:{begin:d,size:p}});return a.disposeIntermediateTensorInfo(c),a.disposeIntermediateTensorInfo(m),a.disposeIntermediateTensorInfo(g),x}};var ic=a(75696);let im={kernelName:f.N4F,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,weights:s}=t,{size:i}=n,o=a.data.get(r.dataId).values,l=a.data.get(s.dataId).values,u=(0,ic.X)(o,l,s.dtype,s.shape,i);return a.makeTensorInfo([i],s.dtype,u)}};var ig=a(6317);let ix={kernelName:f.vj7,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{s0:n,s1:r}=t,s=a.data.get(n.dataId).values,i=a.data.get(r.dataId).values,o=f.C0T.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return a.makeTensorInfo([o.length],"int32",Int32Array.from(o))}};var ib=a(25530),iy=a(2612);let iv=(0,sC.v)(f.vaV,(e,t)=>e>t.clipValueMax?t.clipValueMax:e<t.clipValueMin?t.clipValueMin:e),iC={kernelName:f.vaV,backendName:"cpu",kernelFunc:iv};var iw=a(26883);let iI={kernelName:f.$zE,backendName:"cpu",kernelFunc:e=>{let{x:t}=e.inputs,a=e.backend,n=new Float32Array(f.ZSL.sizeFromShape(t.shape)),r=a.data.get(t.dataId),s=r.complexTensorInfos.real,i=r.complexTensorInfos.imag,o=a.data.get(s.dataId).values,l=a.data.get(i.dataId).values;for(let e=0;e<o.length;e++){let t=o[e],a=l[e];n[e]=Math.hypot(t,a)}return a.makeOutput(n,t.shape,"float32")}};var iS=a(5268);function ik(e){let{inputs:t,backend:a}=e,{input:n}=t,r=a.data.get(n.dataId).complexTensorInfos.imag,s=a.data.get(r.dataId).values;return a.makeTensorInfo(r.shape,r.dtype,s)}let iN={kernelName:f.dv8,backendName:"cpu",kernelFunc:ik};var iT=a(66837);function i$(e){let{inputs:t,backend:a,attrs:n}=e,{axis:r}=n,s=f.ZSL.parseAxisParam(r,t[0].shape)[0],i=t.map(e=>e.shape);f.C0T.assertParamsConsistent(i,s);let o=f.C0T.computeOutShape(t.map(e=>e.shape),s);if(0===f.ZSL.sizeFromShape(o))return a.makeTensorInfo(o,t[0].dtype,[]);let l=t.filter(e=>f.ZSL.sizeFromShape(e.shape)>0);if(1===l.length)return(0,sS.D)({inputs:{x:l[0]},backend:a});if("complex64"===l[0].dtype){let e=l.map(e=>(0,iT.x)({inputs:{input:e},backend:a})),t=l.map(e=>ik({inputs:{input:e},backend:a})),n=i$({inputs:e,backend:a,attrs:{axis:s}}),r=i$({inputs:t,backend:a,attrs:{axis:s}}),i=(0,iw.f)({inputs:{real:n,imag:r},backend:a});return e.forEach(e=>a.disposeIntermediateTensorInfo(e)),t.forEach(e=>a.disposeIntermediateTensorInfo(e)),a.disposeIntermediateTensorInfo(n),a.disposeIntermediateTensorInfo(r),i}let u=l.map(e=>{let t=f.ZSL.sizeFromShape(e.shape.slice(s));return sM({inputs:{x:e},backend:a,attrs:{shape:[-1,t]}})}),h=u.map(e=>({vals:a.data.get(e.dataId).values,shape:e.shape}));o=f.C0T.computeOutShape(u.map(e=>e.shape),1);let d=1===u[0].shape[0],p=(0,iS.h)(h,o,t[0].dtype,d),c=f.C0T.computeOutShape(l.map(e=>e.shape),s),m=a.makeTensorInfo(c,t[0].dtype,p);return u.forEach(e=>a.disposeIntermediateTensorInfo(e)),m}let iE={kernelName:f.$dB,backendName:"cpu",kernelFunc:i$};function iF(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,filter:s}=t,{strides:i,pad:o,dataFormat:l,dilations:u,dimRoundingMode:h}=n;(0,sg.C)([r,s],"conv2d");let d=f.C0T.convertConv2DDataFormat(l),p=f.C0T.computeConv2DInfo(r.shape,s.shape,i,u,o,h,!1,d),c=p.filterHeight,m=p.filterWidth,g=p.dilationHeight,x=p.dilationWidth,b=p.padInfo.left,y=p.padInfo.top,v="channelsLast"===p.dataFormat,C=new f.ylz(p.outShape,r.dtype),w=f.ZSL.computeStrides(r.shape),I=f.ZSL.computeStrides(s.shape),S=w[0],k=v?w[1]:w[2],N=v?w[2]:1,T=v?1:w[1],$=C.strides[0],E=v?C.strides[1]:C.strides[2],F=v?C.strides[2]:1,A=v?1:C.strides[1],R=a.data.get(r.dataId).values,D=a.data.get(s.dataId).values,L=C.values;for(let e=0;e<p.batchSize;++e){let t=e*S,a=e*$;for(let e=0;e<p.outHeight;++e){let n=a+e*E,r=e*p.strideHeight-y;for(let e=0;e<c;++e){let a=r+e*g;if(a<0||a>=p.inHeight)continue;let s=e*I[0],i=t+a*k;for(let e=0;e<p.outWidth;++e){let t=n+e*F,a=e*p.strideWidth-b;for(let e=0;e<m;++e){let n=a+e*x;if(n<0||n>=p.inWidth)continue;let r=s+e*I[1],o=i+n*N,l=r;for(let e=0;e<p.inChannels;++e){let a=R[o+e*T];for(let e=0;e<p.outChannels;++e)L[t+e*A]+=a*D[l+e];l+=p.outChannels}}}}}}return a.makeTensorInfo(C.shape,C.dtype,L)}let iA={kernelName:f.p2J,backendName:"cpu",kernelFunc:iF},iR={kernelName:f.rFm,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,dy:s}=t,{strides:i,pad:o,dataFormat:l,dimRoundingMode:u,filterShape:h}=n;(0,sg.C)([r,s],"conv2dBackpropFilter");let d=f.C0T.convertConv2DDataFormat(l),p=f.C0T.computeConv2DInfo(r.shape,h,i,1,o,u,!1,d),{strideHeight:c,strideWidth:m,filterHeight:g,filterWidth:x}=p,b="channelsLast"===p.dataFormat,y=new f.ylz(p.filterShape,"float32"),v=p.padInfo.left,C=p.padInfo.top,w=a.data.get(r.dataId).values,I=a.data.get(s.dataId).values,S=new f.ylz(r.shape,r.dtype,w),k=new f.ylz(s.shape,s.dtype,I);for(let e=0;e<g;++e){let t=Math.max(0,Math.ceil((C-e)/c)),a=Math.min(p.outHeight,(p.inHeight+C-e)/c);for(let n=0;n<x;++n){let r=Math.max(0,Math.ceil((v-n)/m)),s=Math.min(p.outWidth,(p.inWidth+v-n)/m);for(let i=0;i<p.inChannels;++i)for(let o=0;o<p.outChannels;++o){let l=0;for(let u=0;u<p.batchSize;++u)for(let h=t;h<a;++h){let t=e+h*c-C;for(let e=r;e<s;++e){let a=n+e*m-v;b?l+=S.get(u,t,a,i)*k.get(u,h,e,o):l+=S.get(u,i,t,a)*k.get(u,o,h,e)}}y.set(l,e,n,i,o)}}}return a.makeTensorInfo(y.shape,y.dtype,y.values)}},iD={kernelName:f.jfg,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,filter:s}=t,{inputShape:i,strides:o,pad:l,dataFormat:u,dimRoundingMode:h}=n;(0,sg.C)([r,s],"conv2dBackpropInput");let d=f.ZSL.computeStrides(s.shape),p=f.ZSL.computeStrides(r.shape),c=f.C0T.convertConv2DDataFormat(u),m=f.C0T.computeConv2DInfo(i,s.shape,o,1,l,h,!1,c),g=new f.ylz(m.inShape,"float32"),x=g.values,b=a.data.get(r.dataId).values,y=a.data.get(s.dataId).values,[v,C,w]=d,{batchSize:I,filterHeight:S,filterWidth:k,inChannels:N,inHeight:T,inWidth:$,outChannels:E,outHeight:F,outWidth:A,strideHeight:R,strideWidth:D}=m;c=m.dataFormat;let L=S-1-m.padInfo.top,O=k-1-m.padInfo.left,_="channelsLast"===c,P=g.strides[0],M=_?g.strides[1]:g.strides[2],z=_?g.strides[2]:1,W=_?1:g.strides[1],B=p[0],V=_?p[1]:p[2],U=_?p[2]:1,G=_?1:p[1];for(let e=0;e<I;++e)for(let t=0;t<N;++t)for(let a=0;a<T;++a){let n=a-L,r=Math.max(0,Math.ceil(n/R)),s=Math.min(F,(S+n)/R);for(let i=0;i<$;++i){let o=i-O,l=Math.max(0,Math.ceil(o/D)),u=Math.min(A,(k+o)/D),h=0;for(let a=r;a<s;++a){let r=a*R-n;for(let n=l;n<u;++n){let s=n*D-o,i=B*e+V*a+U*n,l=v*(S-1-r)+C*(k-1-s)+w*t;for(let e=0;e<E;++e)h+=b[i+G*e]*y[l+e]}}x[P*e+M*a+z*i+W*t]=h}}return a.makeTensorInfo(g.shape,g.dtype,g.values)}},iL={kernelName:f.A1h,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,filter:s}=t,{strides:i,pad:o,dilations:l}=n;(0,sg.C)([r,s],"conv3d");let u=f.C0T.computeConv3DInfo(r.shape,s.shape,i,l,o),{filterDepth:h,filterHeight:d,filterWidth:p,dilationDepth:c,dilationHeight:m,dilationWidth:g,padInfo:x}=u,b=x.front,y=x.left,v=x.top,C=new f.ylz(u.outShape,r.dtype),w=a.data.get(r.dataId).values,I=a.data.get(s.dataId).values,S=C.values,k=f.ZSL.computeStrides(r.shape),N=f.ZSL.computeStrides(s.shape);for(let e=0;e<u.batchSize;++e){let t=e*k[0],a=e*C.strides[0];for(let e=0;e<u.outDepth;++e){let n=a+e*C.strides[1],r=e*u.strideDepth-b;for(let e=0;e<h;++e){let a=r+e*c;if(a<0||a>=u.inDepth)continue;let s=e*N[0],i=t+a*k[1];for(let e=0;e<u.outHeight;++e){let t=n+e*C.strides[2],a=e*u.strideHeight-v;for(let e=0;e<d;++e){let n=a+e*m;if(n<0||n>=u.inHeight)continue;let r=s+e*N[1],o=i+n*k[2];for(let e=0;e<u.outWidth;++e){let a=t+e*u.outChannels,n=e*u.strideWidth-y;for(let e=0;e<p;++e){let t=n+e*g;if(t<0||t>=u.inWidth)continue;let s=r+e*N[2],i=o+t*u.inChannels,l=s;for(let e=0;e<u.inChannels;++e){let t=w[i+e];for(let e=0;e<u.outChannels;++e)S[a+e]+=t*I[l+e];l+=u.outChannels}}}}}}}}return a.makeTensorInfo(C.shape,C.dtype,C.values)}},iO={kernelName:f.iGz,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,dy:s}=t,{strides:i,pad:o,filterShape:l}=n;(0,sg.C)([r,s],"conv3dBackpropFilterV2");let u=f.ZSL.computeStrides(r.shape),h=f.ZSL.computeStrides(s.shape),d=f.C0T.computeConv3DInfo(r.shape,l,i,1,o),p=d.strideDepth,c=d.strideHeight,m=d.strideWidth,g=d.filterDepth,x=d.filterHeight,b=d.filterWidth,y=new f.ylz(d.filterShape,"float32"),v=y.values,[C,w,I,S]=y.strides,k=a.data.get(s.dataId).values,[N,T,$,E]=h,F=a.data.get(r.dataId).values,[A,R,D,L]=u,O=d.padInfo.front,_=d.padInfo.left,P=d.padInfo.top;for(let e=0;e<g;++e){let t=Math.max(0,Math.ceil((O-e)/p)),a=Math.min(d.outDepth,(d.inDepth+O-e)/p),n=e*C;for(let r=0;r<x;++r){let s=Math.max(0,Math.ceil((P-r)/c)),i=Math.min(d.outHeight,(d.inHeight+P-r)/c),o=r*w+n;for(let n=0;n<b;++n){let l=Math.max(0,Math.ceil((_-n)/m)),u=Math.min(d.outWidth,(d.inWidth+_-n)/m),h=n*I+o;for(let o=0;o<d.inChannels;++o){let f=o*S+h;for(let h=0;h<d.outChannels;++h){let g=0;for(let f=0;f<d.batchSize;++f){let d=f*A,x=f*N;for(let f=t;f<a;++f){let t=(e+f*p-O)*R+d,a=f*T+x;for(let e=s;e<i;++e){let s=(r+e*c-P)*D+t,i=e*$+a;for(let e=l;e<u;++e){let t=(n+e*m-_)*L+s,a=e*E+i;g+=F[t+o]*k[a+h]}}}}v[f+h]=g}}}}}return a.makeTensorInfo(y.shape,y.dtype,y.values)}},i_={kernelName:f.gC7,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,filter:s}=t,{pad:i,strides:o,inputShape:l}=n;(0,sg.C)([r],"conv3dBackpropInputV2");let u=f.ZSL.computeStrides(r.shape),h=f.ZSL.computeStrides(s.shape),d=f.C0T.computeConv3DInfo(l,s.shape,o,1,i),p=new f.ylz(d.inShape,"float32"),c=p.values,[m,g,x,b]=p.strides,y=a.data.get(r.dataId).values,[v,C,w,I]=u,S=a.data.get(s.dataId).values,[k,N,T,$]=h,{batchSize:E,filterDepth:F,filterHeight:A,filterWidth:R,inChannels:D,inDepth:L,inHeight:O,inWidth:_,outChannels:P,outDepth:M,outHeight:z,outWidth:W,strideDepth:B,strideHeight:V,strideWidth:U}=d,G=F-1-d.padInfo.front,Z=A-1-d.padInfo.top,Q=R-1-d.padInfo.left;for(let e=0;e<E;++e)for(let t=0;t<D;++t)for(let a=0;a<L;++a){let n=a-G,r=Math.max(0,Math.ceil(n/B)),s=Math.min(M,(F+n)/B);for(let i=0;i<O;++i){let o=i-Z,l=Math.max(0,Math.ceil(o/V)),u=Math.min(z,(A+o)/V);for(let h=0;h<_;++h){let d=h-Q,p=Math.max(0,Math.ceil(d/U)),f=Math.min(W,(R+d)/U),E=0;for(let a=r;a<s;++a){let r=a*B-n;for(let n=l;n<u;++n){let s=n*V-o;for(let i=p;i<f;++i){let o=i*U-d,l=v*e+C*a+w*n+I*i,u=k*(F-1-r)+N*(A-1-s)+T*(R-1-o)+$*t;for(let e=0;e<P;++e)E+=y[l+e]*S[u+e]}}}c[m*e+g*a+x*i+b*h+t]=E}}}return a.makeTensorInfo(p.shape,p.dtype,p.values)}},iP=(0,sC.v)(f.Mn0,e=>Math.cos(e)),iM={kernelName:f.Mn0,backendName:"cpu",kernelFunc:iP},iz=(0,sC.v)(f.MnK,e=>Math.cosh(e)),iW={kernelName:f.MnK,backendName:"cpu",kernelFunc:iz},iB={kernelName:f.MRQ,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{image:r,boxes:s,boxInd:i}=t,{cropSize:o,method:l,extrapolationValue:u}=n,[h,d,p,c]=r.shape,m=s.shape[0],[g,x]=o,b=(0,f.ra8)([m,g,x,c],"float32"),y=a.data.get(s.dataId).values,v=a.data.get(i.dataId).values,C=a.data.get(r.dataId).values,w=f.ZSL.computeStrides(r.shape),I=f.ZSL.computeStrides(b.shape);for(let e=0;e<m;e++){let t=4*e,a=y[t],n=y[t+1],r=y[t+2],s=y[t+3],i=v[e];if(i>=h)continue;let o=g>1?(r-a)*(d-1)/(g-1):0,f=x>1?(s-n)*(p-1)/(x-1):0;for(let t=0;t<g;t++){let h=g>1?a*(d-1)+t*o:.5*(a+r)*(d-1);if(h<0||h>d-1){for(let a=0;a<x;a++)for(let n=0;n<c;n++){let r=n+a*I[2]+t*I[1]+e*I[0];b.values[r]=u}continue}if("bilinear"===l){let a=Math.floor(h),r=Math.ceil(h),o=h-a;for(let l=0;l<x;l++){let h=x>1?n*(p-1)+l*f:.5*(n+s)*(p-1);if(h<0||h>p-1){for(let a=0;a<c;a++){let n=a+l*I[2]+t*I[1]+e*I[0];b.values[n]=u}continue}let d=Math.floor(h),m=Math.ceil(h),g=h-d;for(let n=0;n<c;n++){let s=n+d*w[2]+a*w[1]+i*w[0],u=C[s],h=C[s=n+m*w[2]+a*w[1]+i*w[0]],p=C[s=n+d*w[2]+r*w[1]+i*w[0]],c=C[s=n+m*w[2]+r*w[1]+i*w[0]],f=u+(h-u)*g,x=p+(c-p)*g;s=n+l*I[2]+t*I[1]+e*I[0],b.values[s]=f+(x-f)*o}}}else for(let a=0;a<x;++a){let r=x>1?n*(p-1)+a*f:.5*(n+s)*(p-1);if(r<0||r>p-1){for(let n=0;n<c;n++){let r=n+a*I[2]+t*I[1]+e*I[0];b.values[r]=u}continue}let o=Math.round(r),l=Math.round(h);for(let n=0;n<c;n++){let r=n+o*w[2]+l*w[1]+i*w[0],s=n+a*I[2]+t*I[1]+e*I[0];b.values[s]=C[r]}}}}return a.makeTensorInfo(b.shape,b.dtype,b.values)}},iV={kernelName:f.jj_,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,exclusive:i,reverse:o}=n;(0,sg.C)(r,"cumprod");let l=f.C0T.getAxesPermutation([s],r.shape.length),u=r;null!=l&&(u=(0,sj.m)({inputs:{x:r},backend:a,attrs:{perm:l}}));let h=f.C0T.getInnerMostAxes(1,r.shape.length)[0];if(h!==u.shape.length-1)throw Error(`backend.cumprod in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${h}`);let d=(0,f.TuY)(u.dtype,"int32"),p=f.ZSL.makeOnesTypedArray(f.ZSL.sizeFromShape(u.shape),d),c=a.data.get(u.dataId).values,m=u.shape[u.shape.length-1],g=o?(e,t)=>e+m-t-1:(e,t)=>e+t;for(let e=0;e<c.length;e+=m)for(let t=0;t<m;t++){let a=g(e,t);if(0===t)p[a]=i?1:c[a];else{let n=g(e,t-1);p[a]=i?c[n]*p[n]:c[a]*p[n]}}let x=a.makeTensorInfo(u.shape,d,p);if(null!=l){let e=f.C0T.getUndoAxesPermutation(l),t=(0,sj.m)({inputs:{x:x},backend:a,attrs:{perm:e}});return a.disposeIntermediateTensorInfo(x),a.disposeIntermediateTensorInfo(u),t}return x}},iU={kernelName:f.nY8,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,exclusive:i,reverse:o}=n;(0,sg.C)(r,"cumsum");let l=f.C0T.getAxesPermutation([s],r.shape.length),u=r;null!=l&&(u=(0,sj.m)({inputs:{x:r},backend:a,attrs:{perm:l}}));let h=f.C0T.getInnerMostAxes(1,r.shape.length)[0];if(h!==u.shape.length-1)throw Error(`backend.cumsum in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${h}`);let d=(0,f.TuY)(u.dtype,"int32"),p=f.ZSL.makeZerosTypedArray(f.ZSL.sizeFromShape(u.shape),d),c=a.data.get(u.dataId).values,m=u.shape[u.shape.length-1],g=o?(e,t)=>e+m-t-1:(e,t)=>e+t;for(let e=0;e<c.length;e+=m)for(let t=0;t<m;t++){let a=g(e,t);if(0===t)p[a]=i?0:c[a];else{let n=g(e,t-1);p[a]=i?c[n]+p[n]:c[a]+p[n]}}let x=a.makeTensorInfo(u.shape,d,p);if(null!=l){let e=f.C0T.getUndoAxesPermutation(l),t=(0,sj.m)({inputs:{x:x},backend:a,attrs:{perm:e}});return a.disposeIntermediateTensorInfo(x),a.disposeIntermediateTensorInfo(u),t}return x}},iG={kernelName:f.wNW,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,weights:s}=t,{size:i,binaryOutput:o}=n;if(1===r.shape.length){let e=a.data.get(r.dataId).values,t=a.data.get(s.dataId).values,n=(0,ic.X)(e,t,s.dtype,s.shape,i);return a.makeTensorInfo([i],s.dtype,n)}if(2===r.shape.length){let e=a.bufferSync(r),t=a.bufferSync(s),n=(0,ic.N)(e,t,i,o);return a.makeTensorInfo(n.shape,s.dtype,n.values)}throw Error(`Error in denseBincount: input must be at most rank 2, but got rank${r.shape.length}.`)}},iZ={kernelName:f.TMz,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{blockSize:s,dataFormat:i}=n;f.ZSL.assert("NHWC"===i,()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${i}`);let o=r.shape[0],l=r.shape[1],u=r.shape[2],h=r.shape[3],d=l*s,p=u*s,c=h/(s*s),m=a.data.get(r.dataId).values,g=new Float32Array(o*d*p*c),x=0;for(let e=0;e<o;++e)for(let t=0;t<d;++t){let a=Math.floor(t/s),n=t%s;for(let t=0;t<p;++t){let r=Math.floor(t/s),i=t%s,o=(n*s+i)*c;for(let t=0;t<c;++t){let n=t+o+h*(r+u*(a+l*e));g[x++]=m[n]}}}return a.makeTensorInfo([o,d,p,c],r.dtype,g)}};function iQ(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,filter:s}=t,{strides:i,pad:o,dilations:l,dimRoundingMode:u}=n;(0,sg.C)([r,s],"depthwiseConv2DNative");let h=f.ZSL.computeStrides(r.shape),d=f.ZSL.computeStrides(s.shape),p=l;null==p&&(p=[1,1]),f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(i,p),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${p}'`);let c=f.C0T.computeConv2DInfo(r.shape,s.shape,i,p,o,u,!0),{filterHeight:m,filterWidth:g,dilationHeight:x,dilationWidth:b,padInfo:y}=c,v=y.left,C=y.top,w=c.outChannels/c.inChannels,I=new f.ylz(c.outShape,r.dtype),S=a.data.get(r.dataId).values,k=a.data.get(s.dataId).values,N=I.values;for(let e=0;e<c.batchSize;++e){let t=e*h[0],a=e*I.strides[0];for(let e=0;e<c.outHeight;++e){let n=a+e*I.strides[1],r=e*c.strideHeight-C;for(let e=0;e<m;++e){let a=r+e*x;if(a<0||a>=c.inHeight)continue;let s=e*d[0],i=t+a*h[1];for(let e=0;e<c.outWidth;++e){let t=n+e*I.strides[2],a=e*c.strideWidth-v;for(let e=0;e<g;++e){let n=a+e*b;if(n<0||n>=c.inWidth)continue;let r=s+e*d[1],o=i+n*c.inChannels,l=t,u=r;for(let e=0;e<c.inChannels;++e){let t=S[o+e];for(let e=0;e<w;++e)N[l+e]+=t*k[u+e];l+=w,u+=w}}}}}}return a.makeTensorInfo(I.shape,I.dtype,I.values)}let iH={kernelName:f.tGH,backendName:"cpu",kernelFunc:iQ},iK={kernelName:f.X$8,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,dy:s}=t,{strides:i,dilations:o,pad:l,dimRoundingMode:u,filterShape:h}=n;(0,sg.C)([r,s],"depthwiseConv2dNativeBackpropFilter");let d=f.C0T.computeConv2DInfo(r.shape,h,i,o,l,u,!0),{strideHeight:p,strideWidth:c,filterHeight:m,filterWidth:g}=d,x=new f.ylz(d.filterShape,"float32"),b=d.padInfo.left,y=d.padInfo.top,v=d.outChannels/d.inChannels,C=a.data.get(r.dataId).values,w=new f.ylz(r.shape,r.dtype,C),I=a.data.get(s.dataId).values,S=new f.ylz(s.shape,s.dtype,I);for(let e=0;e<m;++e){let t=Math.max(0,Math.ceil((y-e)/p)),a=Math.min(d.outHeight,(d.inHeight+y-e)/p);for(let n=0;n<g;++n){let r=Math.max(0,Math.ceil((b-n)/c)),s=Math.min(d.outWidth,(d.inWidth+b-n)/c);for(let i=0;i<d.outChannels;++i){let o=Math.trunc(i/v),l=i%v,u=0;for(let l=0;l<d.batchSize;++l)for(let h=t;h<a;++h){let t=e+h*p-y;for(let e=r;e<s;++e){let a=n+e*c-b;u+=w.get(l,t,a,o)*S.get(l,h,e,i)}}x.set(u,e,n,o,l)}}}return a.makeTensorInfo(x.shape,x.dtype,x.values)}},ij={kernelName:f.nVu,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,filter:s}=t,{strides:i,dilations:o,pad:l,dimRoundingMode:u,inputShape:h}=n;(0,sg.C)([r,s],"depthwiseConv2DNativeBackpropInput");let d=f.ZSL.computeStrides(r.shape),p=f.ZSL.computeStrides(s.shape),c=f.C0T.computeConv2DInfo(h,s.shape,i,o,l,u,!0),m=new f.ylz(c.inShape,"float32"),g=m.values,[x,b,y]=m.strides,v=a.data.get(r.dataId).values,[C,w,I]=d,S=a.data.get(s.dataId).values,[k,N,T]=p,{batchSize:$,filterHeight:E,filterWidth:F,inChannels:A,inHeight:R,inWidth:D,outChannels:L,outHeight:O,outWidth:_,strideHeight:P,strideWidth:M}=c,z=E-1-c.padInfo.top,W=F-1-c.padInfo.left,B=L/A;for(let e=0;e<$;++e)for(let t=0;t<A;++t)for(let a=0;a<R;++a){let n=a-z,r=Math.max(0,Math.ceil(n/P)),s=Math.min(O,(E+n)/P);for(let i=0;i<D;++i){let o=i-W,l=Math.max(0,Math.ceil(o/M)),u=Math.min(_,(F+o)/M),h=0;for(let a=r;a<s;++a){let r=a*P-n;for(let n=l;n<u;++n){let s=n*M-o,i=C*e+w*a+I*n,l=k*(E-1-r)+N*(F-1-s)+T*t;for(let e=0;e<B;++e)h+=v[i+(t*B+e)]*S[l+e]}}g[x*e+b*a+y*i+t]=h}}return a.makeTensorInfo(m.shape,m.dtype,m.values)}},iX={kernelName:f.ORI,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{x:n}=t,r=f.ZSL.sizeFromShape(n.shape),s=a.data.get(n.dataId).values,i=(0,f.ra8)([r,r],n.dtype),o=i.values;for(let e=0;e<s.length;e++)o[e*r+e]=s[e];let l=[...n.shape,...n.shape];return a.makeTensorInfo(l,i.dtype,i.values)}},iq={kernelName:f.jxD,backendName:"cpu",kernelFunc:({inputs:e,backend:t,attrs:a})=>{let{x:n,filter:r}=e,{strides:s,pad:i,dilations:o}=a,l=t.data.get(n.dataId).values,u=n.shape.length,h=t.data.get(r.dataId).values,d=r.shape.length,{batchSize:p,inHeight:c,inWidth:m,inChannels:g,outHeight:x,outWidth:b,padInfo:y,strideHeight:v,strideWidth:C,filterHeight:w,filterWidth:I,dilationHeight:S,dilationWidth:k,outShape:N}=f.C0T.computeDilation2DInfo(n.shape,r.shape,s,i,"NHWC",o),T=f.ZSL.sizeFromShape(N),$=N.length,E=f.ZSL.getArrayFromDType(n.dtype,T);for(let e=0;e<p;++e)for(let t=0;t<x;++t){let a=t*v-y.top;for(let s=0;s<b;++s){let i=s*C-y.left;for(let o=0;o<g;++o){let p=Number.MIN_SAFE_INTEGER;for(let t=0;t<w;++t){let s=a+t*S;if(s>=0&&s<c)for(let a=0;a<I;++a){let c=i+a*k;if(c>=0&&c<m){let i=f.ZSL.locToIndex([e,s,c,o],u,f.ZSL.computeStrides(n.shape)),m=f.ZSL.locToIndex([t,a,o],d,f.ZSL.computeStrides(r.shape)),g=l[i]+h[m];g>p&&(p=g)}}}E[f.ZSL.locToIndex([e,t,s,o],$,f.ZSL.computeStrides(N))]=p}}}return{dataId:t.write(f.ZSL.toTypedArray(E,n.dtype),N,n.dtype),shape:N,dtype:n.dtype}}},iJ={kernelName:f.pk0,backendName:"cpu",kernelFunc:({inputs:e,backend:t,attrs:a})=>{let{x:n,filter:r,dy:s}=e,{strides:i,pad:o,dilations:l}=a,u=f.ZSL.toNestedArray(n.shape,t.data.get(n.dataId).values),h=f.ZSL.toNestedArray(r.shape,t.data.get(r.dataId).values),{batchSize:d,inHeight:p,inWidth:c,inChannels:m,outHeight:g,outWidth:x,padInfo:b,strideHeight:y,strideWidth:v,filterHeight:C,filterWidth:w,dilationHeight:I,dilationWidth:S,outShape:k}=f.C0T.computeDilation2DInfo(n.shape,r.shape,i,o,"NHWC",l);f.ZSL.assert(s.rank===k.length,()=>`Error in ${f.pk0}, dy must have the same rank as output ${k.length}, but got ${s.rank}`);let N=f.ZSL.toNestedArray(k,t.data.get(s.dataId).values),T=f.ZSL.makeZerosNestedTypedArray(r.shape,r.dtype);for(let e=0;e<d;++e)for(let t=0;t<g;++t){let a=t*y-b.top;for(let n=0;n<x;++n){let r=n*v-b.left;for(let s=0;s<m;++s){let i=Number.MIN_SAFE_INTEGER,o=0,l=0;for(let t=0;t<C;++t){let n=a+t*I;if(n>=0&&n<p)for(let a=0;a<w;++a){let d=r+a*S;if(d>=0&&d<c){let r=u[e][n][d][s]+h[t][a][s];r>i&&(i=r,o=t,l=a)}}}T[o][l][s]+=N[e][t][n][s]}}}return{dataId:t.write(f.ZSL.toTypedArray(T,n.dtype),r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}},iY={kernelName:f.bP9,backendName:"cpu",kernelFunc:({inputs:e,backend:t,attrs:a})=>{let{x:n,filter:r,dy:s}=e,{strides:i,pad:o,dilations:l}=a,u=f.ZSL.toNestedArray(n.shape,t.data.get(n.dataId).values),h=f.ZSL.toNestedArray(r.shape,t.data.get(r.dataId).values),{batchSize:d,inHeight:p,inWidth:c,inChannels:m,outHeight:g,outWidth:x,padInfo:b,strideHeight:y,strideWidth:v,filterHeight:C,filterWidth:w,dilationHeight:I,dilationWidth:S,outShape:k}=f.C0T.computeDilation2DInfo(n.shape,r.shape,i,o,"NHWC",l);f.ZSL.assert(s.rank===k.length,()=>`Error in ${f.bP9}, dy must have the same rank as output ${k.length}, but got ${s.rank}`);let N=f.ZSL.toNestedArray(k,t.data.get(s.dataId).values),T=f.ZSL.makeZerosNestedTypedArray(n.shape,n.dtype);for(let e=0;e<d;++e)for(let t=0;t<g;++t){let a=t*y-b.top;for(let n=0;n<x;++n){let r=n*v-b.left;for(let s=0;s<m;++s){let i=Number.MIN_SAFE_INTEGER,o=a<0?0:a,l=r<0?0:r;for(let t=0;t<C;++t){let n=a+t*I;if(n>=0&&n<p)for(let a=0;a<w;++a){let d=r+a*S;if(d>=0&&d<c){let r=u[e][n][d][s]+h[t][a][s];r>i&&(i=r,o=n,l=d)}}}T[e][o][l][s]+=N[e][t][n][s]}}}return{dataId:t.write(f.ZSL.toTypedArray(T,n.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}},i0={kernelName:f.XmO,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{image:r}=t,{canvas:s,options:i}=n,{contextOptions:o,imageOptions:l}=i||{},u=(null==l?void 0:l.alpha)||1,h=(null==o?void 0:o.contextType)||"2d";if("2d"!==h)throw Error(`Context type ${o.contextType} is not supported by the CPU backend.`);let d=s.getContext(h,(null==o?void 0:o.contextAttributes)||{});if(null==d)throw Error(`Could not get the context with ${h} type.`);let[p,c]=r.shape.slice(0,2),f=2===r.shape.length?1:r.shape[2],m=a.data.get(r.dataId).values,g="float32"===r.dtype?255:1,x=new Uint8ClampedArray(c*p*4);for(let e=0;e<p*c;++e){let t=[0,0,0,255*u];for(let a=0;a<f;a++){let n=m[e*f+a];if("float32"===r.dtype){if(n<0||n>1)throw Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${n}.`)}else if("int32"===r.dtype&&(n<0||n>255))throw Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${n}.`);1===f?(t[0]=n*g,t[1]=n*g,t[2]=n*g):t[a]=n*g}let a=4*e;x[a+0]=Math.round(t[0]),x[a+1]=Math.round(t[1]),x[a+2]=Math.round(t[2]),x[a+3]=Math.round(t[3])}s.width=c,s.height=p;let b=new ImageData(x,c,p);return d.putImageData(b,0,0),r}};var i1=a(59161),i2=a(24910);function i3(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{axis:i,keepDims:o}=r;(0,sg.C)(s,"sum");let l=(t="bool"===s.dtype?(0,ib.wg)({inputs:{x:s},backend:n,attrs:{dtype:"int32"}}):(0,sS.D)({inputs:{x:s},backend:n})).shape.length,u=f.ZSL.parseAxisParam(i,t.shape),h=f.C0T.getAxesPermutation(u,l),d=u,p=t;null!=h&&(p=(0,sj.m)({inputs:{x:t},backend:n,attrs:{perm:h}}),d=f.C0T.getInnerMostAxes(d.length,l)),f.C0T.assertAxesAreInnerMostDims("sum",d,p.shape.length);let[c,m]=f.C0T.computeOutAndReduceShapes(p.shape,d),g=f.C0T.upcastType(p.dtype,"int32"),x=(0,i2.U)(n,c,g),b=f.ZSL.sizeFromShape(m),y=n.data.get(x.dataId).values,v=n.data.get(p.dataId).values;for(let e=0;e<y.length;++e){let t=e*b,a=0;for(let e=0;e<b;++e)a+=v[t+e];y[e]=a}if(o){let e=f.C0T.expandShapeToKeepDim(x.shape,u),t=x;x=sM({inputs:{x:x},backend:n,attrs:{shape:e}}),n.disposeIntermediateTensorInfo(t)}return n.disposeIntermediateTensorInfo(t),null!=h&&n.disposeIntermediateTensorInfo(p),x}let i4={kernelName:f.WuN,backendName:"cpu",kernelFunc:i3},i5={kernelName:f.Qgm,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{equation:r}=n,{allDims:s,summedDims:i,idDims:o}=f.C0T.decodeEinsumEquation(r,t.length);f.C0T.checkEinsumDimSizes(s.length,o,t);let{path:l,steps:u}=f.C0T.getEinsumComputePath(i,o),h=u.length,d=null,p=s.length,c=[];for(let e=0;e<h;++e){for(let n of u[e]){let e,{permutationIndices:r,expandDims:s}=f.C0T.getEinsumPermutation(p,o[n]);f.C0T.isIdentityPermutation(r)?e=t[n]:(e=(0,sj.m)({inputs:{x:t[n]},backend:a,attrs:{perm:r}}),c.push(e));let i=e.shape.slice();for(let e=0;e<s.length;++e)i.splice(s[e],0,1);f.ZSL.arraysEqual(e.shape,i)||(e=sM({inputs:{x:e},backend:a,attrs:{shape:i}}),c.push(e)),null===d?d=e:(d=(0,i1.lw)({inputs:{a:e,b:d},backend:a}),c.push(d))}e<h-1&&(l[e]>=0&&(d=i3({inputs:{x:d},backend:a,attrs:{axis:l[e]-(s.length-p),keepDims:!1}}),c.push(d)),p--)}for(let e of c)e!==d&&a.disposeIntermediateTensorInfo(e);return d}},i8={kernelName:f.rsH,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{dy:n,y:r}=t;(0,sg.C)([n,r],"eluGrad");let s=new Float32Array(f.ZSL.sizeFromShape(r.shape)),i=a.data.get(r.dataId).values,o=a.data.get(n.dataId).values;for(let e=0;e<i.length;++e){let t=i[e];t>=0?s[e]=o[e]:s[e]=o[e]*(t+1)}return a.makeTensorInfo(r.shape,"float32",s)}};var i9=a(95531);let i6=f.C0T.ERF_P,i7=f.C0T.ERF_A1,oe=f.C0T.ERF_A2,ot=f.C0T.ERF_A3,oa=f.C0T.ERF_A4,on=f.C0T.ERF_A5,or=(0,sC.v)(f._s9,e=>{let t=Math.sign(e),a=Math.abs(e),n=1/(1+i6*a);return t*(1-((((on*n+oa)*n+ot)*n+oe)*n+i7)*n*Math.exp(-a*a))}),os={kernelName:f._s9,backendName:"cpu",kernelFunc:or};var oi=a(78228);function oo(e){let{inputs:t,backend:a,attrs:n}=e,{input:r}=t,{dim:s}=n,i=r.shape.length,o=r.shape.slice(),l=s;return s<0&&(f.ZSL.assert(-(i+1)<=s,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+s+1),o.splice(l,0,1),sM({inputs:{x:r},backend:a,attrs:{shape:o}})}let ol={kernelName:f.ybN,backendName:"cpu",kernelFunc:oo};var ou=a(76842);let oh=(0,sT.Z)((e,t)=>e/t),od=(0,s8.j)(f.sDr,oh),op={kernelName:f.sDr,backendName:"cpu",kernelFunc:od};var oc=a(40125);function of(e,t,a){let n=e.shape,r=n[0],s=n[1],i=a.data.get(e.dataId),o=i.complexTensorInfos.real,l=i.complexTensorInfos.imag,u=[r,s],h=f.ZSL.sizeFromShape(u),d=f.ZSL.getTypedArrayFromDType("float32",h),p=f.ZSL.getTypedArrayFromDType("float32",h);for(let e=0;e<r;e++){let n=(0,id.di)({inputs:{x:o},backend:a,attrs:{begin:[e,0],size:[1,s]}}),r=(0,id.di)({inputs:{x:l},backend:a,attrs:{begin:[e,0],size:[1,s]}}),i=(0,iw.f)({inputs:{real:n,imag:r},backend:a}),{real:u,imag:h}=function(e,t,a){var n;let r=f.ZSL.sizeFromShape(e.shape),s=a.data.get(e.dataId),i=a.data.get(s.complexTensorInfos.real.dataId).values,o=a.data.get(s.complexTensorInfos.imag.dataId).values;if(((n=r)&n-1)==0){let n=function e(t,a,n,r,s){if(1===n)return{real:t,imag:a};let i=f.C0T.mergeRealAndImagArrays(t,a),o=n/2,l=f.C0T.complexWithEvenIndex(i),u=l.real,h=l.imag,d=[u.length],p=s.makeTensorInfo(d,"float32",u),c=s.makeTensorInfo(d,"float32",h),m=(0,iw.f)({inputs:{real:p,imag:c},backend:s}),g=f.C0T.complexWithOddIndex(i),x=g.real,b=g.imag,y=[x.length],v=s.makeTensorInfo(y,"float32",x),C=s.makeTensorInfo(y,"float32",b),w=(0,iw.f)({inputs:{real:v,imag:C},backend:s}),I=e(u,h,o,r,s),S=I.real,k=I.imag,N=[S.length],T=s.makeTensorInfo(N,"float32",S),$=s.makeTensorInfo(N,"float32",k),E=(0,iw.f)({inputs:{real:T,imag:$},backend:s}),F=e(x,b,o,r,s),A=F.real,R=F.imag,D=[A.length],L=s.makeTensorInfo(D,"float32",A),O=s.makeTensorInfo(D,"float32",R),_=(0,iw.f)({inputs:{real:L,imag:O},backend:s}),P=f.C0T.exponents(n,r),M=[P.real.length],z=s.makeTensorInfo(M,"float32",P.real),W=s.makeTensorInfo(M,"float32",P.imag),B=(0,iw.f)({inputs:{real:z,imag:W},backend:s}),V=(0,i1.lw)({inputs:{a:B,b:_},backend:s}),U=(0,sP.WQ)({inputs:{a:E,b:V},backend:s}),G=(0,oc.jb)({inputs:{a:E,b:V},backend:s}),Z=(0,iT.x)({inputs:{input:U},backend:s}),Q=(0,iT.x)({inputs:{input:G},backend:s}),H=ik({inputs:{input:U},backend:s}),K=ik({inputs:{input:G},backend:s}),j=i$({inputs:[Z,Q],backend:s,attrs:{axis:0}}),X=i$({inputs:[H,K],backend:s,attrs:{axis:0}}),q=s.data.get(j.dataId).values,J=s.data.get(X.dataId).values;return s.disposeIntermediateTensorInfo(p),s.disposeIntermediateTensorInfo(c),s.disposeIntermediateTensorInfo(m),s.disposeIntermediateTensorInfo(v),s.disposeIntermediateTensorInfo(C),s.disposeIntermediateTensorInfo(w),s.disposeIntermediateTensorInfo(T),s.disposeIntermediateTensorInfo($),s.disposeIntermediateTensorInfo(E),s.disposeIntermediateTensorInfo(L),s.disposeIntermediateTensorInfo(O),s.disposeIntermediateTensorInfo(_),s.disposeIntermediateTensorInfo(z),s.disposeIntermediateTensorInfo(W),s.disposeIntermediateTensorInfo(B),s.disposeIntermediateTensorInfo(V),s.disposeIntermediateTensorInfo(U),s.disposeIntermediateTensorInfo(G),s.disposeIntermediateTensorInfo(Z),s.disposeIntermediateTensorInfo(H),s.disposeIntermediateTensorInfo(Q),s.disposeIntermediateTensorInfo(K),s.disposeIntermediateTensorInfo(j),s.disposeIntermediateTensorInfo(X),{real:q,imag:J}}(i,o,r,t,a),s=[e.shape[0],e.shape[1]];if(t){let e=a.makeTensorInfo(s,"float32",n.real),t=a.makeTensorInfo(s,"float32",n.imag),i=a.makeTensorInfo([],"float32",f.ZSL.createScalarValue(r,"float32")),o=(0,sS.D)({inputs:{x:i},backend:a}),l=op.kernelFunc({inputs:{a:e,b:i},backend:a}),u=op.kernelFunc({inputs:{a:t,b:o},backend:a}),h=a.data.get(l.dataId).values,d=a.data.get(u.dataId).values;return a.disposeIntermediateTensorInfo(e),a.disposeIntermediateTensorInfo(t),a.disposeIntermediateTensorInfo(i),a.disposeIntermediateTensorInfo(o),a.disposeIntermediateTensorInfo(l),a.disposeIntermediateTensorInfo(u),{real:h,imag:d}}return n}{let e=function(e,t,a){let n=new Float32Array(2*t);for(let r=0;r<t;r++){let s=0,i=0;for(let n=0;n<t;n++){let o=f.C0T.exponent(r*n,t,a),l=f.C0T.getComplexWithIndex(e,n);s+=l.real*o.real-l.imag*o.imag,i+=l.real*o.imag+l.imag*o.real}a&&(s/=t,i/=t),f.C0T.assignToTypedArray(n,s,i,r)}return n}(f.C0T.mergeRealAndImagArrays(i,o),r,t);return f.C0T.splitRealAndImagArrays(e)}}(i,t,a),c=f.C0T.mergeRealAndImagArrays(u,h);for(let t=0;t<s;t++){let a=f.C0T.getComplexWithIndex(c,t);d[e*s+t]=a.real,p[e*s+t]=a.imag}a.disposeIntermediateTensorInfo(n),a.disposeIntermediateTensorInfo(r),a.disposeIntermediateTensorInfo(i)}let c=a.makeTensorInfo(u,"float32",d),m=a.makeTensorInfo(u,"float32",p),g=(0,iw.f)({inputs:{real:c,imag:m},backend:a});return a.disposeIntermediateTensorInfo(c),a.disposeIntermediateTensorInfo(m),g}let om={kernelName:f.rGP,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{input:n}=t,r=f.ZSL.sizeFromShape(n.shape),s=n.shape[n.shape.length-1],i=sM({inputs:{x:n},backend:a,attrs:{shape:[r/s,s]}}),o=of(i,!1,a),l=sM({inputs:{x:o},backend:a,attrs:{shape:n.shape}});return a.disposeIntermediateTensorInfo(i),a.disposeIntermediateTensorInfo(o),l}};function og(e){var t,a;let{backend:n,attrs:r}=e,{shape:s,value:i,dtype:o}=r,l=o||f.ZSL.inferDtype(i),u=f.ZSL.getArrayFromDType(l,f.ZSL.sizeFromShape(s));return t=u,a=i,t.fill(a),n.makeTensorInfo(s,l,u)}let ox={kernelName:f.SQl,backendName:"cpu",kernelFunc:og},ob={kernelName:f.BxF,backendName:"cpu",kernelFunc:({inputs:e,attrs:t,backend:a})=>{let{image:n}=e,r=f.ZSL.getTypedArrayFromDType(n.dtype,f.ZSL.sizeFromShape(n.shape)),[s,i,o,l]=n.shape,u=a.data.get(n.dataId).values;for(let e=0;e<s;e++){let t=e*o*i*l;for(let e=0;e<i;e++){let a=o*l*e;for(let e=0;e<o;e++){let n=e*l;for(let s=0;s<l;s++){let i=Math.round(o-e-1),h=t+a+n+s,d=u[h];i>=0&&i<o&&(d=u[t+a+i*l+s]),r[h]=d}}}}return{dataId:a.write(r,n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var oy=a(97237),ov=a(36);let oC={kernelName:f.aAr,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,filter:s,bias:i,preluActivationWeights:o}=t,{strides:l,pad:u,dataFormat:h,dilations:d,dimRoundingMode:p,activation:c,leakyreluAlpha:f}=n,m=iF({inputs:{x:r,filter:s},backend:a,attrs:{strides:l,pad:u,dataFormat:h,dilations:d,dimRoundingMode:p}});if(i){let e=m;if("NCHW"===h&&1===i.shape.length&&1!==i.shape[0]){let e=sM({inputs:{x:i},backend:a,attrs:{shape:[i.shape[0],1,1]}});m=(0,sP.WQ)({inputs:{a:m,b:e},backend:a}),a.disposeIntermediateTensorInfo(e)}else m=(0,sP.WQ)({inputs:{a:m,b:i},backend:a});a.disposeIntermediateTensorInfo(e)}if(c){let e=m;if("NCHW"===h&&"prelu"===c&&1===o.shape.length&&1!==o.shape[0]){let e=sM({inputs:{x:o},backend:a,attrs:{shape:[o.shape[0],1,1]}});m=s_(a,m,c,e,f),a.disposeIntermediateTensorInfo(e)}else m=s_(a,m,c,o,f);a.disposeIntermediateTensorInfo(e)}return m}},ow={kernelName:f.T7M,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,filter:s,bias:i,preluActivationWeights:o}=t,{strides:l,pad:u,dataFormat:h,dilations:d,dimRoundingMode:p,activation:c,leakyreluAlpha:f}=n,m=iQ({inputs:{x:r,filter:s},backend:a,attrs:{strides:l,pad:u,dataFormat:h,dilations:d,dimRoundingMode:p}});if(i){let e=m;m=(0,sP.WQ)({inputs:{a:m,b:i},backend:a}),a.disposeIntermediateTensorInfo(e)}if(c){let e=m;m=s_(a,m,c,o,f),a.disposeIntermediateTensorInfo(e)}return m}};var oI=a(86371);let oS={kernelName:f.O4G,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{params:n,indices:r}=t,s=f.ZSL.sizeFromShape(n.shape),i=r.shape,o=i[i.length-1],[l,u,h,d]=f.C0T.prepareAndValidate(n,r);if(0===u)return a.makeTensorInfo(l,n.dtype,[]);let p=a.data.get(r.dataId).values,c=a.bufferSync(n),m=(0,oI.q)(p,c,n.dtype,u,o,h,d,n.shape,s);return a.makeTensorInfo(l,n.dtype,m.values)}};var ok=a(68805);let oN={kernelName:f.mxL,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,indices:s}=t,{axis:i,batchDims:o}=n;(0,sg.C)([r,s],"gatherV2");let l=f.ZSL.parseAxisParam(i,r.shape)[0],u=a.data.get(s.dataId).values,h=r.shape[l];for(let e=0;e<u.length;++e){let t=u[e];f.ZSL.assert(t<=h-1&&t>=0,()=>`GatherV2: the index value ${t} is not in [0, ${h-1}]`)}let d=o;null==o&&(d=0);let p=f.ZSL.sizeFromShape(s.shape),c=f.C0T.segment_util.collectGatherOpShapeInfo(r,s,l,d),m=sM({inputs:{x:r},backend:a,attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]}}),g=sM({inputs:{x:s},backend:a,attrs:{shape:[c.batchSize,p/c.batchSize]}}),x=[c.batchSize,c.outerSize,p/c.batchSize,c.sliceSize],b=a.bufferSync(g),y=a.bufferSync(m),v=(0,ok.G)(y,b,x);return a.disposeIntermediateTensorInfo(m),a.disposeIntermediateTensorInfo(g),a.makeTensorInfo(c.outputShape,v.dtype,v.values)}};var oT=a(65885),o$=a(31239);let oE={kernelName:f.OAQ,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{input:n}=t,r=f.ZSL.sizeFromShape(n.shape),s=n.shape[n.shape.length-1],i=sM({inputs:{x:n},backend:a,attrs:{shape:[r/s,s]}}),o=of(i,!0,a),l=sM({inputs:{x:o},backend:a,attrs:{shape:n.shape}});return a.disposeIntermediateTensorInfo(i),a.disposeIntermediateTensorInfo(o),l}},oF=(0,sC.v)(f.gIW,e=>+!!Number.isFinite(e),"bool"),oA={kernelName:f.gIW,backendName:"cpu",kernelFunc:oF},oR=(0,sC.v)(f.E3$,e=>+(Math.abs(e)===1/0),"bool"),oD={kernelName:f.E3$,backendName:"cpu",kernelFunc:oR},oL=(0,sC.v)(f.iPs,e=>+!!Number.isNaN(e),"bool"),oO={kernelName:f.iPs,backendName:"cpu",kernelFunc:oL};var o_=a(13176),oP=a(70612),oM=a(90501);let oz={kernelName:f.mnI,backendName:"cpu",kernelFunc:function(e){let{backend:t,attrs:a}=e,{start:n,stop:r,num:s}=a,i=(0,oM.G)(n,r,s);return t.makeTensorInfo([i.length],"float32",i)}};var oW=a(93265);let oB=(0,sC.v)(f.Cg$,e=>Math.log1p(e)),oV={kernelName:f.Cg$,backendName:"cpu",kernelFunc:oB},oU=(0,sT.Z)((e,t)=>e&&t),oG=(0,s8.j)(f.RUm,oU,null,"bool"),oZ={kernelName:f.RUm,backendName:"cpu",kernelFunc:oG},oQ=(0,sC.v)(f.nZd,e=>+!e,"bool"),oH={kernelName:f.nZd,backendName:"cpu",kernelFunc:oQ},oK=(0,sT.Z)((e,t)=>e||t),oj=(0,s8.j)(f.LXA,oK,null,"bool"),oX={kernelName:f.LXA,backendName:"cpu",kernelFunc:oj},oq={kernelName:f.jM4,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{depthRadius:s,bias:i,alpha:o,beta:l}=n;(0,sg.C)(r,"LRN");let u=r.shape[3],h=u-1,d=a.data.get(r.dataId).values,p=f.ZSL.sizeFromShape(r.shape),c=new Float32Array(p);for(let e=0;e<p;e++){let t=function(e){let t=e%u,a=e-t+Math.max(0,t-s),n=e-t+Math.min(t+s,h),r=0;for(;a<=n;a++){let e=d[a];r+=e*e}return r}(e),a=d[e]*Math.pow(i+o*t,-l);c[e]=a}return a.makeTensorInfo(r.shape,r.dtype,c)}},oJ={kernelName:f.ToN,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,y:s,dy:i}=t,{depthRadius:o,bias:l,alpha:u,beta:h}=n;(0,sg.C)(i,"LRNGrad");let d=f.ZSL.sizeFromShape(i.shape),p=i.shape[3],c=a.data.get(i.dataId).values,m=a.data.get(r.dataId).values,g=a.data.get(s.dataId).values,x=new Float32Array(d);for(let e=0;e<d;e++){let t=e%p,a=e-t+Math.max(0,t-o),n=e-t+Math.min(p,t+o+1),r=0;for(let e=a;e<n;e++)r+=Math.pow(m[e],2);r=u*r+l;for(let t=a;t<n;t++){let a=-2*u*h*m[t]*g[e]/r;e===t&&(a+=Math.pow(r,-h)),a*=c[e],x[t]+=a}}return a.makeTensorInfo(i.shape,r.dtype,x)}};var oY=a(79732),o0=a(67183);function o1(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{reductionIndices:s,keepDims:i}=n,o=r.shape,l=o.length,u=f.ZSL.parseAxisParam(s,o),h=u,d=f.C0T.getAxesPermutation(h,l),p=a.data.get(r.dataId).values;if(null!=d){let e=Array(l);for(let t=0;t<e.length;t++)e[t]=o[d[t]];p=(0,o0._)(p,o,r.dtype,d,e),h=f.C0T.getInnerMostAxes(h.length,l),o=e}(0,sg.C)(r,"max"),f.C0T.assertAxesAreInnerMostDims("max",h,l);let[c,m]=f.C0T.computeOutAndReduceShapes(o,h),g=f.ZSL.sizeFromShape(m),x=(0,oY.j)(p,g,c,r.dtype),b=a.write(x,c,r.dtype),y=c;return i&&(y=f.C0T.expandShapeToKeepDim(c,u)),{dataId:b,shape:y,dtype:r.dtype}}let o2={kernelName:f.VAI,backendName:"cpu",kernelFunc:o1};var o3=a(94833);let o4={kernelName:f.t3d,backendName:"cpu",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a;(0,sg.C)(s,"maxPool");let{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=r;f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(o,1),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${o} and dilations '1'`);let h=f.C0T.computePool2DInfo(s.shape,i,o,1,l,u);if(1===h.filterWidth&&1===h.filterHeight&&f.ZSL.arraysEqual(h.inShape,h.outShape))t=(0,sS.D)({inputs:{x:s},backend:n});else{let e=n.data.get(s.dataId).values,a=f.ZSL.computeStrides(s.shape),r=ia(e,s.shape,s.dtype,a,h,"max");t=n.makeTensorInfo(h.outShape,s.dtype,r.values)}return t}},o5={kernelName:f.ySp,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{filterSize:s,strides:i,pad:o,dimRoundingMode:l,dataFormat:u}=n;(0,sg.C)(r,"maxPool3d");let h=f.C0T.computePool3DInfo(r.shape,s,i,1,o,l,u),d=is(a.data.get(r.dataId).values,r.shape,r.dtype,f.ZSL.computeStrides(r.shape),h,"max");return a.makeTensorInfo(d.shape,"float32",d.values)}},o8={kernelName:f.cHb,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s}=t,{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=n;(0,sg.C)([r,s],"maxPool3DGrad");let h=f.C0T.computePool3DInfo(s.shape,i,o,1,l,u),d=function(e,t){let a=(0,f.ra8)(t.outShape,"int32"),n=t.strideDepth,r=t.strideHeight,s=t.strideWidth,i=t.dilationDepth,o=t.dilationHeight,l=t.dilationWidth,u=t.effectiveFilterDepth,h=t.effectiveFilterHeight,d=t.effectiveFilterWidth,p=t.padInfo.front,c=t.padInfo.top,m=t.padInfo.left;for(let f=0;f<t.batchSize;++f)for(let g=0;g<t.inChannels;++g)for(let x=0;x<t.outDepth;++x){let b=x*n-p,y=b;for(;y<0;)y+=i;let v=Math.min(t.inDepth,u+b);for(let n=0;n<t.outHeight;++n){let u=n*r-c,p=u;for(;p<0;)p+=o;let C=Math.min(t.inHeight,h+u);for(let r=0;r<t.outWidth;++r){let c=r*s-m,w=c;for(;w<0;)w+=l;let I=Math.min(t.inWidth,d+c),S=-1/0,k=-1;for(let t=y;t<v;t+=i){let a=t-b;for(let n=p;n<C;n+=o){let r=n-u;for(let s=w;s<I;s+=l){let i=s-c,o=e.get(f,t,n,s,g);o>=S&&(S=o,k=a*h*d+r*h+i)}}}a.set(k,f,x,n,r,g)}}}return a}(a.bufferSync(s),h),p=h.strideDepth,c=h.strideHeight,m=h.strideWidth,g=h.dilationDepth,x=h.dilationHeight,b=h.dilationWidth,y=h.effectiveFilterDepth,v=h.effectiveFilterHeight,C=h.effectiveFilterWidth,w=y-1-h.padInfo.front,I=C-1-h.padInfo.left,S=v-1-h.padInfo.top,k=(0,f.ra8)(s.shape,"float32"),N=a.bufferSync(r);for(let e=0;e<h.batchSize;++e)for(let t=0;t<h.inChannels;++t)for(let a=0;a<h.inDepth;++a)for(let n=0;n<h.inHeight;++n)for(let r=0;r<h.inWidth;++r){let s=a-w,i=n-S,o=r-I,l=0;for(let a=0;a<y;a+=g){let n=(s+a)/p;if(!(n<0)&&!(n>=h.outDepth)&&Math.floor(n)===n)for(let r=0;r<v;r+=x){let s=(i+r)/c;if(!(s<0)&&!(s>=h.outHeight)&&Math.floor(s)===s)for(let i=0;i<C;i+=b){let u=(o+i)/m;if(u<0||u>=h.outWidth||Math.floor(u)!==u)continue;let p=+(y*v*C-1-d.get(e,n,s,u,t)===a*v*C+r*C+i);0!==p&&(l+=N.get(e,n,s,u,t)*p)}}}k.set(l,e,a,n,r,t)}return a.makeTensorInfo(k.shape,k.dtype,k.values)}},o9={kernelName:f.RXX,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s,output:i}=t;(0,sg.C)([s,i],"maxPoolGrad");let{filterSize:o,strides:l,pad:u,dimRoundingMode:h}=n,d=f.C0T.computePool2DInfo(s.shape,o,l,1,u,h),p=a.data.get(s.dataId).values,c=(0,f.ra8)(d.outShape,s.dtype,ir(p,s.shape,s.dtype,d).values),m=d.strideHeight,g=d.strideWidth,x=d.dilationHeight,b=d.dilationWidth,y=d.effectiveFilterHeight,v=d.effectiveFilterWidth,C=v-1-d.padInfo.left,w=y-1-d.padInfo.top,I=(0,f.ra8)(s.shape,"float32"),S=a.data.get(r.dataId).values,k=(0,f.ra8)(r.shape,"float32",S);for(let e=0;e<d.batchSize;++e)for(let t=0;t<d.inChannels;++t)for(let a=0;a<d.inHeight;++a)for(let n=0;n<d.inWidth;++n){let r=a-w,s=n-C,i=0;for(let a=0;a<y;a+=x){let n=(r+a)/m;if(!(n<0)&&!(n>=d.outHeight)&&Math.floor(n)===n)for(let r=0;r<v;r+=b){let o=(s+r)/g;if(o<0||o>=d.outWidth||Math.floor(o)!==o)continue;let l=+(y*v-1-c.get(e,n,o,t)===a*v+r);0!==l&&(i+=k.get(e,n,o,t)*l)}}I.set(i,e,a,n,t)}return a.makeTensorInfo(I.shape,I.dtype,I.values)}},o6={kernelName:f.TL8,backendName:"cpu",kernelFunc:({inputs:e,attrs:t,backend:a})=>{var n,r;let s,i,o,{x:l}=e,{filterSize:u,strides:h,pad:d,includeBatchInIndex:p}=t;(0,sg.C)(l,"MaxPoolWithArgmax");let c=a.data.get(l.dataId).values,m=f.C0T.computePool2DInfo(l.shape,u,h,[1,1],d),[g,x]=(n=l.shape,r=l.dtype,s=f.ZSL.computeStrides(n),i=ia(c,n,r,s,m,"max"),o=ir(c,n,r,m,!0,p),[i.values,o.values]),b=a.write(g,m.outShape,l.dtype),y=a.write(x,m.outShape,l.dtype);return[{dataId:b,shape:m.outShape,dtype:l.dtype},{dataId:y,shape:m.outShape,dtype:"int32"}]}},o7={kernelName:f.g5A,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,keepDims:i}=n,o=f.ZSL.parseAxisParam(s,r.shape),l=f.C0T.computeOutAndReduceShapes(r.shape,o)[1],u=f.ZSL.sizeFromShape(l),h=[],d=a.makeTensorInfo([],"float32",new Float32Array([u]));h.push(d);let p=(0,ib.wg)({inputs:{x:r},backend:a,attrs:{dtype:"float32"}});h.push(p);let c=od({inputs:{a:p,b:d},backend:a});h.push(c);let m=i3({inputs:{x:c},backend:a,attrs:{axis:s,keepDims:i}});return h.forEach(e=>a.disposeIntermediateTensorInfo(e)),m}},le={kernelName:f.lNG,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,keepDims:i}=n;(0,sg.C)(r,"min");let o=f.ZSL.parseAxisParam(s,r.shape),l=o,u=f.C0T.getAxesPermutation(l,r.shape.length),h=r;null!=u&&(h=(0,sj.m)({inputs:{x:r},backend:a,attrs:{perm:u}}),l=f.C0T.getInnerMostAxes(l.length,r.shape.length)),f.C0T.assertAxesAreInnerMostDims("min",l,h.shape.length);let[d,p]=f.C0T.computeOutAndReduceShapes(h.shape,l),c=f.ZSL.sizeFromShape(p),m=f.ZSL.makeZerosTypedArray(f.ZSL.sizeFromShape(d),h.dtype),g=a.data.get(h.dataId).values;for(let e=0;e<m.length;++e){let t=e*c,a=g[t];for(let e=0;e<c;++e){let n=g[t+e];(Number.isNaN(n)||n<a)&&(a=n)}m[e]=a}null!=u&&a.disposeIntermediateTensorInfo(h);let x=a.makeTensorInfo(d,h.dtype,m);if(i){let e=sM({inputs:{x:x},backend:a,attrs:{shape:f.C0T.expandShapeToKeepDim(d,o)}});return a.disposeIntermediateTensorInfo(x),e}return x}};var lt=a(71679);let la={kernelName:f.x7F,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{paddings:s,mode:i}=n;(0,sg.C)(r,"mirrorPad");let o=s.map((e,t)=>e[0]+r.shape[t]+e[1]),l=s.map(e=>e[0]),u=s.map((e,t)=>e[0]+r.shape[t]),h=+("reflect"!==i),d=a.data.get(r.dataId).values,p=r.shape.length,c=f.ZSL.computeStrides(r.shape),m=f.ZSL.sizeFromShape(o),g=o.length,x=f.ZSL.computeStrides(o),b=f.ZSL.getTypedArrayFromDType(r.dtype,m);for(let e=0;e<m;e++){let t=f.ZSL.indexToLoc(e,g,x);for(let e=0;e<g;e++)t[e]<l[e]?t[e]=2*l[e]-t[e]-h:t[e]>=u[e]&&(t[e]=(u[e]-1)*2-t[e]+h);t=t.map((e,t)=>e-l[t]);let a=f.ZSL.locToIndex(t,p,c);b[e]=d[a]}return{dataId:a.write(b,o,r.dtype),shape:o,dtype:r.dtype}}},ln=(0,sT.Z)((e,t)=>{let a=e%t;return e<0&&t<0||e>=0&&t>=0?a:(a+t)%t}),lr=(0,s8.j)(f.BLA,ln),ls={kernelName:f.BLA,backendName:"cpu",kernelFunc:lr};function li(e){let{inputs:t,backend:a,attrs:n}=e,{logits:r}=t,{dim:s}=n,i=r.shape.length,o=s;if(-1===o&&(o=i-1),o!==i-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${i} and dim was ${o}`);let l=f.ZSL.parseAxisParam([o],r.shape),u=o1({inputs:{x:r},backend:a,attrs:{reductionIndices:l,keepDims:!1}}),h=f.C0T.expandShapeToKeepDim(u.shape,l),d=sM({inputs:{x:u},backend:a,attrs:{shape:h}}),p=(0,oc.jb)({inputs:{a:r,b:d},backend:a}),c=(0,oi.oN)({inputs:{x:p},backend:a}),m=i3({inputs:{x:c},backend:a,attrs:{axis:l,keepDims:!1}}),g=sM({inputs:{x:m},backend:a,attrs:{shape:h}}),x=od({inputs:{a:c,b:g},backend:a});return a.disposeIntermediateTensorInfo(u),a.disposeIntermediateTensorInfo(d),a.disposeIntermediateTensorInfo(p),a.disposeIntermediateTensorInfo(c),a.disposeIntermediateTensorInfo(m),a.disposeIntermediateTensorInfo(g),x}let lo={kernelName:f.rFG,backendName:"cpu",kernelFunc:li},ll={kernelName:f.WT3,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{logits:r}=t,{numSamples:s,seed:i,normalized:o}=n;(0,sg.C)(r,"multinomial");let l=o?r:li({inputs:{logits:r},backend:a,attrs:{dim:-1}}),u=l.shape[0],h=l.shape[1],d=a.data.get(l.dataId).values,p=[u,s],c=f.ZSL.makeZerosTypedArray(f.ZSL.sizeFromShape(p),"int32");for(let e=0;e<u;++e){let t=e*h,a=new Float32Array(h-1);a[0]=d[t];for(let e=1;e<a.length;++e)a[e]=a[e-1]+d[t+e];let n=rC.alea(i.toString()),r=e*s;for(let e=0;e<s;++e){let t=n();c[r+e]=a.length;for(let n=0;n<a.length;n++)if(t<a[n]){c[r+e]=n;break}}}return o||a.disposeIntermediateTensorInfo(l),a.makeTensorInfo(p,"int32",c)}};var lu=a(25953);let lh=f.kpo.nonMaxSuppressionV3Impl,ld={kernelName:f.SDM,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{boxes:r,scores:s}=t,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l}=n;(0,sg.C)(r,"NonMaxSuppression");let{selectedIndices:u}=lh(a.data.get(r.dataId).values,a.data.get(s.dataId).values,i,o,l);return a.makeTensorInfo([u.length],"int32",new Int32Array(u))}},lp=f.kpo.nonMaxSuppressionV4Impl,lc={kernelName:f.Zl4,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{boxes:r,scores:s}=t,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,padToMaxOutputSize:u}=n;(0,sg.C)(r,"NonMaxSuppressionPadded");let{selectedIndices:h,validOutputs:d}=lp(a.data.get(r.dataId).values,a.data.get(s.dataId).values,i,o,l,u);return[a.makeTensorInfo([h.length],"int32",new Int32Array(h)),a.makeTensorInfo([],"int32",new Int32Array([d]))]}},lf=f.kpo.nonMaxSuppressionV5Impl,lm={kernelName:f.e0f,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{boxes:r,scores:s}=t,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,softNmsSigma:u}=n;(0,sg.C)(r,"NonMaxSuppressionWithScore");let{selectedIndices:h,selectedScores:d}=lf(a.data.get(r.dataId).values,a.data.get(s.dataId).values,i,o,l,u);return[a.makeTensorInfo([h.length],"int32",new Int32Array(h)),a.makeTensorInfo([d.length],"float32",new Float32Array(d))]}};var lg=a(81786);let lx={kernelName:f.urI,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{indices:r}=t,{dtype:s,depth:i,onValue:o,offValue:l}=n;(0,sg.C)(r,"oneHot");let u=f.ZSL.sizeFromShape(r.shape),h=new Float32Array(u*i);h.fill(l);let d=a.data.get(r.dataId).values;for(let e=0;e<u;++e)d[e]>=0&&d[e]<i&&(h[e*i+d[e]]=o);return a.makeTensorInfo([...r.shape,i],s,h)}};function lb(e){let{inputs:t,backend:a}=e,{x:n}=t;if("string"===n.dtype)throw Error("zerosLike is not supported for string tensors");if("complex64"!==n.dtype)return og({backend:a,attrs:{shape:n.shape,value:0,dtype:n.dtype}});{let e=(0,iT.x)({inputs:{input:n},backend:a}),t=lb({inputs:{x:e},backend:a}),r=ik({inputs:{input:n},backend:a}),s=lb({inputs:{x:r},backend:a}),i=(0,iw.f)({inputs:{real:t,imag:s},backend:a});return a.disposeIntermediateTensorInfo(e),a.disposeIntermediateTensorInfo(t),a.disposeIntermediateTensorInfo(r),a.disposeIntermediateTensorInfo(s),i}}let ly={kernelName:f.xJ3,backendName:"cpu",kernelFunc:lb},lv={kernelName:f.LWX,backendName:"cpu",kernelFunc:function e(t){let{inputs:a,backend:n}=t,{x:r}=a;if("string"===r.dtype)throw Error("onesLike is not supported for string tensors");if("complex64"!==r.dtype)return og({backend:n,attrs:{shape:r.shape,value:1,dtype:r.dtype}});{let t=(0,iT.x)({inputs:{input:r},backend:n}),a=e({inputs:{x:t},backend:n}),s=ik({inputs:{input:r},backend:n}),i=lb({inputs:{x:s},backend:n}),o=(0,iw.f)({inputs:{real:a,imag:i},backend:n});return n.disposeIntermediateTensorInfo(t),n.disposeIntermediateTensorInfo(a),n.disposeIntermediateTensorInfo(s),n.disposeIntermediateTensorInfo(i),o}}};function lC(e){let{inputs:t,backend:a,attrs:n}=e,{axis:r}=n;if(1===t.length)return oo({inputs:{input:t[0]},backend:a,attrs:{dim:r}});let s=t[0].shape,i=t[0].dtype;t.forEach(e=>{f.ZSL.assertShapesMatch(s,e.shape,"All tensors passed to stack must have matching shapes"),f.ZSL.assert(i===e.dtype,()=>"All tensors passed to stack must have matching dtypes")});let o=[],l=i$({inputs:t.map(e=>{let t=oo({inputs:{input:e},backend:a,attrs:{dim:r}});return o.push(t),t}),backend:a,attrs:{axis:r}});return o.forEach(e=>a.disposeIntermediateTensorInfo(e)),l}let lw={kernelName:f.mM$,backendName:"cpu",kernelFunc:lC},lI={kernelName:f.ODT,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{paddings:s,constantValue:i}=n;(0,sg.C)(r,"pad");let o=s.map((e,t)=>e[0]+r.shape[t]+e[1]),l=s.map(e=>e[0]),u=a.data.get(r.dataId).values,h=f.ZSL.sizeFromShape(r.shape),d=r.shape.length,p=f.ZSL.computeStrides(r.shape),c=f.ZSL.sizeFromShape(o),m=o.length,g=f.ZSL.computeStrides(o),x=f.ZSL.getTypedArrayFromDType(r.dtype,c);0!==i&&x.fill(i);for(let e=0;e<h;e++){let t=f.ZSL.indexToLoc(e,d,p).map((e,t)=>e+l[t]);x[f.ZSL.locToIndex(t,m,g)]=u[e]}return{dataId:a.write(x,o,r.dtype),shape:o,dtype:r.dtype}}},lS=(0,sT.Z)((e,t)=>Math.pow(e,t)),lk=(0,s8.j)(f.pyJ,lS),lN={kernelName:f.pyJ,backendName:"cpu",kernelFunc:lk};var lT=a(92292),l$=a(31195);let lE={kernelName:f.oJ2,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{paramsNestedSplits:r,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:o}=n,l=r.map(e=>a.data.get(e.dataId).values),u=r.map(e=>e.shape),h=a.data.get(s.dataId).values,d=a.data.get(i.dataId).values,[p,c,f]=(0,l$.u)(l,u,h,s.shape,s.dtype,d,i.shape,o),m=p.map(e=>a.makeTensorInfo([e.length],"int32",e)),g=a.makeTensorInfo(f,s.dtype,c);return m.concat([g])}};var lF=a(58355);let lA={kernelName:f.CQC,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{starts:n,limits:r,deltas:s}=t,i=a.data.get(n.dataId).values,o=a.data.get(r.dataId).values,l=a.data.get(s.dataId).values,[u,h]=(0,lF._)(i,n.shape,n.dtype,o,r.shape,l,s.shape);return[a.makeTensorInfo([u.length],"int32",u),a.makeTensorInfo([h.length],n.dtype,h)]}};var lR=a(63377);let lD={kernelName:f.mH5,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{shape:r,values:s,defaultValue:i,rowPartitionTensors:o}=t,{rowPartitionTypes:l}=n,u=a.data.get(r.dataId).values,h=a.data.get(s.dataId).values,d=a.data.get(i.dataId).values,p=o.map(e=>a.data.get(e.dataId).values),c=o.map(e=>e.shape),[f,m]=(0,lR.K)(u,r.shape,h,s.shape,s.dtype,d,i.shape,p,c,l);return a.makeTensorInfo(f,s.dtype,m)}};var lL=a(34381);let lO={kernelName:f.Q6t,backendName:"cpu",kernelFunc:function(e){let{backend:t,attrs:a}=e,{start:n,stop:r,dtype:s,step:i}=a,o=(0,lL.q)(n,r,i,s);return t.makeTensorInfo([o.length],s,o)}},l_=(0,sC.v)(f.huO,e=>1/e),lP={kernelName:f.huO,backendName:"cpu",kernelFunc:l_},lM={kernelName:f.hgw,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r}=t,{alignCorners:s,halfPixelCenters:i,size:o}=n;(0,sg.C)(r,"resizeBilinear");let l=f.ZSL.computeStrides(r.shape),[u,h]=o,[d,p,c,m]=r.shape,g=a.data.get(r.dataId).values,x=new Float32Array(f.ZSL.sizeFromShape([d,u,h,m])),b=[s&&u>1?p-1:p,s&&h>1?c-1:c],y=[s&&u>1?u-1:u,s&&h>1?h-1:h],v=0,C=b[0]/y[0],w=b[1]/y[1];for(let e=0;e<d;e++)for(let t=0;t<u;t++){let a,n=Math.max(0,Math.floor(a=i?C*(t+.5)-.5:C*t)),r=a-n,s=Math.min(p-1,Math.ceil(a)),o=e*l[0]+n*l[1],u=e*l[0]+s*l[1];for(let e=0;e<h;e++){let t,a=Math.max(0,Math.floor(t=i?w*(e+.5)-.5:w*e)),n=t-a,s=Math.min(c-1,Math.ceil(t)),h=o+a*l[2],d=u+a*l[2],p=o+s*l[2],f=u+s*l[2];for(let e=0;e<m;e++){let t=g[h+e],a=g[d+e],s=g[p+e],i=g[f+e],o=t+(s-t)*n,l=o+(a+(i-a)*n-o)*r;x[v++]=l}}}return a.makeTensorInfo([d,u,h,m],"float32",x)}},lz={kernelName:f.FCQ,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r,dy:s}=t,{alignCorners:i}=n;(0,sg.C)([s,r],"resizeBilinearGrad");let o=f.ZSL.computeStrides(r.shape),[l,u,h,d]=r.shape,[,p,c]=s.shape,m=new Float32Array(l*u*h*d),g=[i&&p>1?u-1:u,i&&c>1?h-1:h],x=[i&&p>1?p-1:p,i&&c>1?c-1:c],b=g[0]/x[0],y=g[1]/x[1],v=a.data.get(s.dataId).values,C=0;for(let e=0;e<l;e++){let t=e*o[0];for(let e=0;e<p;e++){let a=e*b,n=Math.floor(a),r=Math.min(Math.ceil(a),u-1),s=t+n*o[1],i=t+r*o[1],l=a-n,p=1-l;for(let e=0;e<c;e++){let t=e*y,a=Math.floor(t),n=Math.min(Math.ceil(t),h-1),r=t-a,u=1-r,c=s+a*o[2],f=s+n*o[2],g=i+a*o[2],x=i+n*o[2],b=p*u,w=p*r,I=l*u,S=l*r;for(let e=0;e<d;e++){let t=v[C++];m[c+e]+=t*b,m[f+e]+=t*w,m[g+e]+=t*I,m[x+e]+=t*S}}}}return a.makeTensorInfo([l,h,u,d],"float32",m)}},lW={kernelName:f.jOE,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r}=t,{alignCorners:s,halfPixelCenters:i,size:o}=n;(0,sg.C)(r,"resizeNearestNeighbor");let l=f.ZSL.computeStrides(r.shape),[u,h]=o,[d,p,c,m]=r.shape,g=a.data.get(r.dataId).values,x=new Float32Array(d*u*h*m),b=[s&&u>1?p-1:p,s&&h>1?c-1:c],y=[s&&u>1?u-1:u,s&&h>1?h-1:h],v=b[0]/y[0],C=b[1]/y[1],w=0;for(let e=0;e<d;e++){let t=e*l[0];for(let e=0;e<u;e++){let a=i?v*(e+.5):v*e,n=Math.min(p-1,s?Math.round(a):Math.floor(a));i&&(n=Math.max(0,n));let r=t+n*l[1];for(let e=0;e<h;e++){let t=i?C*(e+.5):C*e,a=Math.min(c-1,s?Math.round(t):Math.floor(t));i&&(a=Math.max(0,a));let n=r+a*l[2];for(let e=0;e<m;e++){let t=g[n+e];x[w++]=t}}}}return a.makeTensorInfo([d,u,h,m],r.dtype,x)}},lB={kernelName:f.XQy,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r,dy:s}=t,{alignCorners:i}=n;(0,sg.C)([s,r],"resizeNearestNeighborGrad");let o=f.ZSL.computeStrides(r.shape),l=f.ZSL.computeStrides(s.shape),[u,h,d,p]=r.shape,[,c,m]=s.shape,g=new Float32Array(u*h*d*p),x=a.data.get(s.dataId).values,b=[i&&c>1?h-1:h,i&&m>1?d-1:d],y=[i&&c>1?c-1:c,i&&m>1?m-1:m],v=b[0]/y[0],C=b[1]/y[1],w=1/v,I=1/C,S=2*Math.ceil(w)+2,k=2*Math.ceil(I)+2;for(let e=0;e<u;e++){let t=e*o[0];for(let e=0;e<h;e++){let a=t+e*o[1],n=Math.floor(Math.floor(e*w)-S/2);for(let r=0;r<d;r++){let s=a+r*o[2],u=Math.floor(Math.floor(r*I)-k/2);for(let a=0;a<p;a++){let o=0;for(let s=0;s<S;s++){let p=s+n;if(p<0||p>=c)continue;let f=t+p*l[1],g=p*v;if(e===Math.min(h-1,i?Math.round(g):Math.floor(g)))for(let e=0;e<k;e++){let t=e+u;if(t<0||t>=m)continue;let n=f+t*l[2],s=t*C;r===Math.min(d-1,i?Math.round(s):Math.floor(s))&&(o+=x[n+a])}}g[s+a]=o}}}}return a.makeTensorInfo(r.shape,r.dtype,g)}},lV={kernelName:f.D7i,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{dims:s}=n;(0,sg.C)(r,"reverse");let i=r.shape.length,o=f.ZSL.parseAxisParam(s,r.shape);if(0===i)return(0,sS.D)({inputs:{x:r},backend:a});let l=new f.ylz(r.shape,r.dtype),u=a.bufferSync(r);for(let e=0;e<l.size;e++){let t=l.indexToLoc(e),a=t.slice();o.forEach(e=>a[e]=r.shape[e]-1-a[e]),l.set(u.get(...a),...t)}return a.makeTensorInfo(l.shape,l.dtype,l.values)}},lU={kernelName:f.BK4,backendName:"cpu",kernelFunc:({inputs:e,attrs:t,backend:a})=>{let{image:n}=e,{radians:r,fillValue:s,center:i}=t,o=f.ZSL.getTypedArrayFromDType(n.dtype,f.ZSL.sizeFromShape(n.shape)),[l,u,h,d]=n.shape,[p,c]=f.C0T.getImageCenter(i,u,h),m=Math.sin(r),g=Math.cos(r),x=a.data.get(n.dataId).values;for(let e=0;e<l;e++){let t=e*h*u*d;for(let e=0;e<u;e++){let a=h*d*e;for(let n=0;n<h;n++){let r=n*d;for(let i=0;i<d;i++){let f=[l,e,n,i],b=f[2],y=f[1],v=(b-p)*g-(y-c)*m,C=(b-p)*m+(y-c)*g;v=Math.round(v+p),C=Math.round(C+c);let w=s;"number"!=typeof s&&(w=3===i?255:s[i]),v>=0&&v<h&&C>=0&&C<u&&(w=x[t+h*d*C+v*d+i]),o[t+a+r+i]=w}}}}return{dataId:a.write(o,n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}},lG=(0,sC.v)(f.hVg,e=>{let t=Math.floor(e);return e-t<.5?Math.floor(e):e-t>.5?Math.ceil(e):t%2==0?t:t+1}),lZ={kernelName:f.hVg,backendName:"cpu",kernelFunc:lG};var lQ=a(79583),lH=a(52488);let lK={kernelName:f.pJc,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{indices:r,updates:s}=t,{shape:i}=n,{sliceRank:o,numUpdates:l,sliceSize:u,strides:h,outputSize:d}=f.C0T.calculateShapes(s,r,i),p=a.bufferSync(r),c=a.bufferSync(s),m=(0,lH.b)(p,c,i,d,u,l,o,h,0,!0);return a.makeTensorInfo(i,m.dtype,m.values)}},lj={kernelName:f.uWl,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{sortedSequence:r,values:s}=t,{side:i}=n,o=function(e,t,a,n,r,s){let i=f.ZSL.getArrayFromDType("int32",a*r);for(let o=0;o<a;++o){let a=e.slice(o*n,(o+1)*n),l=o*r;for(let e=0;e<r;++e)i[l+e]="left"===s?function(e,t){let a=0,n=e.length,r=0;for(;a<n;)e[r=Math.floor((a+n)/2)]<t?a=r+1:n=r;return n}(a,t[e+l]):function(e,t){let a=0,n=e.length,r=0;for(;a<n;)e[r=Math.floor((a+n)/2)]<=t?a=r+1:n=r;return n}(a,t[e+l])}return i}(a.data.get(r.dataId).values,a.data.get(s.dataId).values,r.shape[0],r.shape[1],s.shape[1],i);return a.makeTensorInfo(s.shape,"int32",o)}},lX={kernelName:f.l6P,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{condition:n,t:r,e:s}=t;(0,sg.C)([n,r,s],"select");let i=n.shape.length,o=a.data.get(n.dataId).values,l=a.data.get(r.dataId).values,u=a.data.get(s.dataId).values,h=(0,f.TuY)(r.dtype,s.dtype),d=f.ZSL.makeZerosTypedArray(f.ZSL.sizeFromShape(r.shape),h),p=0,c=0===i||i>1||1===r.shape.length?1:f.ZSL.sizeFromShape(r.shape.slice(1));for(let e=0;e<o.length;e++)for(let t=0;t<c;t++)1===o[e]?d[p++]=l[e]:d[p++]=u[e];return a.makeTensorInfo(r.shape,h,d)}},lq=f.C0T.SELU_SCALEALPHA,lJ=f.C0T.SELU_SCALE,lY=(0,sC.v)(f.u$b,e=>e>=0?lJ*e:lq*(Math.exp(e)-1)),l0={kernelName:f.u$b,backendName:"cpu",kernelFunc:lY},l1=(0,sC.v)(f.YVe,e=>e<0?-1:+(e>0)),l2={kernelName:f.YVe,backendName:"cpu",kernelFunc:l1},l3=(0,sC.v)(f.hql,e=>Math.sin(e)),l4={kernelName:f.hql,backendName:"cpu",kernelFunc:l3},l5=(0,sC.v)(f.J3C,e=>Math.sinh(e)),l8={kernelName:f.J3C,backendName:"cpu",kernelFunc:l5},l9=Math.log(11920928955078125e-23)+2,l6=(0,sC.v)(f.Fin,e=>{let t=Math.exp(e);return e<l9?t:e>-l9?e:Math.log(1+t)}),l7={kernelName:f.Fin,backendName:"cpu",kernelFunc:l6},ue={kernelName:f.A8B,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{blockShape:s,paddings:i}=n;(0,sg.C)([r],"spaceToBatchND");let o=f.ZSL.sizeFromShape(s),l=[[0,0]];l.push(...i);for(let e=1+s.length;e<r.shape.length;++e)l.push([0,0]);let u=lI.kernelFunc({inputs:{x:r},backend:a,attrs:{paddings:l,constantValue:0}}),h=f.C0T.getReshaped(u.shape,s,o,!1),d=f.C0T.getPermuted(h.length,s.length,!1),p=f.C0T.getReshapedPermuted(u.shape,s,o,!1),c=sM({inputs:{x:u},backend:a,attrs:{shape:h}}),m=(0,sj.m)({inputs:{x:c},backend:a,attrs:{perm:d}}),g=sM({inputs:{x:m},backend:a,attrs:{shape:p}});return a.disposeIntermediateTensorInfo(u),a.disposeIntermediateTensorInfo(c),a.disposeIntermediateTensorInfo(m),g}};var ut=a(80967);let ua={kernelName:f.C8s,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{indices:n,values:r,denseShape:s,defaultValue:i}=t;if(1!==s.shape.length)throw Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(2!==n.shape.length)throw Error(`Indices must be a matrix, saw:
        ${n.shape}`);if(1!==r.shape.length)throw Error(`Values must be a vector, saw:
        ${r.shape}`);if(0!==i.shape.length)throw Error(`Default value must be a scalar, saw:
        ${i.shape}`);let o=a.data.get(n.dataId).values,l=a.data.get(r.dataId).values,u=a.data.get(s.dataId).values,h=a.data.get(i.dataId).values[0],[d,p,c,f,m]=(0,ut.y)(o,n.shape,n.dtype,l,r.dtype,u,h);return[a.makeTensorInfo(p,n.dtype,d),a.makeTensorInfo([p[0]],r.dtype,c),a.makeTensorInfo([f.length],"bool",new Uint8Array(f.map(e=>Number(e)))),a.makeTensorInfo([m.length],n.dtype,new Int32Array(m))]}};var un=a(20892);let ur={kernelName:f.BoJ,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{inputIndices:n,inputShape:r,newShape:s}=t;if(2!==n.shape.length)throw Error(`Input indices should be a matrix but received shape
        ${n.shape}`);if(1!==r.shape.length)throw Error(`Input shape should be a vector but received shape
        ${r.shape}`);if(1!==s.shape.length)throw Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(a.data.get(r.dataId).values),o=a.data.get(n.dataId).values,l=Array.from(a.data.get(s.dataId).values),[u,h,d]=(0,un.l)(o,n.shape,n.dtype,i,l);return[a.makeTensorInfo(h,n.dtype,u),a.makeTensorInfo([d.length],s.dtype,new Int32Array(d))]}};var us=a(87118);let ui={kernelName:f.L6G,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{data:n,indices:r,segmentIds:s}=t;if(n.shape.length<1)throw Error("Data should be at least 1 dimensional but received scalar");if(1!==r.shape.length)throw Error(`Indices should be a vector but received shape
          ${r.shape}`);if(1!==s.shape.length)throw Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(r.shape[0]!==s.shape[0])throw Error("segmentIds and indices should have same size.");let i=a.data.get(n.dataId).values,o=a.data.get(r.dataId).values,l=a.data.get(s.dataId).values,[u,h]=(0,us.z)(i,n.shape,n.dtype,o,l,!0);return a.makeTensorInfo(h,n.dtype,u)}},uo={kernelName:f.DvZ,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{data:n,indices:r,segmentIds:s}=t;if(n.shape.length<1)throw Error("Data should be at least 1 dimensional but received scalar");if(1!==r.shape.length)throw Error(`Indices should be a vector but received shape
         ${r.shape}`);if(1!==s.shape.length)throw Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(r.shape[0]!==s.shape[0])throw Error("segmentIds and indices should have same size.");let i=a.data.get(n.dataId).values,o=a.data.get(r.dataId).values,l=a.data.get(s.dataId).values,[u,h]=(0,us.z)(i,n.shape,n.dtype,o,l);return a.makeTensorInfo(h,n.dtype,u)}},ul={kernelName:f.jgd,backendName:"cpu",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{sparseIndices:s,sparseValues:i,defaultValue:o}=a,{outputShape:l}=r,{sliceRank:u,numUpdates:h,sliceSize:d,strides:p,outputSize:c}=f.C0T.calculateShapes(i,s,l),m=n.bufferSync(s);switch(i.dtype){case"bool":{let e=n.bufferSync(i),a=!!n.data.get(o.dataId).values[0];t=(0,lH.b)(m,e,l,c,d,h,u,p,a,!1);break}case"float32":{let e=n.bufferSync(i),a=n.data.get(o.dataId).values[0];t=(0,lH.b)(m,e,l,c,d,h,u,p,a,!1);break}case"int32":{let e=n.bufferSync(i),a=n.data.get(o.dataId).values[0];t=(0,lH.b)(m,e,l,c,d,h,u,p,a,!1);break}case"string":{let e=n.bufferSync(i),a=f.ZSL.decodeString(n.data.get(o.dataId).values[0]);t=(0,lH.b)(m,e,l,c,d,h,u,p,a,!1);break}default:throw Error(`Unsupported type ${i.dtype}`)}return n.makeTensorInfo(l,t.dtype,t.values)}},uu={kernelName:f.Blb,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{numOrSizeSplits:s,axis:i}=n,o=f.ZSL.parseAxisParam(i,r.shape)[0],l=f.C0T.prepareSplitSize(r,s,o),u=Array(r.shape.length).fill(0),h=r.shape.slice();return l.map(e=>{let t=[...h];t[o]=e;let n=(0,id.di)({inputs:{x:r},backend:a,attrs:{begin:u,size:t}});return u[o]+=e,n})}};var uh=a(77647);let ud={kernelName:f.M6A,backendName:"cpu",kernelFunc:({inputs:e,backend:t})=>{let{x:a}=e;(0,sg.C)(a,"square");let n=t.data.get(a.dataId).values,r=new Float32Array(n.length);for(let e=0;e<n.length;++e){let t=n[e];r[e]=t*t}return{dataId:t.write(r,a.shape,a.dtype),shape:a.shape,dtype:a.dtype}}};var up=a(59353),uc=a(92786);let uf=(0,sC.v)(f.pnw,(e,t)=>isNaN(e)?NaN:e>0?1:t.alpha),um={kernelName:f.pnw,backendName:"cpu",kernelFunc:uf};var ug=a(5953);let ux={kernelName:f.UcO,backendName:"cpu",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{begin:i,end:o,strides:l,beginMask:u,endMask:h,ellipsisMask:d,newAxisMask:p,shrinkAxisMask:c}=r;(0,sg.C)(s,"stridedSlice");let{finalShapeSparse:m,finalShape:g,isIdentity:x,sliceDim0:b,isSimpleSlice:y,begin:v,end:C,strides:w}=f.Kro.sliceInfo(s.shape,i,o,l,u,h,d,p,c);if(x)t=sM({inputs:{x:s},backend:n,attrs:{shape:g}});else if(b||y){f.ZSL.assert(s.shape.length>=1,()=>`Input must have rank at least 1, got: ${s.shape.length}`);let e=f.Kro.computeOutShape(v,C,w),a=(0,id.di)({inputs:{x:s},backend:n,attrs:{begin:v,size:e}});t=sM({inputs:{x:a},backend:n,attrs:{shape:g}}),n.disposeIntermediateTensorInfo(a)}else{let e=n.bufferSync(s),a=(0,ug.e)(m,e,w,v);t=n.makeTensorInfo(g,a.dtype,a.values)}return t}};var ub=a(91453);let uy={kernelName:f.YAb,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{separator:r,nGramWidths:s,leftPad:i,rightPad:o,padWidth:l,preserveShortSequences:u}=n,{data:h,dataSplits:d}=t,p=a.data.get(h.dataId).values,c=a.data.get(d.dataId).values,[f,m]=(0,ub.G)(p,c,r,s,i,o,l,u);return[a.makeTensorInfo([f.length],"string",f),a.makeTensorInfo(d.shape,"int32",m)]}};var uv=a(12799);let uC={kernelName:f.iW0,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{skipEmpty:r}=n,{input:s,delimiter:i}=t;if("string"!==s.dtype)throw Error("Input must be of datatype string");if(1!==s.shape.length)throw Error(`Input must be a vector, got shape: ${s.shape}`);if(0!==i.shape.length)throw Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let o=a.data.get(s.dataId).values,l=a.data.get(i.dataId).values[0],[u,h,d]=(0,uv.S)(o,l,r),p=h.length;return[a.makeTensorInfo([p,2],"int32",u),a.makeTensorInfo([p],"string",h),a.makeTensorInfo([2],"int32",new Int32Array(d))]}};var uw=a(24068);let uI={kernelName:f.$jE,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{numBuckets:r}=n,{input:s}=t;if("string"!==s.dtype)throw Error("Input must be of datatype string");if(r<=0)throw Error("Number of buckets must be at least 1");let i=a.data.get(s.dataId).values,o=(0,uw.f)(i,r);return a.makeTensorInfo(s.shape,"int32",o)}},uS=(0,sC.v)(f.oFs,e=>Math.tan(e)),uk={kernelName:f.oFs,backendName:"cpu",kernelFunc:uS},uN=(0,sC.v)(f.iuW,e=>Math.tanh(e)),uT={kernelName:f.iuW,backendName:"cpu",kernelFunc:uN},u$={kernelName:f.X4r,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a}=e,{tensor:n,indices:r,updates:s}=t,{sliceRank:i,numUpdates:o,sliceSize:l,strides:u,outputSize:h}=f.C0T.calculateShapes(s,r,n.shape),d=a.bufferSync(r),p=a.bufferSync(s),c=a.bufferSync(n),m=(0,lH.b)(d,p,n.shape,h,l,o,i,u,c,!1);return a.makeTensorInfo(n.shape,m.dtype,m.values)}};var uE=a(31368);let uF={kernelName:f.FAs,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{reps:s}=n;(0,sg.C)(r,"tile");let i=(0,uE.D)(a.bufferSync(r),s);return a.makeTensorInfo(i.shape,i.dtype,i.values)}};var uA=a(65132);let uR={kernelName:f.TBb,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{k:s,sorted:i}=n;(0,sg.C)(r,"topk");let o=a.data.get(r.dataId).values,[l,u]=(0,uA.x)(o,r.shape,r.dtype,s,i);return[a.makeTensorInfo(l.shape,l.dtype,l.values),a.makeTensorInfo(u.shape,u.dtype,u.values)]}},uD={kernelName:f.dLy,backendName:"cpu",kernelFunc:function(e){let{inputs:t,attrs:a,backend:n}=e,{image:r,transforms:s}=t,{interpolation:i,fillMode:o,fillValue:l,outputShape:u}=a,[h,d,p,c]=r.shape,[m,g]=null!=u?u:[d,p],x=[h,m,g,c],b=f.ZSL.computeStrides(r.shape),y=b[0],v=b[1],C=b[2],w=f.ZSL.computeStrides(x),I=w[0],S=w[1],k=w[2],N=f.ZSL.getTypedArrayFromDType(r.dtype,f.ZSL.sizeFromShape(x));N.fill(l);let T=n.data.get(r.dataId).values,$=n.data.get(s.dataId).values;for(let e=0;e<h;++e){let t=1===s.shape[0]?$:$.subarray(8*e,8*e+8);for(let a=0;a<m;++a)for(let n=0;n<g;++n)for(let r=0;r<c;++r){let s,u=t[6]*n+t[7]*a+1;if(0===u)continue;let h=(t[0]*n+t[1]*a+t[2])/u,c=(t[3]*n+t[4]*a+t[5])/u,f=uL(h,p,o),m=uL(c,d,o);switch(i){case"nearest":s=uO(T,d,p,y,v,C,e,Math.round(m),Math.round(f),r,l);break;case"bilinear":s=function(e,t,a,n,r,s,i,o,l,u,h){let d=Math.floor(o),p=Math.floor(l),c=d+1,f=p+1,m=(f-l)*uO(e,t,a,n,r,s,i,d,p,u,h)+(l-p)*uO(e,t,a,n,r,s,i,d,f,u,h),g=(f-l)*uO(e,t,a,n,r,s,i,c,p,u,h)+(l-p)*uO(e,t,a,n,r,s,i,c,f,u,h);return(c-o)*m+(o-d)*g}(T,d,p,y,v,C,e,m,f,r,l);break;default:throw Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${i}`)}N[e*I+a*S+n*k+r]=s}return n.makeTensorInfo(x,r.dtype,N)}return{dataId:n.write(N,x,r.dtype),shape:r.shape,dtype:r.dtype}}};function uL(e,t,a){switch(a){case"reflect":var n,r,s,i,o=e,l=t;let u=o;if(u<0)if(l<=1)u=0;else{let e=2*l;u<e&&(u=e*Math.trunc(-u/e)+u),u=u<-l?u+e:-u-1}else if(u>l-1)if(l<=1)u=0;else{let e=2*l;(u-=e*Math.trunc(u/e))>=l&&(u=e-u-1)}return f.ZSL.clamp(0,u,l-1);case"wrap":let h;return n=e,r=t,(h=n)<0?r<=1?h=0:h+=r*(Math.trunc(-h/(r-1))+1):h>r-1&&(r<=1?h=0:h-=r*Math.trunc(h/(r-1))),f.ZSL.clamp(0,h,r-1);case"nearest":return s=e,i=t,f.ZSL.clamp(0,s,i-1);default:return e}}function uO(e,t,a,n,r,s,i,o,l,u,h){return 0<=o&&o<t&&0<=l&&l<a?e[i*n+o*r+l*s+u]:h}var u_=a(45669);let uP={kernelName:f.EwU,backendName:"cpu",kernelFunc:function(e){let{inputs:t,attrs:a,backend:n}=e,{axis:r}=a,{x:s}=t;(0,sg.C)(s,"unique");let i=n.data.get(s.dataId).values,{outputValues:o,outputShape:l,indices:u}=(0,u_.w)(i,r,s.shape,s.dtype);return[n.makeTensorInfo(l,s.dtype,o),n.makeTensorInfo([u.length],"int32",u)]}},uM={kernelName:f.dXR,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{value:r}=t,{axis:s}=n;s<0&&(s+=r.shape.length);let i=r.shape.length,o=r.shape[s],l=Array(i-1),u=0;for(let e=0;e<i;e++)e!==s&&(l[u++]=r.shape[e]);let h=Array(i).fill(0),d=r.shape.slice();d[s]=1;let p=Array(o);for(let e=0;e<p.length;e++){h[s]=e;let t=(0,id.di)({inputs:{x:r},backend:a,attrs:{begin:h,size:d}});p[e]=sM({inputs:{x:t},backend:a,attrs:{shape:l}}),a.disposeIntermediateTensorInfo(t)}return p}},uz={kernelName:f.pPe,backendName:"cpu",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,segmentIds:s}=t,{numSegments:i}=n;(0,sg.C)(r,"unsortedSegmentSum");let o=r.shape.length,l=s.shape.length,u=[],h=[],d=o-l,p=s;for(let e=0;e<d;++e){let t=oo({inputs:{input:p},backend:a,attrs:{dim:e+1}});p=t,h.push(t)}for(let e=0;e<i;++e){let t=f.ZSL.createScalarValue(e,"int32"),n=a.makeTensorInfo([],"int32",t),s=(0,i9.LC)({inputs:{a:n,b:p},backend:a}),i=(0,ib.wg)({inputs:{x:s},backend:a,attrs:{dtype:"float32"}}),o=(0,i1.lw)({inputs:{a:i,b:r},backend:a}),l=i3({inputs:{x:o},backend:a,attrs:{axis:0,keepDims:!1}});u.push(l),h.push(n),h.push(s),h.push(i),h.push(o),h.push(l)}let c=lC({inputs:u,backend:a,attrs:{axis:0}});return h.forEach(e=>a.disposeIntermediateTensorInfo(e)),c}};for(let e of[sV,sU.lO,sZ,sH,sP.UK,sK,sX,sq,sJ,sY,s1,s3,s5,s7,it,ii,io,il,iu,sB,ih,ip,im,ig.LY,ix,ib.Ml,iy.uf,iC,iw.v,iI,iE,iA,iR,iD,iL,iO,i_,iM,iW,iB,iV,iU,iG,iZ,iH,iK,ij,iX,iq,iJ,iY,i0,i5,sI,i8,i9.RY,os,oi.AC,ol,ou.Yp,om,ox,ob,oy.Hc,ov.Uc,oC,ow,oS,oN,oT.xp,o$.VM,sS.F,oE,iN,oA,oD,oO,sN,o_.YW,oP.Q,oz,oW.Fx,oV,oZ,oH,oX,oq,oJ,o2,o3.l9,o4,o5,o8,o9,o6,o7,le,lt.Nu,la,ls,ll,i1.tJ,lu.hd,ld,lc,lm,lg.AL,lx,lv,lw,lI,lN,sF,lT.S3,lE,lA,lD,lO,iT.r,op,lP,sR,sL,sz,lM,lz,lW,lB,lV,lU,lZ,lQ.Lt,lK,lj,lX,l0,sO.X3,l2,l4,l8,id.lv,lo,l7,ue,ua,ur,ui,uo,ul,uu,uh.Fu,ud,up.b2,uc.C,um,ux,uy,uC,uI,oc.Zl,i4,uk,uT,u$,uF,uR,uD,sj.W,uP,uM,uz,ly])(0,f.tAK)(e);var uW=a(81317);let uB="4.22.0";var uV=a(27793),uU=a(69123),uG=a(25810),uZ=a(63440);function uQ(){(0,f._K2)().set("WEBGL_FORCE_F16_TEXTURES",!0)}f.eMq.isBrowser()&&(0,f.gJX)("webgl",()=>new uW.Q6,2);let uH={forceHalfFloat:uQ};var uK=a(26811);let uj=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;class uX{constructor(e,t,a){this.variableNames=["A","B"],this.outputShape=f.C0T.assertAndGetBroadcastShape(t,a),this.enableShapeUniforms=(0,uK.ik)(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}}var uq=a(26745),uJ=a(45392);let uY=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;class u0{constructor(e,t,a,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=f.C0T.assertAndGetBroadcastShape(t,a);const r=this.outputShape.length;this.enableShapeUniforms=(0,uK.ik)(r);let s="";if(n)if(0===r||1===f.ZSL.sizeFromShape(this.outputShape))s=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else{const e=(0,uJ.bf)(r);if(s=`
          ${e} coords = getOutputCoords();
        `,1===r)this.enableShapeUniforms?s+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:s+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{const e=(0,uq.Jp)("coords",r);this.enableShapeUniforms?s+=`
            bool nextRowOutOfBounds =
              (${e[r-2]} + 1) >= outShape[${r} - 2];
            bool nextColOutOfBounds =
              (${e[r-1]} + 1) >= outShape[${r} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:s+=`
            bool nextRowOutOfBounds =
              (${e[r-2]} + 1) >= ${this.outputShape[r-2]};
            bool nextColOutOfBounds =
              (${e[r-1]} + 1) >= ${this.outputShape[r-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${s}

        setOutput(result);
      }
    `}}function u1(e){let{inputs:t,backend:a}=e,{x:n}=t;return a.incRef(n.dataId),{dataId:n.dataId,shape:n.shape,dtype:n.dtype}}let u2={kernelName:f.lzr,backendName:"webgl",kernelFunc:u1};function u3(e){let{inputs:t,backend:a}=e,{real:n,imag:r}=t,s=a.makeTensorInfo(n.shape,"complex64");return a.texData.get(s.dataId).complexTensorInfos={real:u1({inputs:{x:n},backend:a}),imag:u1({inputs:{x:r},backend:a})},s}let u4={kernelName:f.pr3,backendName:"webgl",kernelFunc:u3},u5="return (a < 0.) ? b * a : a;",u8=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`,u9={kernelName:f.X0$,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{alpha:s}=n,i=a.makeTensorInfo([],"float32",f.ZSL.createScalarValue(s,"float32")),o=(0,f._K2)().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new u0(u8,r.shape,i.shape):new uX(u5,r.shape,i.shape),l=a.runWebGLProgram(o,[r,i],"float32");return a.disposeIntermediateTensorInfo(i),l}},u6="return (a < 0.) ? b * a : a;",u7=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`,he={kernelName:f.Ncv,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{x:n,alpha:r}=t,s=(0,f._K2)().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new u0(u7,n.shape,r.shape):new uX(u6,n.shape,r.shape);return a.runWebGLProgram(s,[n,r],"float32")}};var ht=a(40682),ha=a(8009);let hn="if (isnan(x)) return x;";function hr({opSnippet:e,packedOpSnippet:t,cpuKernelImpl:a,dtype:n}){return({inputs:r,backend:s})=>{let i,{x:o}=r,l=n||o.dtype;if(s.shouldExecuteOnCPU([o])&&null!=a){let e=a(s.texData.get(o.dataId).values,l);return s.makeTensorInfo(o.shape,l,e)}return i=(0,f._K2)().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&null!=t?new ha.rf(o.shape,t):new ht.hE(o.shape,e),s.runWebGLProgram(i,[o],l)}}function hs({opSnippet:e,packedOpSnippet:t,checkOutOfBounds:a=!1,supportsComplex:n=!1,cpuKernelImpl:r,dtype:s}){return({inputs:i,backend:o})=>{let l,{a:u,b:h}=i;if(n&&"complex64"===u.dtype){let t=o.texData.get(u.dataId),a=o.texData.get(h.dataId),[n,r]=[[t.complexTensorInfos.real,a.complexTensorInfos.real],[t.complexTensorInfos.imag,a.complexTensorInfos.imag]].map(t=>{let[a,n]=t,r={dataId:a.dataId,dtype:a.dtype,shape:u.shape},s={dataId:n.dataId,dtype:n.dtype,shape:h.shape},i=new uX(e,u.shape,h.shape);return o.runWebGLProgram(i,[r,s],(0,f.TuY)(a.dtype,n.dtype))}),s=u3({inputs:{real:n,imag:r},backend:o});return o.disposeIntermediateTensorInfo(n),o.disposeIntermediateTensorInfo(r),s}let d=s||(0,f.TuY)(u.dtype,h.dtype);if(("string"===u.dtype||"string"===h.dtype||o.shouldExecuteOnCPU([u,h]))&&null!=r){let e=o.texData.get(u.dataId).values,t=o.texData.get(h.dataId).values,a="string"===u.dtype?f.C0T.fromUint8ToStringArray(e):e,n="string"===u.dtype?f.C0T.fromUint8ToStringArray(t):t,[s,i]=r(u.shape,h.shape,a,n,d),l=o.makeTensorInfo(i,d);return o.texData.get(l.dataId).values=s,l}return l=(0,f._K2)().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&null!=t?new u0(t,u.shape,h.shape,a):new uX(e,u.shape,h.shape),o.runWebGLProgram(l,[u,h],d)}}function hi(e,t=!1){if("linear"===e)return t?ha._Q:ht._Q;if("relu"===e)return t?ha.X8:ht.X8;if("elu"===e)return t?ha.X0:ht.X0;if("relu6"===e)return t?ha.Nb:ht.Nb;if("prelu"===e)return t?u7:u6;else if("leakyrelu"===e)return t?u8:u5;else if("sigmoid"===e)return t?ha.Hq:ht.Hq;throw Error(`Activation ${e} has not been implemented for the WebGL backend.`)}class ho{constructor(e,t,a,n=!1,r=!1,s=!1,i=null,o=!1,l=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a,this.enableShapeUniforms=(0,uK.ik)(this.outputShape.length);const u=Math.ceil((n?e[1]:e[2])/2),h=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],d=r?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"];let p="",c="";i&&(p=o?`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:l?`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:`vec4 activation(vec4 x) {
          ${i}
        }`,c="result = activation(result);"),s&&this.variableNames.push("bias"),o&&this.variableNames.push("preluActivationWeights"),l&&this.variableNames.push("leakyreluAlpha");let f="rc.x",m="rc.x";e[0]<t[0]?f=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(m=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${p}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${u}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${f};
        int batchB = ${m};
        for (int i = 0; i < ${u}; i++) {
          vec4 a = getMatrixA(batchA, ${n?"i * 2, rc.y":"rc.y, i * 2"});
          vec4 b = getMatrixB(batchB, ${r?"rc.z, i * 2":"i * 2, rc.z"});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${h[0]} * ${d[0]});
          result += (${h[1]} * ${d[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${s?"result += getBiasAtOutCoords();":""}

        ${c}

        setOutput(result);
      }
    `}}class hl{constructor(e,t,a){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=f.C0T.assertAndGetBroadcastShape(t,a),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}}var hu=a(26170);let hh="return a * b;";function hd(e){let t,{inputs:a,backend:n}=e,{a:r,b:s}=a,i=f.C0T.upcastType(r.dtype,s.dtype);if("complex64"===r.dtype){let e=n.texData.get(r.dataId),t=n.texData.get(s.dataId),a=new hl("return areal * breal - aimag * bimag;",r.shape,s.shape),i=new hl("return areal * bimag + aimag * breal;",r.shape,s.shape),o=[{dataId:e.complexTensorInfos.real.dataId,dtype:e.complexTensorInfos.real.dtype,shape:r.shape},{dataId:e.complexTensorInfos.imag.dataId,dtype:e.complexTensorInfos.imag.dtype,shape:r.shape},{dataId:t.complexTensorInfos.real.dataId,dtype:t.complexTensorInfos.real.dtype,shape:s.shape},{dataId:t.complexTensorInfos.imag.dataId,dtype:t.complexTensorInfos.imag.dtype,shape:s.shape}],l=n.runWebGLProgram(a,o,"float32"),u=n.runWebGLProgram(i,o,"float32"),h=u3({inputs:{real:l,imag:u},backend:n});return n.disposeIntermediateTensorInfo(l),n.disposeIntermediateTensorInfo(u),h}if(n.shouldExecuteOnCPU([r,s])){let e=n.texData.get(r.dataId),t=n.texData.get(s.dataId),[a,o]=(0,hu.Xe)(r.shape,s.shape,e.values,t.values,i),l=n.makeTensorInfo(o,i);return n.texData.get(l.dataId).values=a,l}return t=(0,f._K2)().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new u0(hh,r.shape,s.shape):new uX(hh,r.shape,s.shape),n.runWebGLProgram(t,[r,s],i)}let hp={kernelName:f.xu7,backendName:"webgl",kernelFunc:hd};var hc=a(41863);function hf(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{shape:s}=n,i=f.ZSL.sizeFromShape(r.shape),o=f.ZSL.inferFromImplicitShape(s,i),l=f.ZSL.sizeFromShape(o);f.ZSL.assert(i===l,()=>`The new shape (${o}) has ${l} elements and the old shape (${r.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let u=a.texData.get(r.dataId);if(u.isPacked&&!(0,uU.isReshapeFree)(r.shape,o)&&!(null!==u.texture&&(0,uU.isReshapeFree)(u.shape,o))){let e,t,n,s,i,l;return e=[(0,uU.getBatchDim)(r.shape),...(0,uU.getRowsCols)(r.shape)],t={dtype:r.dtype,shape:e,dataId:r.dataId},n=[(0,uU.getBatchDim)(o),...(0,uU.getRowsCols)(o)],s=new hc.R(n,e),i=[e],{dataId:(l=a.runWebGLProgram(s,[t],r.dtype,i,!0)).dataId,shape:o,dtype:l.dtype}}return a.incRef(r.dataId),{dataId:r.dataId,shape:o,dtype:r.dtype}}let hm={kernelName:f.R23,backendName:"webgl",kernelFunc:hf};class hg{constructor(e,t){this.variableNames=["x"];const{windowSize:a,batchSize:n,inSize:r,outSize:s}=e;this.outputShape=[n,s];const i=4*Math.floor(a/4),o=a%4;let l="sumValue += dot(values, ones);";if(null!=t){const e=1/t;l=`sumValue += dot(values * ${f.ZSL.isInt(e)?e.toPrecision(2):e}, ones);`}let u="";r%a>0&&(u=`
        if (inIdx < 0 || inIdx >= ${r}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${a};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${i};
        if (${1===o}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${2===o}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${3===o}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}}class hx{constructor(e,t){this.variableNames=["x"];const{windowSize:a,batchSize:n,inSize:r,outSize:s}=e;this.outputShape=[n,s];let i="0.0",o="";"prod"===t?i="1.0":"min"===t?(i="1.0 / 1e-20",o="min"):"max"===t&&(i="-1.0 / 1e-20",o="max");let l=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;"sum"===t?l="sumValue":"prod"===t?l="prodValue":"all"===t?l="allValue":"any"===t&&(l="anyValue");const u=4*Math.floor(a/4),h=a%4;let d=`
      if (${"sum"===t}) {
        sumValue += dot(values, ones);
      } else if (${"prod"===t}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${o}(values, minMaxValue);
        if (${"min"===t} || ${"max"===t}) {
          minMaxValue = ${o}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,p="vec4";"all"===t?(i="1.0",d=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,p="bvec4"):"any"===t&&(i="0.0",d=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,p="bvec4");let c="";r%a>0&&(c=`
        if (inIdx < 0 || inIdx >= ${r}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${a};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${p} values = ${p}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${d}
        }

        int inIdx = inOffset + ${u};
        if (${1===h}) {
          ${p} values = ${p}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${d}
        } else if (${2===h}) {
          ${p} values = ${p}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${d}
        } else if (${3===h}) {
          ${p} values = ${p}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${d}
        }
        setOutput(${l});
      }
    `}}function hb(e,t,a,n){let r=function(e){let t=[];for(;0===t.length||1!==t[t.length-1].outSize;){let a=t.length?t[t.length-1].outSize:e[1],n=f.C0T.computeOptimalWindowSize(a);t.push({inSize:a,windowSize:n,outSize:Math.ceil(a/n)})}return t}(e.shape),s=e;for(let i=0;i<r.length;i++){let o,l,{inSize:u,windowSize:h,outSize:d}=r[i];o="mean"===a?0===i?new hg({windowSize:h,inSize:u,batchSize:e.shape[0],outSize:d},u):new hg({windowSize:h,inSize:u,batchSize:e.shape[0],outSize:d}):new hx({windowSize:h,inSize:u,batchSize:e.shape[0],outSize:d},a),l=s,s=n.runWebGLProgram(o,[s],t),l.dataId!==e.dataId&&n.disposeIntermediateTensorInfo(l)}return s}class hy{constructor(e,t){this.variableNames=["A"];const a=Array(e.length);for(let n=0;n<a.length;n++)a[n]=e[t[n]];this.outputShape=a,this.rank=a.length;const n=(0,uJ.bf)(this.rank),r=function(e){let t=e.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let a=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=Array(t);for(let t=0;t<e.length;t++)n[e[t]]=a[t];return n.join()}(t);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${r}));
    }
    `}}class hv{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;const a=Array(e.length);for(let n=0;n<a.length;n++)a[n]=e[t[n]];if(this.outputShape=a,this.rank=a.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);const n=(0,uJ.bf)(this.rank),r=(0,uq.Fd)("rc",this.rank),s=Array(this.rank);for(let e=0;e<t.length;e++)s[t[e]]=r[e];const i=`vec2(${s.slice(-2).join()})`,o=`++${r[this.rank-1]} < ${a[this.rank-1]}`,l=`getChannel(getA(${s.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${l};
      if(${o}) {
        result[1] = ${l};
      }
      --${r[this.rank-1]};
      if(++${r[this.rank-2]} < ${a[this.rank-2]}) {
        result[2] = ${l};
        if(${o}) {
          result[3] = ${l};
        }
      }
      setOutput(result);
    }
    `}}function hC(e,t,a){let n=(0,f._K2)().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new hv(e.shape,t):new hy(e.shape,t);return a.runWebGLProgram(n,[e],e.dtype)}function hw(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,keepDims:i}=n;return function(e,t,a,n){let r=e.shape.length,s=f.ZSL.parseAxisParam(t,e.shape),i=s,o=f.C0T.getAxesPermutation(i,r),l=null!=o,u=e;l&&(u=hC(e,o,n),i=f.C0T.getInnerMostAxes(i.length,r)),f.C0T.assertAxesAreInnerMostDims("sum",i,r);let[h,d]=f.C0T.computeOutAndReduceShapes(u.shape,i),p=h;a&&(p=f.C0T.expandShapeToKeepDim(h,s));let c=f.ZSL.sizeFromShape(d),m=hf({inputs:{x:u},attrs:{shape:[f.ZSL.sizeFromShape(e.shape)/c,c]},backend:n}),g=hb(m,(0,f.chL)(e.dtype),"sum",n),x=hf({inputs:{x:g},attrs:{shape:p},backend:n});return n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(g),l&&n.disposeIntermediateTensorInfo(u),x}(r,s,i,a)}let hI={kernelName:f.WuN,backendName:"webgl",kernelFunc:hw};function hS(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{perm:i}=r,o=Array(s.shape.length);for(let e=0;e<o.length;e++)o[e]=s.shape[i[e]];if(n.shouldExecuteOnCPU([s])){let e=n.texData.get(s.dataId).values,a=(0,hu.Q5)(e,s.shape,s.dtype,i,o);t=n.makeTensorInfo(o,s.dtype),n.texData.get(t.dataId).values=a}else t=hC(s,i,n);return t}let hk={kernelName:f.wx0,backendName:"webgl",kernelFunc:hS};function hN({a:e,b:t,transposeA:a,transposeB:n,backend:r,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:o=0,activation:l=null}){let u,h=e.shape.length,d=t.shape.length,p=a?e.shape[h-2]:e.shape[h-1],c=n?t.shape[d-1]:t.shape[d-2],m=a?e.shape[h-1]:e.shape[h-2],g=n?t.shape[d-2]:t.shape[d-1],x=e.shape.slice(0,-2),b=t.shape.slice(0,-2),y=f.ZSL.sizeFromShape(x),v=f.ZSL.sizeFromShape(b),C=f.ZEY.assertAndGetBroadcastShape(e.shape.slice(0,-2),t.shape.slice(0,-2)).concat([m,g]);f.ZSL.assert(p===c,()=>`Error in matMul: inner shapes (${p}) and (${c}) of Tensors with shapes ${e.shape} and ${t.shape} and transposeA=${a} and transposeB=${n} must match.`);let w=a?[y,p,m]:[y,m,p],I=n?[v,g,c]:[v,c,g],S=hf({inputs:{x:e},backend:r,attrs:{shape:w}}),k=hf({inputs:{x:t},backend:r,attrs:{shape:I}}),N=[S,k],T=Math.max(y,v),$=a?S.shape[1]:S.shape[2],E=null!=s,F=null!=i,A="leakyrelu"===l,R=null!=l?hi(l,!0):null,D=E||F||A||null!=R;if((1===m||1===g)&&$>1e3&&!1===D){let e=S,t=k;a&&(e=hS({inputs:{x:S},backend:r,attrs:{perm:[0,2,1]}}),N.push(e)),n&&(t=hS({inputs:{x:k},backend:r,attrs:{perm:[0,2,1]}}),N.push(t));let s=1!==g,i=1===g,o=e;s&&(o=hf({inputs:{x:e},backend:r,attrs:{shape:[T,$,1]}}),N.push(o));let l=t;i&&(l=hf({inputs:{x:t},backend:r,attrs:{shape:[T,1,$]}}),N.push(l));let h=hd({inputs:{a:o,b:l},backend:r});u=hw({inputs:{x:h},backend:r,attrs:{axis:1===g?2:1,keepDims:!0}}),N.push(h)}else{let l=(0,f.TuY)(e.dtype,t.dtype),h=new ho(w,I,[T,m,g],a,n,E,R,F,A),d=[S,k];if(null!=s&&d.push(s),F&&d.push(i),A){let e=r.makeTensorInfo([],"float32",f.ZSL.createScalarValue(o,"float32"));d.push(e),N.push(e)}u=r.runWebGLProgram(h,d,l)}let L=hf({inputs:{x:u},backend:r,attrs:{shape:C}});for(let e of(N.push(u),N))r.disposeIntermediateTensorInfo(e);return L}let hT={kernelName:f.Dr,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{a:r,b:s,bias:i,preluActivationWeights:o}=t,{transposeA:l,transposeB:u,activation:h,leakyreluAlpha:d}=n;return hN({a:r,b:s,transposeA:l,transposeB:u,backend:a,bias:i,preluActivationWeights:o,leakyreluAlpha:d,activation:h})}},h$="return abs(x);",hE={kernelName:f.ljI,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n}=e,{x:r}=a;if(n.shouldExecuteOnCPU([r])&&"complex64"!==r.dtype){let e=n.texData.get(r.dataId),t=(0,hu.f8)(e.values);return n.makeTensorInfo(r.shape,r.dtype,t)}return t=(0,f._K2)().getBool("WEBGL_PACK_UNARY_OPERATIONS")?new ha.rf(r.shape,h$):new ht.hE(r.shape,h$),n.runWebGLProgram(t,[r],r.dtype)}},hF=hr({opSnippet:ht.dR+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`}),hA={kernelName:f.Vvy,backendName:"webgl",kernelFunc:hF},hR=hr({opSnippet:ht.dR+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`}),hD={kernelName:f.PH8,backendName:"webgl",kernelFunc:hR},hL="return a + b;",hO=hs({opSnippet:hL,packedOpSnippet:hL,supportsComplex:!0,cpuKernelImpl:hu.Gs}),h_={kernelName:f.OMN,backendName:"webgl",kernelFunc:hO};class hP{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((e,t)=>`T${t}`);const a=[];this.variableNames.forEach(e=>{a.push(`float v${e} = get${e}AtOutCoords();`)});const n=this.variableNames.map(e=>`v${e}`).join(" + ");this.userCode=`
      void main() {
        ${a.join("\n        ")}

        float result = ${n};
        setOutput(result);
      }
    `}}class hM{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((e,t)=>`T${t}`);const a=[];this.variableNames.forEach(e=>{a.push(`vec4 v${e} = get${e}AtOutCoords();`)});const n=this.variableNames.map(e=>`v${e}`).join(" + ");this.userCode=`
      void main() {
        ${a.join("\n        ")}

        vec4 result = ${n};
        setOutput(result);
      }
    `}}let hz={kernelName:f.EkD,backendName:"webgl",kernelFunc:function e(t){let{inputs:a,backend:n}=t;if(1===a.length)return u1({inputs:{x:a[0]},backend:n});if(a.length>(0,f._K2)().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let t=Math.floor(a.length/2),r=e({inputs:a.slice(0,t),backend:n}),s=e({inputs:a.slice(t),backend:n});return e({inputs:[r,s],backend:n})}let r=a.map(e=>e.dtype).reduce((e,t)=>(0,f.TuY)(e,t)),s=a.map(e=>e.shape),i=(0,f._K2)().getBool("WEBGL_PACK")?new hM(a[0].shape,s):new hP(a[0].shape,s);return n.runWebGLProgram(i,a,r)}},hW={kernelName:f.u8Z,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{axis:i,keepDims:o}=r,l=s.shape.length,u=f.ZSL.parseAxisParam(i,s.shape),h=u,d=f.C0T.getAxesPermutation(h,l),p=s;null!=d&&(p=hS({inputs:{x:s},backend:n,attrs:{perm:d}}),h=f.C0T.getInnerMostAxes(h.length,l)),f.C0T.assertAxesAreInnerMostDims("all",h,l);let[c,m]=f.C0T.computeOutAndReduceShapes(p.shape,h),g=hf({inputs:{x:p},backend:n,attrs:{shape:[-1,f.ZSL.sizeFromShape(m)]}}),x=hb(g,g.dtype,"all",n);return t=o?hf({inputs:{x:x},backend:n,attrs:{shape:f.C0T.expandShapeToKeepDim(c,u)}}):hf({inputs:{x:x},backend:n,attrs:{shape:c}}),n.disposeIntermediateTensorInfo(g),n.disposeIntermediateTensorInfo(x),null!=d&&n.disposeIntermediateTensorInfo(p),t}},hB={kernelName:f.FSt,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{axis:i,keepDims:o}=r,l=s.shape.length,u=f.ZSL.parseAxisParam(i,s.shape),h=u,d=f.C0T.getAxesPermutation(h,l),p=s;null!=d&&(p=hS({inputs:{x:s},backend:n,attrs:{perm:d}}),h=f.C0T.getInnerMostAxes(h.length,l)),f.C0T.assertAxesAreInnerMostDims("any",h,l);let[c,m]=f.C0T.computeOutAndReduceShapes(p.shape,h),g=hf({inputs:{x:p},backend:n,attrs:{shape:[-1,f.ZSL.sizeFromShape(m)]}}),x=hb(g,g.dtype,"any",n);return t=o?hf({inputs:{x:x},backend:n,attrs:{shape:f.C0T.expandShapeToKeepDim(c,u)}}):hf({inputs:{x:x},backend:n,attrs:{shape:c}}),n.disposeIntermediateTensorInfo(g),n.disposeIntermediateTensorInfo(x),null!=d&&n.disposeIntermediateTensorInfo(p),t}};class hV{constructor(e,t,a){this.variableNames=["A"];const{windowSize:n,batchSize:r,outSize:s}=e;a||this.variableNames.push("bestIndicesA"),this.outputShape=[r,s],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${a?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));"};
          float candidate = getA(batch, inIdx);
          if (candidate ${"max"===t?">":"<"} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}}class hU{constructor(e,t,a,n){let r,s;this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,f.ZSL.assert(e.length>2,()=>`Packed arg${a.charAt(0).toUpperCase()+a.slice(1)} supports only inputs with rank above 2.`);const i=Math.ceil(e[e.length-1]/t);this.outputShape=e.slice(0,-1),i>1&&this.outputShape.push(i),n||this.variableNames.push("bestIndicesA");const o=this.outputShape,l=o.length,u=(0,uJ.bf)(l),h=(0,uq.Jp)("coords",l);if(1===i){s=l+1;const e=(0,uJ.bf)(s);r=`
        ${e} sourceLocR = ${e}(${h.join()}, 0);
        ++${h[l-1]};
        ${e} sourceLocG = ${e}(${h.join()}, 0);
        ++${h[l-2]};
        ${e} sourceLocA = ${e}(${h.join()}, 0);
        --${h[l-1]};
        ${e} sourceLocB = ${e}(${h.join()}, 0);
        --${h[l-2]};`}else s=l,r=`
        ${u} sourceLocR = coords;
        ++${h[l-1]};
        ${u} sourceLocG = coords;
        ++${h[l-2]};
        ${u} sourceLocA = coords;
        --${h[l-1]};
        ${u} sourceLocB = coords;
        --${h[l-2]};`;const d=["x","y","z","w","u","v"].slice(0,s),p="."+d[s-1],c=d.map(e=>"int "+e),m=(0,uq.Jp)("sourceLocR",s-1).concat("inIdx.r"),g=(0,uq.Jp)("sourceLocG",s-1).concat("inIdx.g"),x=(0,uq.Jp)("sourceLocB",s-1).concat("inIdx.b"),b=(0,uq.Jp)("sourceLocA",s-1).concat("inIdx.a"),y="max"===a?"greaterThan":"lessThan",v=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${m.join()}),
                             getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()})));`,C=`vec4(
            getAChannel(${m.join()}),
            hasNextCol ? getAChannel(${g.join()}) : 0.,
            hasNextRow ? getAChannel(${x.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${b.join()}) : 0.)`,w=n?"":`
      float getBestIndicesAChannel(${c.join()}) {
        return getChannel(getBestIndicesA(${d.join()}),
                                          vec2(${d.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${c.join()}) {
        return getChannel(getA(${d.join()}),
                               vec2(${d.slice(-2).join()}));
      }
      ${w}
      void main() {
        ${u} coords = getOutputCoords();
        bool hasNextCol = ${h[l-1]} < ${o[l-1]-1};
        bool hasNextRow = ${h[l-2]} < ${o[l-2]-1};
        ${r}
        ivec4 srcIdx = ivec4(sourceLocR${p}, sourceLocG${p},
          sourceLocB${p}, sourceLocA${p}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${C};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${v}
          vec4 candidate = ${C};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${y}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}}function hG(e,t,a,n){let r=[a];if(f.C0T.assertAxesAreInnerMostDims("arg"+n.charAt(0).toUpperCase()+n.slice(1),r,t.shape.length),!(0,f._K2)().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let a=[],s=e.texData.get(t.dataId),i=null!==s&&s.isPacked,o=t;i&&a.push(o=e.unpackTensor(t));let[l,u]=f.C0T.computeOutAndReduceShapes(o.shape,r),h=hf({inputs:{x:o},backend:e,attrs:{shape:[-1,f.ZSL.sizeFromShape(u)]}});a.push(h);let d=function e(t,a,n,r=null){let s=a.shape[0],i=a.shape[1];null!=r&&(s=r.shape[0],i=r.shape[1]);let o=f.C0T.computeOptimalWindowSize(i),l=new hV({windowSize:o,inSize:i,batchSize:s,outSize:Math.ceil(i/o)},n,null==r),u=[a];null!=r&&u.push(r);let h=t.runWebGLProgram(l,u,"int32");if(1===h.shape[1])return h;let d=e(t,a,n,h);return t.disposeIntermediateTensorInfo(h),d}(e,h,n);a.push(d);let p=hf({inputs:{x:d},backend:e,attrs:{shape:l}});return a.forEach(t=>e.disposeIntermediateTensorInfo(t)),p}return function e(t,a,n,r=null){let s=null!=r?r.shape:a.shape,i=s[s.length-1],o=new hU(s,f.C0T.computeOptimalWindowSize(i),n,null==r),l=null==r?[a]:[a,r],u=t.runWebGLProgram(o,l,"int32");if(u.shape.length===a.shape.length){let r=e(t,a,n,u);return t.disposeIntermediateTensorInfo(u),r}return u}(e,t,n)}let hZ={kernelName:f.Jp_,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s}=n,i=f.ZSL.parseAxisParam(s,r.shape),o=f.C0T.getAxesPermutation(i,r.shape.length),l=r,u=[];null!=o&&(u.push(l=hS({inputs:{x:r},backend:a,attrs:{perm:o}})),i=f.C0T.getInnerMostAxes(i.length,l.shape.length)),f.C0T.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let h=hG(a,l,i[0],"max");return u.forEach(e=>a.disposeIntermediateTensorInfo(e)),h}},hQ={kernelName:f.p_m,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s}=n,i=f.ZSL.parseAxisParam(s,r.shape),o=f.C0T.getAxesPermutation(i,r.shape.length),l=r,u=[];null!=o&&(u.push(l=hS({inputs:{x:r},backend:a,attrs:{perm:o}})),i=f.C0T.getInnerMostAxes(i.length,l.shape.length)),f.C0T.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let h=hG(a,l,i[0],"min");return u.forEach(e=>a.disposeIntermediateTensorInfo(e)),h}},hH=hr({opSnippet:ht.dR+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`}),hK={kernelName:f.QKF,backendName:"webgl",kernelFunc:hH},hj=hr({opSnippet:ht.dR+"return log(x + sqrt(x * x + 1.0));"}),hX={kernelName:f.epO,backendName:"webgl",kernelFunc:hj},hq=hr({opSnippet:ht.dR+`
  return atan(x);
`}),hJ={kernelName:f.TyE,backendName:"webgl",kernelFunc:hq},hY=hs({opSnippet:uj+`
  return atan(a, b);
`,packedOpSnippet:`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+uY+`
  return result;
`}),h0={kernelName:f.lxb,backendName:"webgl",kernelFunc:hY},h1=hr({opSnippet:ht.dR+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`}),h2={kernelName:f.zP9,backendName:"webgl",kernelFunc:h1};class h3{constructor(e,t,a,n=!1,r=!1){if(this.variableNames=["x"],"avg"===t&&a)throw Error("Cannot compute positions for average pool.");const s=e.filterWidth,i=e.strideHeight,o=e.strideWidth,l=e.dilationHeight,u=e.dilationWidth,h=e.effectiveFilterHeight,d=e.effectiveFilterWidth,p=e.padInfo.top,c=e.padInfo.left;this.outputShape=e.outShape;const f="avg"===t,m=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,g=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`;let x="0.0";if(f||(x="-1.0 / 1e-20"),a){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${o});
        const ivec2 pads = ivec2(${p}, ${c});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${h};
              wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${d};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?r?m:g:`wR * ${d} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let b=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;"avg"===t&&(b="avgValue / max(count, 1.0)");const y=4*Math.floor(s/4),v=s%4,C=`
      if (${f}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = max(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${o});
      const ivec2 pads = ivec2(${p}, ${c});
      const float initializationValue = ${x};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${x});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${h};
            wR += ${l}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${y}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${C}
          }

          int xC = xCCorner + ${y};
          if (${1===v}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${C}
          } else if (${2===v}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${C}
          } else if (${3===v}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${C}
          }
        }
        setOutput(${b});
      }
    `}}class h4{constructor(e,t,a,n=!1,r=!1){if(this.variableNames=["x"],"avg"===t&&a)throw Error("Cannot compute positions for average pool.");const s=e.filterWidth,i=e.strideDepth,o=e.strideHeight,l=e.strideWidth,u=e.dilationDepth,h=e.dilationHeight,d=e.dilationWidth,p=e.effectiveFilterDepth,c=e.effectiveFilterHeight,f=e.effectiveFilterWidth,m=e.padInfo.front,g=e.padInfo.top,x=e.padInfo.left;this.outputShape=e.outShape;const b="avg"===t;let y="0.0";if(b||(y="-1.0 / 1e-20"),a){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${o}, ${l});
        const ivec3 pads = ivec3(${m}, ${g}, ${x});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${p};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${c};
                wR += ${h}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${f};
                  wC += ${d}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?r?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${c} * ${f} +
                      wR * ${f} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let v=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;"avg"===t&&(v="avgValue / max(count, 1.0)");const C=4*Math.floor(s/4),w=s%4,I=`
      if (${b}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = max(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${o}, ${l});
      const ivec3 pads = ivec3(${m}, ${g}, ${x});
      const float initializationValue = ${y};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${y});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${c};
            wR += ${h}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${C}; wC += 4) {
              int xC = xCCorner + wC * ${d};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                getValue(batch, xD, xR, xC + 2 * ${d}, ch),
                getValue(batch, xD, xR, xC + 3 * ${d}, ch)
              );

              ${I}
            }

            int xC = xCCorner + ${C};
            if (${1===w}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${I}
            } else if (${2===w}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                initializationValue,
                initializationValue
              );

              ${I}
            } else if (${3===w}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                getValue(batch, xD, xR, xC + 2 * ${d}, ch),
                initializationValue
              );

              ${I}
            }
          }
        }
        setOutput(${v});
      }
    `}}let h5={kernelName:f.ho8,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t;(0,uU.assertNotComplex)(r,"avgPool");let{filterSize:s,strides:i,pad:o,dimRoundingMode:l}=n;f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(i,1),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '1'`);let u=f.C0T.computePool2DInfo(r.shape,s,i,1,o,l);if(1===u.filterWidth&&1===u.filterHeight&&f.ZSL.arraysEqual(u.inShape,u.outShape))return u1({inputs:{x:r},backend:a});let h=new h3(u,"avg",!1);return a.runWebGLProgram(h,[r],"float32")}},h8={kernelName:f.cS,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{filterSize:s,strides:i,pad:o,dimRoundingMode:l,dataFormat:u}=n,h=new h4(f.C0T.computePool3DInfo(r.shape,s,i,[1,1,1],o,l,u),"avg",!1);return a.runWebGLProgram(h,[r],"float32")}};class h9{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;const t=e.filterHeight,a=e.filterWidth,n=e.strideHeight,r=e.strideWidth,s=e.dilationHeight,i=e.dilationWidth,o=e.effectiveFilterHeight,l=e.effectiveFilterWidth,u=o-1-e.padInfo.top,h=l-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${u}, ${h});
      const float avgMultiplier = float(${1/(t*a)});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${o};
            wR += ${s}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${l};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${r}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}}class h6{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;const t=e.filterDepth,a=e.filterHeight,n=e.filterWidth,r=e.strideDepth,s=e.strideHeight,i=e.strideWidth,o=e.dilationDepth,l=e.dilationHeight,u=e.dilationWidth,h=e.effectiveFilterDepth,d=e.effectiveFilterHeight,p=e.effectiveFilterWidth,c=h-1-e.padInfo.front,f=d-1-e.padInfo.top,m=p-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${f}, ${m});
      const float avgMultiplier = float(${1/(t*a*n)});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${h};
            wD += ${o}) {
          float dyD = float(dyDCorner + wD) / ${r}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${d};
              wR += ${l}) {
            float dyR = float(dyRCorner + wR) / ${s}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${p};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}}let h7={kernelName:f.wwC,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s}=t,{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=n,h=new h6(f.C0T.computePool3DInfo(s.shape,i,o,[1,1,1],l,u));return a.runWebGLProgram(h,[r],s.dtype)}},de={kernelName:f.VCH,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s}=t;(0,uU.assertNotComplex)([r,s],"avgPoolGrad");let{filterSize:i,strides:o,pad:l}=n,u=new h9(f.C0T.computePool2DInfo(s.shape,i,o,1,l));return a.runWebGLProgram(u,[r],s.dtype)}},dt={kernelName:f.jAQ,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{a:r,b:s}=t,{transposeA:i,transposeB:o}=n;return hN({a:r,b:s,transposeA:i,transposeB:o,backend:a})}};class da{constructor(e,t,a,n,r,s){this.outputShape=[],this.variableNames=["x","mean","variance"],f.C0T.assertAndGetBroadcastShape(e,t),f.C0T.assertAndGetBroadcastShape(e,a);let i="0.0";null!=n&&(f.C0T.assertAndGetBroadcastShape(e,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let o="1.0";null!=r&&(f.C0T.assertAndGetBroadcastShape(e,r),this.variableNames.push("scale"),o="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${o};
        float inv = scale * inversesqrt(variance + float(${s}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}}class dn{constructor(e,t,a,n,r,s){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],f.C0T.assertAndGetBroadcastShape(e,t),f.C0T.assertAndGetBroadcastShape(e,a);let i="vec4(0.0)";null!=n&&(f.C0T.assertAndGetBroadcastShape(e,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let o="vec4(1.0)";null!=r&&(f.C0T.assertAndGetBroadcastShape(e,r),this.variableNames.push("scale"),o="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${o};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${s}));

        setOutput((x - mean) * inv + offset);
      }
    `}}let dr={kernelName:f.i5R,backendName:"webgl",kernelFunc:({inputs:e,backend:t,attrs:a})=>{let{x:n,mean:r,variance:s,offset:i,scale:o}=e;f.ZSL.assert(r.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),f.ZSL.assert(null==i||r.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),f.ZSL.assert(null==o||r.shape.length===o.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=a;null==l&&(l=.001);let u=[n,r,s],h=null;null!=i&&(h=i.shape,u.push(i));let d=null;null!=o&&(d=o.shape,u.push(o));let p=(0,f._K2)().getBool("WEBGL_PACK_NORMALIZATION")?new dn(n.shape,r.shape,s.shape,h,d,l):new da(n.shape,r.shape,s.shape,h,d,l);return t.runWebGLProgram(p,u,u[0].dtype)}};class ds{constructor(e){let t;this.variableNames=["source"],this.outputShape=e,this.rank=e.length;const a=(0,uJ.bf)(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];const n=function(e){if(1===e)return"sourceLoc";if(e<=6)return di.slice(0,e).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${e} is not yet supported`)}(this.rank),r=e.map((e,t)=>`sourceLoc.${di[t]} = start[${t}] + coords.${di[t]};`);t=`
        ${a} sourceLoc;
        ${a} coords = getOutputCoords();
        ${r.join("\n")}
      `,this.userCode=`
      void main() {
        ${t}
        setOutput(getSource(${n}));
      }
    `}}let di=["x","y","z","w","u","v"];class dl{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];const t=(0,uJ.bf)(this.rank),a=(0,uq.Jp)("coords",this.rank),n=(0,uq.Jp)("sourceLoc",this.rank),r=1===this.rank?"sourceLoc":`vec2(${n.slice(-2).join()})`,s=`getChannel(getSource(${n.join()}), ${r})`,i=`
      result.x = ${s};
      if (++${a[this.rank-1]} < ${e[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${s};
        --${n[this.rank-1]};
      }
    `,o=1===this.rank?"":`
      --${a[this.rank-1]};
      if (++${a[this.rank-2]} < ${e[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${s};
        if (++${a[this.rank-1]} < ${e[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${s};
        }
      }
    `,l=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((e,t)=>`start[${t}]`).join()});`:e.map((e,t)=>`${n[t]} = ${a[t]} + start[${t}];`).join("\n");this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${l}
        vec4 result = vec4(0.);
        ${i}
        ${o}
        setOutput(result);
      }
    `}}function du(e){let t,a,n,r,s,{inputs:i,backend:o,attrs:l}=e,{x:u}=i,{begin:h,size:d}=l,[p,c]=f.Kro.parseSliceParams(u,h,d);if(f.Kro.assertParamsValid(u,p,c),0===f.ZSL.sizeFromShape(c))return o.makeTensorInfo(c,u.dtype,[]);if(o.shouldExecuteOnCPU([u])||"string"===u.dtype){let e=o.texData.get(u.dataId),t=(0,hu.J3)(e.values,p,c,u.shape,u.dtype);return o.makeTensorInfo(c,u.dtype,t)}let{isPacked:m}=o.texData.get(u.dataId),g=f.Kro.isSliceContinous(u.shape,p,c);if(m||!g){let e=(0,f._K2)().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new dl(c):new ds(c),t=[p];return o.runWebGLProgram(e,[u],u.dtype,t)}return o.uploadToGPU(u.dataId),t=o.texData.get(u.dataId),a=o.makeTensorInfo(c,u.dtype),Object.assign(n=o.texData.get(a.dataId),t),n.refCount=1,n.shape=c,n.dtype=u.dtype,r=f.Kro.computeFlatOffset(p,f.ZSL.computeStrides(u.shape)),t.slice&&(r+=t.slice.flatOffset),n.slice={flatOffset:r,origDataId:t.slice&&t.slice.origDataId||u.dataId},s=o.dataRefCount.get(n.slice.origDataId)||1,o.dataRefCount.set(n.slice.origDataId,s+1),a}let dh={kernelName:f.JiE,backendName:"webgl",kernelFunc:du},dd={kernelName:f.Ik2,backendName:"webgl",kernelFunc:e=>{let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{blockShape:s,crops:i}=n;f.ZSL.assert(r.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let o=s.reduce((e,t)=>e*t),l=f.C0T.getReshaped(r.shape,s,o),u=f.C0T.getPermuted(l.length,s.length),h=f.C0T.getReshapedPermuted(r.shape,s,o),d=f.C0T.getSliceBeginCoords(i,s.length),p=f.C0T.getSliceSize(h,i,s.length),c=[],m=hf({inputs:{x:r},backend:a,attrs:{shape:l}}),g=hS({inputs:{x:m},backend:a,attrs:{perm:u}}),x=hf({inputs:{x:g},backend:a,attrs:{shape:h}}),b=du({inputs:{x:x},backend:a,attrs:{begin:d,size:p}});return c.push(m),c.push(g),c.push(x),c.forEach(e=>a.disposeIntermediateTensorInfo(e)),b}},dp={kernelName:f.N4F,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,weights:s}=t,{size:i}=n,o=a.readSync(r.dataId),l=a.readSync(s.dataId),u=(0,hu.jm)(o,l,s.dtype,s.shape,i);return a.makeTensorInfo([i],s.dtype,u)}},dc=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,df=`
  return float(int(a.r) & int(b.r));
`,dm={kernelName:f.HNs,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n}=e,{a:r,b:s}=a,i=(0,f._K2)().getBool("WEBGL_PACK_BINARY_OPERATIONS"),o=(0,f._K2)().getNumber("WEBGL_VERSION");if(n.shouldExecuteOnCPU([r,s])||1===o){let e=n.texData.get(r.dataId).values,t=n.texData.get(s.dataId).values,[a,i]=(0,hu.PA)(r.shape,s.shape,e,t,r.dtype),o=n.makeTensorInfo(i,r.dtype);return n.texData.get(o.dataId).values=a,o}return t=i?new u0(dc,r.shape,s.shape,!1):new uX(df,r.shape,s.shape),n.runWebGLProgram(t,[r,s],r.dtype)}},dg={kernelName:f.vj7,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{s0:n,s1:r}=t,s=a.readSync(n.dataId),i=a.readSync(r.dataId),o=f.C0T.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return a.makeTensorInfo([o.length],"int32",Int32Array.from(o))}},dx=hs({opSnippet:"return float(a != b);",cpuKernelImpl:hu.ad,dtype:"bool"}),db={kernelName:f.ylV,backendName:"webgl",kernelFunc:dx};function dy(e){let{inputs:t,backend:a}=e,{input:n}=t;return u1({inputs:{x:a.texData.get(n.dataId).complexTensorInfos.real},backend:a})}let dv={kernelName:f.LRy,backendName:"webgl",kernelFunc:dy},dC={kernelName:f.KXH,backendName:"webgl",kernelFunc:function e(t){let{inputs:a,backend:n,attrs:r}=t,{x:s}=a,{dtype:i}=r;if("complex64"===i){if("complex64"===s.dtype)return u1({inputs:{x:s},backend:n});let t=f.Ul9(s.shape),a=e({inputs:{x:s},backend:n,attrs:{dtype:"float32"}}),r=u3({inputs:{real:a,imag:t},backend:n});return t.dispose(),n.disposeIntermediateTensorInfo(a),r}if("complex64"===s.dtype){let t=dy({inputs:{input:s},backend:n}),a=e({inputs:{x:t},backend:n,attrs:{dtype:i}});return n.disposeIntermediateTensorInfo(t),a}if(!f.ZSL.hasEncodingLoss(s.dtype,i)){let e=u1({inputs:{x:s},backend:n});return{dataId:e.dataId,shape:e.shape,dtype:i}}if(n.shouldExecuteOnCPU([s])){let e=n.texData.get(s.dataId).values,[t,a,r]=(0,hu.Kf)(e,s.shape,s.dtype,i);return n.makeTensorInfo(t,a,r)}if("int32"===i){let e,t;return e=new ht.hE(s.shape,"return float(int(x));"),{dataId:(t=n.runWebGLProgram(e,[s],"int32")).dataId,shape:t.shape,dtype:t.dtype}}if("bool"===i){let e=n.makeTensorInfo([],"bool",f.ZSL.getTypedArrayFromDType("bool",1)),t=dx({inputs:{a:s,b:e},backend:n});return n.disposeIntermediateTensorInfo(e),t}throw Error(`Error in Cast: failed to cast ${s.dtype} to ${i}`)}},dw="return ceil(x);",dI=hr({opSnippet:dw,packedOpSnippet:dw,cpuKernelImpl:hu.Md}),dS={kernelName:f.QDP,backendName:"webgl",kernelFunc:dI};class dk{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}}class dN{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}}let dT={kernelName:f.vaV,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{clipValueMin:i,clipValueMax:o}=r;return t=(0,f._K2)().getBool("WEBGL_PACK_CLIP")?new dN(s.shape):new dk(s.shape),n.runWebGLProgram(t,[s],s.dtype,[[i],[o]])}};class d${constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}}function dE(e,t){return{dataId:t.dataId,dtype:t.dtype,shape:e.shape}}let dF={kernelName:f.$zE,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{x:n}=t,r=a.texData.get(n.dataId),s=new d$(n.shape),i=[dE(n,r.complexTensorInfos.real),dE(n,r.complexTensorInfos.imag)];return a.runWebGLProgram(s,i,i[0].dtype)}};class dA{constructor(e){this.outputShape=[],this.outputShape=f.C0T.computeOutShape(e,1),this.variableNames=e.map((e,t)=>`T${t}`);const t=Array(e.length-1);t[0]=e[0][1];for(let a=1;a<t.length;a++)t[a]=t[a-1]+e[a][1];const a=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let e=1;e<t.length;e++){const n=t[e-1];a.push(`else if (yC < ${t[e]}) setOutput(getT${e}(yR, yC-${n}));`)}const n=t.length,r=t[t.length-1];a.push(`else setOutput(getT${n}(yR, yC-${r}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${a.join("\n        ")}
      }
    `}}class dR{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=f.C0T.computeOutShape(e,t);const a=this.outputShape,n=a.length,r=(0,uJ.bf)(n),s=(0,uq.Jp)("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=e.map((e,t)=>`T${t}`);const o=Array(e.length-1);o[0]=e[0][t];for(let a=1;a<o.length;a++)o[a]=o[a-1]+e[a][t];const l=i[t],u=i.slice(-2),h=i.join();let d=`if (${l} < ${o[0]}) {
        return getChannel(
            getT0(${h}), vec2(${u.join()}));
        }`;for(let e=1;e<o.length;e++){const t=o[e-1];d+=`
        if (${l} < ${o[e]}  && ${l} >= ${o[e-1]}) {
          return getChannel(
            getT${e}(${dD(i,l,t)}),
            vec2(${dD(u,l,t)}));
        }`}const p=o.length,c=o[o.length-1];d+=`
        return getChannel(
          getT${p}(${dD(i,l,c)}),
          vec2(${dD(u,l,c)}));`,this.userCode=`
      float getValue(${i.map(e=>"int "+e)}) {
        ${d}
      }

      void main() {
        ${r} coords = getOutputCoords();
        vec4 result = vec4(getValue(${s}), 0., 0., 0.);

        ${s[n-1]} = ${s[n-1]} + 1;
        if (${s[n-1]} < ${a[n-1]}) {
          result.g = getValue(${s});
        }

        ${s[n-2]} = ${s[n-2]} + 1;
        if (${s[n-2]} < ${a[n-2]}) {
          result.a = getValue(${s});
        }

        ${s[n-1]} = ${s[n-1]} - 1;
        if (${s[n-2]} < ${a[n-2]} &&
            ${s[n-1]} < ${a[n-1]}) {
          result.b = getValue(${s});
        }
        setOutput(result);
      }
    `}}function dD(e,t,a){let n=e.indexOf(t);return e.map((e,t)=>t===n?`${e} - ${a}`:e).join()}function dL(e){let{inputs:t,backend:a}=e,{input:n}=t;return u1({inputs:{x:a.texData.get(n.dataId).complexTensorInfos.imag},backend:a})}let dO={kernelName:f.dv8,backendName:"webgl",kernelFunc:dL};function d_(e){let{inputs:t,backend:a,attrs:n}=e,{axis:r}=n,s=f.ZSL.parseAxisParam(r,t[0].shape)[0],i=t.map(e=>e.shape);f.C0T.assertParamsConsistent(i,s);let o=f.C0T.computeOutShape(t.map(e=>e.shape),s);if(0===f.ZSL.sizeFromShape(o))return a.makeTensorInfo(o,t[0].dtype,[]);let l=t.filter(e=>f.ZSL.sizeFromShape(e.shape)>0);return 1===l.length?u1({inputs:{x:l[0]},backend:a}):function e(t,a,n){var r,s,i;let o,l=t[0].dtype;if("complex64"===l){let r=t.map(e=>dy({inputs:{input:e},backend:n})),s=t.map(e=>dL({inputs:{input:e},backend:n})),i=e(r,a,n),o=e(s,a,n),l=u3({inputs:{real:i,imag:o},backend:n});return r.forEach(e=>n.disposeIntermediateTensorInfo(e)),s.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.disposeIntermediateTensorInfo(i),n.disposeIntermediateTensorInfo(o),l}let u=n.shouldExecuteOnCPU(t);if("string"===l&&(u=!0),u){let e=t.map(e=>{let t=f.ZSL.sizeFromShape(e.shape.slice(a));return hf({inputs:{x:e},backend:n,attrs:{shape:[-1,t]}})}),r=e.map(e=>({vals:n.readSync(e.dataId),shape:e.shape})),s=f.C0T.computeOutShape(e.map(e=>e.shape),1),i=1===e[0].shape[0],o=(0,hu.dv)(r,s,l,i),u=f.C0T.computeOutShape(t.map(e=>e.shape),a),h=n.makeTensorInfo(u,l,o);return e.forEach(e=>n.disposeIntermediateTensorInfo(e)),h}let h=t.filter(e=>f.ZSL.sizeFromShape(e.shape)>0),d=(0,f._K2)().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&h[0].shape.length>1;if(1===h.length){let e=d?new ht.hE(t[0].shape,ht.UC):new ha.rf(t[0].shape,ht.UC);return n.runWebGLProgram(e,t,l)}let p=(0,f._K2)().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(h.length>p){let t=[];for(let r=0;r<h.length;r+=p){let s=h.slice(r,r+p);t.push(e(s,a,n))}let r=e(t,a,n);for(let e of t)n.disposeIntermediateTensorInfo(e);return r}if(d){let e=new dR(h.map(e=>e.shape),a);return n.runWebGLProgram(e,h,l)}let{tensors2D:c,outShape:m}=(r=h,s=a,i=n,o=f.C0T.computeOutShape(r.map(e=>e.shape),s),{tensors2D:r.map(e=>hf({inputs:{x:e},attrs:{shape:[-1,f.ZSL.sizeFromShape(e.shape.slice(s))]},backend:i})),outShape:o}),g=new dA(c.map(e=>e.shape)),x=n.runWebGLProgram(g,c,l);c.forEach(e=>n.disposeIntermediateTensorInfo(e));let b=hf({inputs:{x:x},attrs:{shape:m},backend:n});return n.disposeIntermediateTensorInfo(x),b}(l,s,a)}let dP={kernelName:f.$dB,backendName:"webgl",kernelFunc:d_};class dM{constructor(e,t=!1,a=null,n=!1,r=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;const s=e.padInfo.top,i=e.padInfo.left,o=e.strideHeight,l=e.strideWidth,u=e.dilationHeight,h=e.dilationWidth,d=e.filterHeight,p=e.filterWidth,c=4*Math.floor(e.inChannels/4),f=e.inChannels%4,m="channelsLast"===e.dataFormat;let g="",x="";a&&(g=n?`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:r?`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:`
          float activation(float x) {
            ${a}
          }
        `,x="result = activation(result);"),t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),r&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${g}

      const ivec2 strides = ivec2(${o}, ${l});
      const ivec2 pads = ivec2(${s}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${m?3:1}];

        ivec2 xRCCorner =
            ivec2(coords[${m?1:2}], coords[${m?2:3}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${d}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${p}; wC++) {
            int xC = xCCorner + wC * ${h};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${c}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${m}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${1===f}) {

              if (${m}) {
                dotProd +=
                    getX(batch, xR, xC, ${c}) *
                    getW(wR, wC, ${c}, d2);
              } else {
                dotProd +=
                    getX(batch, ${c}, xR, xC) *
                    getW(wR, wC, ${c}, d2);
              }

            } else if (${2===f}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${c}, d2),
                getW(wR, wC, ${c} + 1, d2)
              );

              if (${m}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${c}),
                  getX(batch, xR, xC, ${c} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${c}, xR, xC),
                  getX(batch, ${c} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${3===f}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${c}, d2),
                getW(wR, wC, ${c} + 1, d2),
                getW(wR, wC, ${c} + 2, d2)
              );

              if (${m}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${c}),
                  getX(batch, xR, xC, ${c} + 1),
                  getX(batch, xR, xC, ${c} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${c}, xR, xC),
                  getX(batch, ${c} + 1, xR, xC),
                  getX(batch, ${c} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${t?"result += getBiasAtOutCoords();":""}
        ${x}
        setOutput(result);
      }
    `}}class dz{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;const t=e.padInfo.front,a=e.padInfo.top,n=e.padInfo.left,r=e.strideDepth,s=e.strideHeight,i=e.strideWidth,o=e.dilationDepth,l=e.dilationHeight,u=e.dilationWidth,h=e.filterDepth,d=e.filterHeight,p=e.filterWidth,c=4*Math.floor(e.inChannels/4),f=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${r}, ${s}, ${i});
      const ivec3 pads = ivec3(${t}, ${a}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${h}; wF++) {
          int xF = xFCorner + wF * ${o};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d}; wR++) {
            int xR = xRCorner + wR * ${l};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${p}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${c}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${1===f}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${c}) *
                  getW(wF, wR, wC, ${c}, d2);
              } else if (${2===f}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${c}),
                  getX(batch, xF, xR, xC, ${c} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${c}, d2),
                  getW(wF, wR, wC, ${c} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${3===f}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${c}),
                  getX(batch, xF, xR, xC, ${c} + 1),
                  getX(batch, xF, xR, xC, ${c} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${c}, d2),
                  getW(wF, wR, wC, ${c} + 1, d2),
                  getW(wF, wR, wC, ${c} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}}class dW{constructor(e,t=!1,a=null,n=!1,r=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=(0,uK.ik)(this.outputShape.length);const s=e.padInfo.left,i=e.strideWidth,o=e.dilationWidth,l=e.filterHeight,u=e.filterWidth;let h=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let e=0;e<u;e++)h+=`
           vec4 xTexelC${2*e};
           int xTexelC${2*e}Ready;
           vec4 xTexelC${2*e+1};
           int xTexelC${2*e+1}Ready;
           vec4 xC${e};`;h+=`
     for (int r = 0; r < ${l}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let e=0;e<u;e++)h+=`
           xTexelC${2*e} = vec4(0.0);
           xTexelC${2*e}Ready = 0;
           xTexelC${2*e+1} = vec4(0.0);
           xTexelC${2*e+1}Ready = 0;
           xC${e} = vec4(0.0);`;h+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let t=0;t<(u+1)/2;t++){const a=2*t;if(h+=`
           xC = xCCorner + ${a*o};
           `,1===i){if(a<u&&(s%2==1?(h+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${a}Ready == 0) {
                   xTexelC${a} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${a}.zw = vec2(0.0);
                   }
                   xTexelC${a}Ready = 1;
                 }
               `,1===o&&a>0?h+=`
                 xC${a} = vec4(xTexelC${a-2}.zw, xTexelC${a}.xy);
                 `:h+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${a} = vec4(previous.zw, xTexelC${a}.xy);
                   } else {
                     xC${a} = vec4(0.0, 0.0, xTexelC${a}.xy);
                   }
                   `):h+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${a}Ready == 0) {
                   xTexelC${a} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${a}.zw = vec2(0.0);
                   }
                   xTexelC${a}Ready = 1;
                 }

                 xC${a} = xTexelC${a};
                 `,a+1<u)){const e=s%2==0?f.ZSL.nearestLargerEven(o):o;o%2==0&&s%2==1||o%2!=0&&s%2!=1?(h+=`
                   xCOffset = xC + imod(pads[1], 2) + ${e};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${a+1}Ready == 0) {
                     xTexelC${a+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${a+1}.zw = vec2(0.0);
                     }
                     xTexelC${a+1}Ready = 1;
                   }
                   `,o>1?h+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${a+1} = vec4(previous.zw, xTexelC${a+1}.xy);
                     } else {
                      xC${a+1} = vec4(0.0, 0.0, xTexelC${a+1}.xy);
                     }
                     `:h+=`
                     xC${a+1} = vec4(xTexelC${a}.zw, xTexelC${a+1}.xy);
                     `):1===e?h+=`
                     xC${a+1} = xTexelC${a};
                     `:h+=`
                     xCOffset = xC + ${e};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${a+1}Ready == 0) {
                       xTexelC${a+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${a+1}.zw = vec2(0.0);
                       }
                       xTexelC${a+1}Ready = 1;
                     }

                     xC${a+1} = xTexelC${a+1};
                     `}}else a<u&&(s%2==1?(h+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${a}Ready == 0) {
                   xTexelC${a} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${a}.zw = vec2(0.0);
                   }
                   xTexelC${a}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${a+1}Ready == 0) {
                   xTexelC${a+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${a+1}.zw = vec2(0.0);
                   }
                   xTexelC${a+1}Ready = 1;
                 }

                 xC${a} = vec4(xTexelC${a}.zw, xTexelC${a+1}.zw);
               `,a+1<u&&(h+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${a+1} = vec4(xTexelC${a+1}.xy, final.xy);
                 `)):(h+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${a}Ready == 0) {
                   xTexelC${a} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${a}.zw = vec2(0.0);
                   }
                   xTexelC${a}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${a+1}Ready == 0) {
                   xTexelC${a+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${a+1}.zw = vec2(0.);
                   }
                   xTexelC${a+1}Ready = 1;
                 }

                 xC${a} = vec4(
                   xTexelC${a}.xy, xTexelC${a+1}.xy);
               `,a+1<u&&(h+=`
                   xC${a+1} = vec4(xTexelC${a}.zw, xTexelC${a+1}.zw);
                 `)));a<u&&(h+=`
             wTexel = getW(r, ${a}, d1, d2);
             dotProd += xC${a}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${a}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,a+1<u&&(h+=`
               wTexel = getW(r, ${a+1}, d1, d2);
               dotProd += xC${a+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${a+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}h+=`
     }
   
     }
   
     }
   `;let d="",p="";a&&(d=n?`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${a}
         }`:r?`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${a}
         }`:`vec4 activation(vec4 x) {
           ${a}
         }`,p="result = activation(result);"),t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),r&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${d}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${h}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${t?"result += getBiasAtOutCoords();":""}
         ${p}
         setOutput(result);
       }
     `}}var dB=a(1394);class dV{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=(0,uK.ik)(this.outputShape.length);const{dataFormat:a}=t,n=(0,dB.B)(),r="channelsLast"===a,s=r?1:2,i=r?2:3,o=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`;let l="";for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)l+=`
          blockIndex = rc.z + ${t};
          pos = rc.y + ${e};

          ${o}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${s}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${r}) {
                  innerDims = vec2(d1, ch);
                  result[${2*e+t}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${2*e+t}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${l}

        ${n.output} = result;
      }
    `}}function dU(e,t){let a=e.length;return a>=3?t?[...e.slice(0,-3),e[a-3]*e[a-2],e[a-1]]:[...e.slice(0,-3),e[a-3],e[a-2]*e[a-1]]:!t&&1===a&&e[0]>1?[e[0],1]:null}function dG({x:e,filter:t,convInfo:a,backend:n,bias:r=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:o=null}){let l,u=e.shape,h=n.texData.get(e.dataId),d=a.inChannels,p=u[0]*u[1]*u[2],c=a.outChannels,m="channelsLast"===a.dataFormat,g=[];if(null!=s){let e=dU(s.shape,m);null!=e&&(s=hf({inputs:{x:s},backend:n,attrs:{shape:e}}),g.push(s))}if(null!=r){let e=dU(r.shape,m);null!=e&&(r=hf({inputs:{x:r},backend:n,attrs:{shape:e}}),g.push(r))}if(!((1===p||1===c)&&d>1e3)&&h.isPacked&&m&&null!=h.texture&&u[2]%2!=0&&f.ZSL.arraysEqual(h.shape.slice(-3),u.slice(-3))){let d=u[0]*u[1]*(u[2]+1),p={dataId:e.dataId,shape:[1,d,a.inChannels],dtype:e.dtype},c=h.shape;h.shape=h.shape.slice(),h.shape[h.shape.length-2]++,f.ZSL.assert(uU.isReshapeFree(h.shape,p.shape),()=>`packed reshape ${h.shape} to ${p.shape} isn't free`);let m=hf({inputs:{x:t},backend:n,attrs:{shape:[1,a.inChannels,a.outChannels]}});g.push(m);let x=hN({a:p,b:m,backend:n,transposeA:!1,transposeB:!1,bias:r,activation:o,preluActivationWeights:s,leakyreluAlpha:i}),b=n.texData.get(x.dataId);f.ZSL.assert(b.isPacked,()=>"batchMatMul result is expected to be packed"),h.shape=c,b.shape=a.outShape,(l=u1({inputs:{x:x},backend:n})).shape=a.outShape,g.push(x)}else{let u=a.outHeight*a.outWidth,h=hf({inputs:{x:e},backend:n,attrs:{shape:m?[a.batchSize,u,a.inChannels]:[a.batchSize,a.inChannels,u]}}),d=hf({inputs:{x:t},backend:n,attrs:{shape:[1,a.inChannels,a.outChannels]}}),p=hN({a:m?h:d,b:m?d:h,transposeA:!m,transposeB:!1,backend:n,bias:r,activation:o,preluActivationWeights:s,leakyreluAlpha:i});l=hf({inputs:{x:p},backend:n,attrs:{shape:a.outShape}}),g.push(h),g.push(d),g.push(p)}for(let e of g)n.disposeIntermediateTensorInfo(e);return l}function dZ({x:e,filter:t,convInfo:a,backend:n,bias:r=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:o=null}){let{filterWidth:l,filterHeight:u,inChannels:h,outWidth:d,outHeight:p,dataFormat:c}=a,m="channelsLast"===c,g=l*u*h,x=p*d,b=[a.batchSize,g,x],y=[];if(null!=s){let e=dU(s.shape,m);null!=e&&(s=hf({inputs:{x:s},backend:n,attrs:{shape:e}}),y.push(s))}if(null!=r){let e=dU(r.shape,m);null!=e&&(r=hf({inputs:{x:r},backend:n,attrs:{shape:e}}),y.push(r))}let v=hf({inputs:{x:t},backend:n,attrs:{shape:[1,g,f.ZSL.sizeFromShape(t.shape)/g]}});y.push(v);let C=new dV(b,a),w=[e.shape,[a.padInfo.top,a.padInfo.left],[a.strideHeight,a.strideWidth],[a.dilationHeight,a.dilationWidth],[a.inChannels],[a.filterWidth*a.inChannels],[a.outWidth]],I=n.runWebGLProgram(C,[e],"float32",w),S=hf({inputs:{x:I},backend:n,attrs:{shape:b}});y.push(I),y.push(S);let k=null!=r,N=null!=s,T="leakyrelu"===o,$=o?hi(o,!0):null,E=new ho(m?S.shape:v.shape,m?v.shape:S.shape,m?[a.batchSize,x,a.outChannels]:[a.batchSize,a.outChannels,x],!0,!1,k,$,N,T),F=m?[S,v]:[v,S];if(r&&F.push(r),N&&F.push(s),T){let e=n.makeTensorInfo([],"float32",f.ZSL.createScalarValue(i,"float32"));F.push(e),y.push(e)}let A=n.runWebGLProgram(E,F,"float32"),R=hf({inputs:{x:A},backend:n,attrs:{shape:a.outShape}});for(let e of(y.push(A),y))n.disposeIntermediateTensorInfo(e);return R}let dQ={kernelName:f.p2J,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s,filter:i}=a,{strides:o,pad:l,dataFormat:u,dilations:h,dimRoundingMode:d}=r,p=f.C0T.convertConv2DDataFormat(u),c=f.C0T.computeConv2DInfo(s.shape,i.shape,o,h,l,d,!1,p);if(1===c.filterHeight&&1===c.filterWidth&&1===c.dilationHeight&&1===c.dilationWidth&&1===c.strideHeight&&1===c.strideWidth&&("SAME"===c.padInfo.type||"VALID"===c.padInfo.type))t=dG({x:s,filter:i,convInfo:c,backend:n});else if(c.strideWidth<=2&&"channelsLast"===p&&(0,f._K2)().getBool("WEBGL_EXP_CONV")){let e=new dW(c),a=[[c.padInfo.top,c.padInfo.left],[c.strideHeight,c.strideWidth],[c.dilationHeight,c.dilationWidth],[c.inHeight,c.inWidth]];t=n.runWebGLProgram(e,[s,i],"float32",a)}else if((0,f._K2)().getBool("WEBGL_CONV_IM2COL"))t=dZ({x:s,filter:i,convInfo:c,backend:n});else{let e=new dM(c);t=n.runWebGLProgram(e,[s,i],"float32")}let m=hf({inputs:{x:t},backend:n,attrs:{shape:c.outShape}});return n.disposeIntermediateTensorInfo(t),m}};class dH{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;const t=e.strideHeight,a=e.strideWidth,n=e.padInfo.top,r=e.padInfo.left,s="channelsLast"===e.dataFormat;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${n};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${a} - ${r};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${s?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}}class dK{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;const t=e.filterHeight,a=e.filterWidth,n=e.strideHeight,r=e.strideWidth,s="channelsLast"===e.dataFormat,i=t-1-e.padInfo.top,o=a-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${o});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${s?3:1}];

        ivec2 dyCorner = ivec2(coords[${s?1:2}], coords[${s?2:3}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${r}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${a} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${s}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}}class dj{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;const t=e.strideDepth,a=e.strideHeight,n=e.strideWidth,r=e.padInfo.front,s=e.padInfo.top,i=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${r};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${a} - ${s};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}}class dX{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;const t=e.filterDepth,a=e.filterHeight,n=e.filterWidth,r=e.strideDepth,s=e.strideHeight,i=e.strideWidth,o=t-1-e.padInfo.front,l=a-1-e.padInfo.top,u=n-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${o}, ${l}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${r}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${a}; wR++) {
            float dyR = float(dyRCorner + wR) / ${s}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${a} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}}let dq={kernelName:f.rFm,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,dy:s}=t,{strides:i,pad:o,dataFormat:l,dimRoundingMode:u,filterShape:h}=n,d=f.C0T.convertConv2DDataFormat(l),p=new dH(f.C0T.computeConv2DInfo(r.shape,h,i,1,o,u,!1,d));return a.runWebGLProgram(p,[r,s],"float32")}};class dJ{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=(0,uK.ik)(this.outputShape.length);const t=e.filterHeight,a=e.filterWidth,n=t-1-e.padInfo.top,r=a-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${r});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${a}; wC++) {
            int wCPerm = ${a} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}}let dY={kernelName:f.jfg,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,filter:s}=t,{inputShape:i,strides:o,pad:l,dataFormat:u,dimRoundingMode:h}=n,d=f.C0T.convertConv2DDataFormat(u),p=f.C0T.computeConv2DInfo(i,s.shape,o,1,l,h,!1,d);if((0,f._K2)().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&"channelsLast"===d){let e=[[p.strideHeight,p.strideWidth]],t=new dJ(p);return a.runWebGLProgram(t,[r,s],"float32",e)}{let e=new dK(p);return a.runWebGLProgram(e,[r,s],"float32")}}},d0={kernelName:f.A1h,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,filter:s}=t,{strides:i,pad:o,dilations:l}=n,u=new dz(f.C0T.computeConv3DInfo(r.shape,s.shape,i,l,o));return a.runWebGLProgram(u,[r,s],"float32")}},d1={kernelName:f.iGz,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,dy:s}=t,{strides:i,pad:o,filterShape:l}=n,u=new dj(f.C0T.computeConv3DInfo(r.shape,l,i,1,o));return a.runWebGLProgram(u,[r,s],"float32")}},d2={kernelName:f.gC7,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,filter:s}=t,{pad:i,strides:o,inputShape:l}=n,u=new dX(f.C0T.computeConv3DInfo(l,s.shape,o,1,i));return a.runWebGLProgram(u,[r,s],"float32")}},d3=hr({opSnippet:hn+`
  return cos(x);
`,packedOpSnippet:`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${uY}
  return result;
`}),d4={kernelName:f.Mn0,backendName:"webgl",kernelFunc:d3},d5=hr({opSnippet:`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`}),d8={kernelName:f.MnK,backendName:"webgl",kernelFunc:d5};class d9{constructor(e,t,a,n,r){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];const[s,i,o,l]=e,[u]=t,[h,d]=a;this.outputShape=[u,h,d,l];const[p,c]=[`${i-1}.0`,`${o-1}.0`],[f,m,g]=h>1?[`${(i-1)/(h-1)}`,"(y2-y1) * height_ratio",`y1*${p} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${p}`],[x,b,y]=d>1?[`${(o-1)/(d-1)}`,"(x2-x1) * width_ratio",`x1*${c} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${c}`];this.userCode=`
      const float height_ratio = float(${f});
      const float width_ratio = float(${x});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${s}) {
          return;
        }

        float height_scale = ${m};
        float width_scale = ${b};

        float in_y = ${g};
        if( in_y < 0.0 || in_y > ${p} ) {
          setOutput(float(${r}));
          return;
        }
        float in_x = ${y};
        if( in_x < 0.0 || in_x > ${c} ) {
          setOutput(float(${r}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${+("bilinear"===n)} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}}let d6={kernelName:f.MRQ,backendName:"webgl",kernelFunc:e=>{let{inputs:t,backend:a,attrs:n}=e,{image:r,boxes:s,boxInd:i}=t,{cropSize:o,method:l,extrapolationValue:u}=n,h=new d9(r.shape,s.shape,o,l,u);return a.runWebGLProgram(h,[r,s,i],"float32")}};(s=o||(o={})).Prod="*",s.Sum="+";class d7{constructor(e,t,a,n){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];const r=this.outputShape.length,s=this.op===o.Prod?"1.0":"0.0",i=a?s:`getX(${pe(r,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1];let u="",h="";a?(u=n?`end != ${l-1}`:"end != 0",h=n?"end + 1":"end - 1"):(u=n?`end + pow2 < ${l}`:"end >= pow2",h=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${(0,uJ.bf)(r)} coords = getOutputCoords();
        int end = ${pt(r,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${u}) {
          int idx = ${h};
          ${pt(r,"coords",this.op)} = idx;
          val ${this.op}= getX(${pe(r,"coords",this.op)});
        }
        setOutput(val);
      }
    `}}function pe(e,t,a){if(1===e)return`${t}`;if(2===e)return`${t}.x, ${t}.y`;if(3===e)return`${t}.x, ${t}.y, ${t}.z`;if(4===e)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw Error(`Cumulative ${a} for rank ${e} is not yet supported`)}function pt(e,t,a){if(1===e)return`${t}`;if(2===e)return`${t}.y`;if(3===e)return`${t}.z`;if(4===e)return`${t}.w`;throw Error(`Cumulative ${a} for rank ${e} is not yet supported`)}function pa(e,t,a,n,r,s){let i=t.shape.length,o=f.C0T.getAxesPermutation([n],i),l=t;null!=o&&(l=hS({inputs:{x:t},backend:a,attrs:{perm:o}}));let u=f.C0T.getInnerMostAxes(1,i)[0];if(u!==i-1)throw Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${n}`);let h=l.shape[u],d=u1({inputs:{x:l},backend:a});for(let t=0;t<=Math.ceil(Math.log2(h))-1;t++){let n=new d7(e,l.shape,!1,s),r=[[t]],i=d;d=a.runWebGLProgram(n,[d],d.dtype,r),a.disposeIntermediateTensorInfo(i)}if(r){let t=new d7(e,l.shape,r,s),n=d;d=a.runWebGLProgram(t,[d],d.dtype),a.disposeIntermediateTensorInfo(n)}if(null!=o){let e=hS({inputs:{x:d},backend:a,attrs:{perm:f.C0T.getUndoAxesPermutation(o)}});return a.disposeIntermediateTensorInfo(d),a.disposeIntermediateTensorInfo(l),e}return d}let pn={kernelName:f.jj_,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,exclusive:i,reverse:l}=n;return pa(o.Prod,r,a,s,i,l)}},pr={kernelName:f.nY8,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{axis:s,exclusive:i,reverse:l}=n;return pa(o.Sum,r,a,s,i,l)}},ps={kernelName:f.wNW,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,weights:s}=t,{size:i,binaryOutput:o}=n;if(1===r.shape.length){let e=a.readSync(r.dataId),t=a.readSync(s.dataId),n=(0,hu.jm)(e,t,s.dtype,s.shape,i);return a.makeTensorInfo([i],s.dtype,n)}if(2===r.shape.length){let e=a.bufferSync(r),t=a.bufferSync(s),n=(0,hu.h0)(e,t,i,o);return a.makeTensorInfo(n.shape,s.dtype,n.values)}throw Error(`Error in denseBincount: input must be at most rank 2, but got rank${r.shape.length}.`)}};class pi{constructor(e,t,a){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=a,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return"NHWC"===this.dataFormat?"coords[1]":"coords[2]"}getWidthCoordString(){return"NHWC"===this.dataFormat?"coords[2]":"coords[3]"}getDepthCoordString(){return"NHWC"===this.dataFormat?"coords[3]":"coords[1]"}getOutputDepthSize(){return"NHWC"===this.dataFormat?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return"NHWC"===this.dataFormat?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}}let po={kernelName:f.TMz,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{blockSize:s,dataFormat:i}=n,o=r.shape[0],l="NHWC"===i?r.shape[1]:r.shape[2],u="NHWC"===i?r.shape[2]:r.shape[3],h="NHWC"===i?r.shape[3]:r.shape[1],d=l*s,p=u*s,c=h/(s*s),f=new pi("NHWC"===i?[o,d,p,c]:[o,c,d,p],s,i);return a.runWebGLProgram(f,[r],r.dtype)}};class pl{constructor(e,t=!1,a=null,n=!1,r=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=(0,uK.ik)(this.outputShape.length);const s=e.filterHeight,i=e.filterWidth,o=e.outChannels/e.inChannels;let l="",u="";a&&(l=n?`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:r?`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:`
          float activation(float x) {
            ${a}
          }
        `,u="result = activation(result);"),t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),r&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${l}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${o};
        int q = d2 - d1 * ${o};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${s}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${t?"result += getBiasAtOutCoords();":""}
        ${u}
        setOutput(result);
      }
    `}}class pu{constructor(e,t=!1,a=null,n=!1,r=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=(0,uK.ik)(this.outputShape.length);const s=e.outChannels/e.inChannels,i=e.padInfo.left,o=e.strideWidth,l=e.dilationWidth,u=e.filterHeight,h=e.filterWidth;let d=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let e=0;e<h;e++)d+=`
          vec4 xTexelC${2*e};
          int xTexelC${2*e}Ready;
          vec4 xTexelC${2*e+1};
          int xTexelC${2*e+1}Ready;
          vec4 xC${e};`;d+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let e=0;e<h;e++)d+=`
          xTexelC${2*e} = vec4(0.0);
          xTexelC${2*e}Ready = 0;
          xTexelC${2*e+1} = vec4(0.0);
          xTexelC${2*e+1}Ready = 0;
          xC${e} = vec4(0.0);`;d+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let e=0;e<(h+1)/2;e++){const t=2*e;if(d+=`
          xC = xCCorner + ${t*l};
          `,1===o){if(t<h&&(i%2==1?(d+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }
              `,1===l&&t>0?d+=`
                xC${t} = vec4(xTexelC${t-2}.zw, xTexelC${t}.xy);
                `:d+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${t} = vec4(previous.zw, xTexelC${t}.xy);
                  } else {
                    xC${t} = vec4(0.0, 0.0, xTexelC${t}.xy);
                  }
                  `):d+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }

                xC${t} = xTexelC${t};
                `,t+1<h)){const e=i%2==0?f.ZSL.nearestLargerEven(l):l;l%2==0&&i%2==1||l%2!=0&&i%2!=1?(d+=`
                  xCOffset = xC + imod(pads[1], 2) + ${e};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t+1}Ready == 0) {
                    xTexelC${t+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${t+1}.zw = vec2(0.0);
                    }
                    xTexelC${t+1}Ready = 1;
                  }
                  `,l>1?d+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${t+1} = vec4(previous.zw, xTexelC${t+1}.xy);
                    } else {
                     xC${t+1} = vec4(0.0, 0.0, xTexelC${t+1}.xy);
                    }
                    `:d+=`
                    xC${t+1} = vec4(xTexelC${t}.zw, xTexelC${t+1}.xy);
                    `):1===e?d+=`
                    xC${t+1} = xTexelC${t};
                    `:d+=`
                    xCOffset = xC + ${e};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t+1}Ready == 0) {
                      xTexelC${t+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${t+1}.zw = vec2(0.0);
                      }
                      xTexelC${t+1}Ready = 1;
                    }

                    xC${t+1} = xTexelC${t+1};
                    `}}else t<h&&(i%2==1?(d+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${t+1}Ready == 0) {
                  xTexelC${t+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${t+1}.zw = vec2(0.0);
                  }
                  xTexelC${t+1}Ready = 1;
                }

                xC${t} = vec4(xTexelC${t}.zw, xTexelC${t+1}.zw);
              `,t+1<h&&(d+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${t+1} = vec4(xTexelC${t+1}.xy, final.xy);
                `)):(d+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t+1}Ready == 0) {
                  xTexelC${t+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${t+1}.zw = vec2(0.);
                  }
                  xTexelC${t+1}Ready = 1;
                }

                xC${t} = vec4(
                  xTexelC${t}.xy, xTexelC${t+1}.xy);
              `,t+1<h&&(d+=`
                  xC${t+1} = vec4(xTexelC${t}.zw, xTexelC${t+1}.zw);
                `)));t<h&&(d+=`
            wTexel = getW(r, ${t}, d1, q);
            dotProd += xC${t} * vec4(wTexel.xz, wTexel.xz);
          `,t+1<h&&(d+=`
              wTexel = getW(r, ${t+1}, d1, q);
              dotProd += xC${t+1} * vec4(wTexel.xz, wTexel.xz);
            `))}d+=`
    }
  
      }
    `;let p="",c="";a&&(p=n?`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:r?`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:`vec4 activation(vec4 x) {
          ${a}
        }`,c="result = activation(result);"),t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),r&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${p}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${s};
        int q = d2 - d1 * ${s};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${d}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${t?"result += getBiasAtOutCoords();":""}
        ${c}
        setOutput(result);
      }
    `}}let ph={kernelName:f.tGH,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s,filter:i}=a,{strides:o,pad:l,dilations:u,dimRoundingMode:h}=r,d=u;null==d&&(d=[1,1]),f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(o,d),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${o} and dilations '${d}'`);let p=f.C0T.computeConv2DInfo(s.shape,i.shape,o,d,l,h,!0);t=(0,f._K2)().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels==1?new pu(p):new pl(p);let c=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return n.runWebGLProgram(t,[s,i],"float32",c)}};class pd{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;const t=e.strideHeight,a=e.strideWidth,n=e.padInfo.top,r=e.padInfo.left,s=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${s} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${n};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${a} - ${r};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}}class pp{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;const t=e.filterHeight,a=e.filterWidth,n=e.strideHeight,r=e.strideWidth,s=t-1-e.padInfo.top,i=a-1-e.padInfo.left,o=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${s}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${r}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${a} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${o}; dm++) {
              int d2 = d1 * ${o} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}}let pc={kernelName:f.X$8,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,dy:s}=t,{strides:i,dilations:o,pad:l,dimRoundingMode:u,filterShape:h}=n,d=new pd(f.C0T.computeConv2DInfo(r.shape,h,i,o,l,u,!0));return a.runWebGLProgram(d,[r,s],"float32")}},pf={kernelName:f.nVu,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,filter:s}=t,{strides:i,dilations:o,pad:l,dimRoundingMode:u,inputShape:h}=n,d=new pp(f.C0T.computeConv2DInfo(h,s.shape,i,o,l,u,!0));return a.runWebGLProgram(d,[r,s],"float32")}};class pm{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}}let pg={kernelName:f.ORI,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{x:n}=t,r=[...n.shape,...n.shape],s=f.ZSL.sizeFromShape(n.shape),i=hf({inputs:{x:n},backend:a,attrs:{shape:[s]}}),o=new pm(s),l=a.runWebGLProgram(o,[i],i.dtype),u=hf({inputs:{x:l},backend:a,attrs:{shape:r}});return a.disposeIntermediateTensorInfo(i),a.disposeIntermediateTensorInfo(l),u}};class px{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;const{inHeight:t,inWidth:a,padInfo:n,strideHeight:r,strideWidth:s,filterHeight:i,filterWidth:o,dilationHeight:l,dilationWidth:u}=e,{top:h,left:d}=n;this.userCode=`
      const ivec2 strides = ivec2(${r}, ${s});
      const ivec2 pads = ivec2(${h}, ${d});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${l};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${o}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${a}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}}let pb={kernelName:f.jxD,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s,filter:i}=a,{strides:o,pad:l,dilations:u}=r,h=f.C0T.computeDilation2DInfo(s.shape,i.shape,o,l,"NHWC",u),d=new px(h),p=hf({inputs:{x:t=n.runWebGLProgram(d,[s,i],"float32")},backend:n,attrs:{shape:h.outShape}});return n.disposeIntermediateTensorInfo(t),p}},py={kernelName:f.Qgm,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{equation:r}=n,{allDims:s,summedDims:i,idDims:o}=f.C0T.decodeEinsumEquation(r,t.length);f.C0T.checkEinsumDimSizes(s.length,o,t);let{path:l,steps:u}=f.C0T.getEinsumComputePath(i,o),h=u.length,d=null,p=s.length,c=[];for(let e=0;e<h;++e){for(let n of u[e]){let e,{permutationIndices:r,expandDims:s}=f.C0T.getEinsumPermutation(p,o[n]);f.C0T.isIdentityPermutation(r)?e=t[n]:(e=hS({inputs:{x:t[n]},backend:a,attrs:{perm:r}}),c.push(e));let i=e.shape.slice();for(let e=0;e<s.length;++e)i.splice(s[e],0,1);f.ZSL.arraysEqual(e.shape,i)||(e=hf({inputs:{x:e},backend:a,attrs:{shape:i}}),c.push(e)),null===d?d=e:(d=hd({inputs:{a:e,b:d},backend:a}),c.push(d))}e<h-1&&(l[e]>=0&&(d=hw({inputs:{x:d},backend:a,attrs:{axis:l[e]-(s.length-p),keepDims:!1}}),c.push(d)),p--)}for(let e of c)e!==d&&a.disposeIntermediateTensorInfo(e);return d}},pv=hr({opSnippet:"return (x >= 0.0) ? x : (exp(x) - 1.0);",packedOpSnippet:`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`}),pC={kernelName:f.Pah,backendName:"webgl",kernelFunc:pv},pw=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,pI={kernelName:f.rsH,backendName:"webgl",kernelFunc:e=>{let{inputs:t,backend:a}=e,{dy:n,y:r}=t,s=(0,f._K2)().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new u0(pw,n.shape,r.shape):new uX("return (b >= 0.0) ? a : a * (b + 1.0);",n.shape,r.shape);return a.runWebGLProgram(s,[n,r],n.dtype)}},pS=hs({opSnippet:"return float(a == b);",packedOpSnippet:`
  return vec4(equal(a, b));
`,dtype:"bool",cpuKernelImpl:hu.PP}),pk={kernelName:f.BRl,backendName:"webgl",kernelFunc:pS},pN=hr({opSnippet:`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${f.C0T.ERF_P};
  float a1 = ${f.C0T.ERF_A1};
  float a2 = ${f.C0T.ERF_A2};
  float a3 = ${f.C0T.ERF_A3};
  float a4 = ${f.C0T.ERF_A4};
  float a5 = ${f.C0T.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`}),pT={kernelName:f._s9,backendName:"webgl",kernelFunc:pN},p$=hr({opSnippet:hn+`
  return exp(x);
`,packedOpSnippet:`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,cpuKernelImpl:hu.E$,dtype:"float32"}),pE={kernelName:f.ox3,backendName:"webgl",kernelFunc:p$};function pF(e){let{inputs:t,attrs:a,backend:n}=e,{dim:r}=a,{input:s}=t,i=s.shape.length,o=s.shape.slice(),l=r;return r<0&&(f.ZSL.assert(-(i+1)<=r,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+r+1),o.splice(l,0,1),hf({inputs:{x:s},backend:n,attrs:{shape:o}})}let pA={kernelName:f.ybN,backendName:"webgl",kernelFunc:pF},pR="return exp(x) - 1.0;",pD=hr({opSnippet:pR,packedOpSnippet:pR,cpuKernelImpl:hu.SF}),pL={kernelName:f.ybj,backendName:"webgl",kernelFunc:pD};class pO{constructor(e,t,a){let n;this.variableNames=["real","imag"];const r=t[1];this.outputShape=t;const s=a?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=a?`${r}.0`:"1.0";if("real"===e)n="return real * expR - imag * expI;";else if("imag"===e)n="return real * expI + imag * expR;";else throw Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${n}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${r});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${r}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}}function p_(e,t,a){let n=a.texData.get(e.dataId),r=f.ZSL.sizeFromShape(e.shape),s=e.shape[e.shape.length-1],i=hf({inputs:{x:e},backend:a,attrs:{shape:[r/s,s]}}),o=i.shape,l=new pO("real",o,t),u=new pO("imag",o,t),h=[{dataId:n.complexTensorInfos.real.dataId,dtype:n.complexTensorInfos.real.dtype,shape:o},{dataId:n.complexTensorInfos.imag.dataId,dtype:n.complexTensorInfos.imag.dtype,shape:o}],d=a.runWebGLProgram(l,h,"float32"),p=a.runWebGLProgram(u,h,"float32"),c=u3({inputs:{real:d,imag:p},backend:a});a.disposeIntermediateTensorInfo(d),a.disposeIntermediateTensorInfo(p);let m=hf({inputs:{x:c},backend:a,attrs:{shape:e.shape}});return a.disposeIntermediateTensorInfo(i),a.disposeIntermediateTensorInfo(c),m}let pP={kernelName:f.rGP,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{input:n}=t;return p_(n,!1,a)}};class pM{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}}function pz(e){let{backend:t,attrs:a}=e,{shape:n,value:r}=a,{dtype:s}=a;if("string"===(s=s||f.ZSL.inferDtype(r))){let e=f.ZSL.getArrayFromDType(s,f.ZSL.sizeFromShape(n));return e.fill(r),t.makeTensorInfo(n,s,e)}{let e=new pM(n,r),a=[[r]];return t.runWebGLProgram(e,[],s,a)}}let pW={kernelName:f.SQl,backendName:"webgl",kernelFunc:pz};class pB{constructor(e){this.variableNames=["Image"],this.outputShape=[];const t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}}let pV={kernelName:f.BxF,backendName:"webgl",kernelFunc:({inputs:e,backend:t})=>{let{image:a}=e,n=new pB(a.shape);return t.runWebGLProgram(n,[a],a.dtype)}},pU="return floor(x);",pG=hr({opSnippet:pU,packedOpSnippet:pU,cpuKernelImpl:hu.CJ}),pZ={kernelName:f.ZgB,backendName:"webgl",kernelFunc:pG},pQ=hs({opSnippet:`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,packedOpSnippet:`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,dtype:"int32"}),pH={kernelName:f.ElG,backendName:"webgl",kernelFunc:pQ};var pK=a(94867);class pj{constructor(e){this.variableNames=["A"];const t=(0,dB.B)(),[a,n]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${a}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}}class pX{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;const t=(0,dB.B)(),[a,n]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${a}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}}let pq={kernelName:f.awo,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:r}=e,{pixels:s}=t,{numChannels:i}=r,o="u">typeof HTMLVideoElement&&s instanceof HTMLVideoElement,l="u">typeof HTMLImageElement&&s instanceof HTMLImageElement,[u,h]=o?[s.videoWidth,s.videoHeight]:[s.width,s.height],d=[h,u],p=[h,u,i];if(l||o){let e=(0,f._K2)().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(null==n||e!==pJ)&&(pJ=e,n=document.createElement("canvas").getContext("2d",{willReadFrequently:pJ})),n.canvas.width=u,n.canvas.height=h,n.drawImage(s,0,0,u,h),s=n.canvas}let c=a.makeTensorInfo(d,"int32");a.texData.get(c.dataId).usage=pK.tT.PIXELS,a.gpgpu.uploadPixelDataToTexture(a.getTexture(c.dataId),s);let m=(0,f._K2)().getBool("WEBGL_PACK")?new pX(p):new pj(p),g=a.runWebGLProgram(m,[c],"int32");return a.disposeData(c.dataId),g}},pJ=(0,f._K2)().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU"),pY={kernelName:f.aAr,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s,filter:i,bias:o,preluActivationWeights:l}=a,{strides:u,pad:h,dataFormat:d,dilations:p,dimRoundingMode:c,activation:m,leakyreluAlpha:g}=r,x=f.C0T.convertConv2DDataFormat(d),b=f.C0T.computeConv2DInfo(s.shape,i.shape,u,p,h,c,!1,x),y=[],v=null!=o,C=null!=l,w="leakyrelu"===m,I=()=>{let e=[s,i],t=(e,t)=>{if("NCHW"===t&&1===e.shape.length&&1!==e.shape[0]){let t=hf({inputs:{x:e},backend:n,attrs:{shape:[e.shape[0],1,1]}});return y.push(t),t}return e};if(v&&e.push(t(o,d)),C&&e.push(t(l,d)),w){let t=n.makeTensorInfo([],"float32",f.ZSL.createScalarValue(g,"float32"));e.push(t),y.push(t)}return e};if(1===b.filterHeight&&1===b.filterWidth&&1===b.dilationHeight&&1===b.dilationWidth&&1===b.strideHeight&&1===b.strideWidth&&("SAME"===b.padInfo.type||"VALID"===b.padInfo.type))t=dG({x:s,filter:i,convInfo:b,backend:n,bias:o,activation:m,preluActivationWeights:l,leakyreluAlpha:g});else if(b.strideWidth<=2&&"channelsLast"===x&&(0,f._K2)().getBool("WEBGL_EXP_CONV")){let e=new dW(b,v,m?hi(m,!0):null,C,w),a=[[b.padInfo.top,b.padInfo.left],[b.strideHeight,b.strideWidth],[b.dilationHeight,b.dilationWidth],[b.inHeight,b.inWidth]],r=I();t=n.runWebGLProgram(e,r,"float32",a)}else if((0,f._K2)().getBool("WEBGL_CONV_IM2COL"))t=dZ({x:s,filter:i,convInfo:b,backend:n,bias:o,activation:m,preluActivationWeights:l,leakyreluAlpha:g});else{let e=new dM(b,v,m?hi(m,!1):null,C,w),a=I();t=n.runWebGLProgram(e,a,"float32")}let S=hf({inputs:{x:t},backend:n,attrs:{shape:b.outShape}});return y.push(t),y.forEach(e=>n.disposeIntermediateTensorInfo(e)),S}},p0={kernelName:f.T7M,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s,filter:i,bias:o,preluActivationWeights:l}=a,{strides:u,pad:h,dilations:d,dimRoundingMode:p,activation:c,leakyreluAlpha:m}=r,g=[],x=d;null==x&&(x=[1,1]),f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(u,x),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${u} and dilations '${x}'`);let b=f.C0T.computeConv2DInfo(s.shape,i.shape,u,x,h,p,!0),y=(0,f._K2)().getBool("WEBGL_PACK_DEPTHWISECONV")&&b.strideWidth<=2&&b.outChannels/b.inChannels==1,v=c?hi(c,y):null,C=[s,i],w=null!=o,I=null!=l,S="leakyrelu"===c;if(w&&C.push(o),I&&C.push(l),S){let e=n.makeTensorInfo([],"float32",f.ZSL.createScalarValue(m,"float32"));C.push(e),g.push(e)}t=y?new pu(b,w,v,I,S):new pl(b,w,v,I,S);let k=[[b.padInfo.top,b.padInfo.left],[b.strideHeight,b.strideWidth],[b.dilationHeight,b.dilationWidth],[b.inHeight,b.inWidth]],N=n.runWebGLProgram(t,C,"float32",k);return g.forEach(e=>n.disposeIntermediateTensorInfo(e)),N}};class p1{constructor(e,t,a,n){this.sliceDim=e,this.strides=t,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=a;const r=(0,uJ.bf)(a.length);let s=`
    int index;`;for(let e=0;e<this.sliceDim;e++)s+=`
          index = round(getIndices(coords[0], ${e}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[e]};
          flattenIndex += index * ${this.strides[e]};`;this.userCode=`
         void main() {
          ${r} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${s}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}}let p2={kernelName:f.O4G,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{params:n,indices:r}=t,s=r.shape,i=s[s.length-1],o=f.ZSL.sizeFromShape(n.shape),[l,u,h,d]=f.C0T.prepareAndValidate(n,r),p=hf({inputs:{x:r},backend:a,attrs:{shape:[u,i]}}),c=hf({inputs:{x:n},backend:a,attrs:{shape:[f.ZSL.sizeFromShape(n.shape)/h,h]}});if(a.shouldExecuteOnCPU([n,r])||"string"===n.dtype){let e=a.readSync(r.dataId),t=a.bufferSync(n),s=(0,hu.UF)(e,t,n.dtype,u,i,h,d,n.shape,o);return a.makeTensorInfo(l,n.dtype,s.values)}let m=new p1(i,d,[u,h],n.shape),g=a.runWebGLProgram(m,[c,p],c.dtype),x=hf({inputs:{x:g},backend:a,attrs:{shape:l}});return a.disposeIntermediateTensorInfo(p),a.disposeIntermediateTensorInfo(c),a.disposeIntermediateTensorInfo(g),x}};class p3{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;const a=(0,uJ.bf)(this.rank),n=function(e,t){let a=["resRC.x","resRC.y","resRC.z","resRC.w"],n=[];for(let t=0;t<e.length;t++)2===t?n.push("index"):n.push(`${a[t]}`);return n.join()}(e,0);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}}function p4(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,indices:s}=t,{axis:i,batchDims:o}=n,l=f.ZSL.parseAxisParam(i,r.shape)[0];if((0,f._K2)().get("DEBUG")){let e=a.readSync(s.dataId),t=r.shape[l];for(let a=0;a<e.length;++a){let n=e[a];f.ZSL.assert(n<=t-1&&n>=0,()=>`GatherV2: the index value ${n} is not in [0, ${t-1}]`)}}let u=f.C0T.segment_util.collectGatherOpShapeInfo(r,s,l,o),h=f.ZSL.sizeFromShape(s.shape),d=[],p=hf({inputs:{x:r},backend:a,attrs:{shape:[u.batchSize,u.outerSize,u.dimSize,u.sliceSize]}}),c=hf({inputs:{x:s},backend:a,attrs:{shape:[u.batchSize,h/u.batchSize]}});d.push(p),d.push(c);let m=[u.batchSize,u.outerSize,h/u.batchSize,u.sliceSize];if(a.shouldExecuteOnCPU([r,s])||"string"===r.dtype){let e=a.bufferSync(c),t=a.bufferSync(p),n=(0,hu.QM)(t,e,m);return d.forEach(e=>a.disposeIntermediateTensorInfo(e)),a.makeTensorInfo(u.outputShape,n.dtype,n.values)}let g=new p3(p.shape,m),x=a.runWebGLProgram(g,[p,c],p.dtype);d.push(x);let b=hf({inputs:{x:x},backend:a,attrs:{shape:u.outputShape}});return d.forEach(e=>a.disposeIntermediateTensorInfo(e)),b}let p5={kernelName:f.mxL,backendName:"webgl",kernelFunc:p4},p8=hs({opSnippet:"return float(a > b);",packedOpSnippet:`
  return vec4(greaterThan(a, b));
`,cpuKernelImpl:hu.Tm,dtype:"bool"}),p9={kernelName:f.XhZ,backendName:"webgl",kernelFunc:p8},p6=hs({opSnippet:"return float(a >= b);",packedOpSnippet:`
  return vec4(greaterThanEqual(a, b));
`,dtype:"bool",cpuKernelImpl:hu.BW}),p7={kernelName:f.lLS,backendName:"webgl",kernelFunc:p6},ce={kernelName:f.OAQ,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{input:n}=t;return p_(n,!0,a)}},ct=hr({opSnippet:"return float(!isnan(x) && !isinf(x));",dtype:"bool"}),ca={kernelName:f.gIW,backendName:"webgl",kernelFunc:ct},cn=hr({opSnippet:"return float(isinf(x));",dtype:"bool"}),cr={kernelName:f.E3$,backendName:"webgl",kernelFunc:cn},cs=hr({opSnippet:"return float(isnan(x));",dtype:"bool"}),ci={kernelName:f.iPs,backendName:"webgl",kernelFunc:cs},co=hs({opSnippet:"return float(a < b);",packedOpSnippet:`
  return vec4(lessThan(a, b));
`,cpuKernelImpl:hu.uw,dtype:"bool"}),cl={kernelName:f.mIA,backendName:"webgl",kernelFunc:co},cu=hs({opSnippet:"return float(a <= b);",packedOpSnippet:`
  return vec4(lessThanEqual(a, b));
`,cpuKernelImpl:hu.mo,dtype:"bool"}),ch={kernelName:f.CwD,backendName:"webgl",kernelFunc:cu},cd={kernelName:f.mnI,backendName:"webgl",kernelFunc:function(e){let{backend:t,attrs:a}=e,{start:n,stop:r,num:s}=a,i=(0,hu.AC)(n,r,s);return t.makeTensorInfo([i.length],"float32",i)}},cp=hr({opSnippet:hn+`
  return x < 0.0 ? 0./0. : log(x);
`,packedOpSnippet:`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,cpuKernelImpl:hu.rI}),cc={kernelName:f.tG8,backendName:"webgl",kernelFunc:cp},cf=hr({opSnippet:hn+`
  return log(1.0 + x);
`}),cm={kernelName:f.Cg$,backendName:"webgl",kernelFunc:cf},cg=hs({opSnippet:"return float(a >= 1.0 && b >= 1.0);",packedOpSnippet:`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,dtype:"bool"}),cx={kernelName:f.RUm,backendName:"webgl",kernelFunc:cg},cb=hr({opSnippet:"return float(!(x >= 1.0));"}),cy={kernelName:f.nZd,backendName:"webgl",kernelFunc:cb},cv=hs({opSnippet:"return float(a >= 1.0 || b >= 1.0);",packedOpSnippet:`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,dtype:"bool"}),cC={kernelName:f.LXA,backendName:"webgl",kernelFunc:cv};class cw{constructor(e,t,a,n,r){let s;this.variableNames=["x"],this.outputShape=[];const i=e[3]-1;this.outputShape=e;const o=`float(${a}) + float(${n}) * sum`;s=.5===r?`inversesqrt(${o})`:1===r?`1.0/(${o})`:`exp(log(${o}) * float(-${r}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${t}; j <= ${t}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${s};
        setOutput(val);
      }
    `}}class cI{constructor(e,t,a,n,r){let s;this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;const i=e[3]-1;this.outputShape=e;const o=`float(${a}) + float(${n}) * sum`;s=.5===r?`inversesqrt(${o})`:1===r?`1.0/(${o})`:`exp(log(${o}) * float(-${r}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${t};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${t}; j <= ${t}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${s};
        setOutput(result);
      }
    `}}let cS={kernelName:f.jM4,backendName:"webgl",kernelFunc:e=>{let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{depthRadius:s,bias:i,alpha:o,beta:l}=n,u=(0,f._K2)().getBool("WEBGL_PACK_NORMALIZATION")?new cI(r.shape,s,i,o,l):new cw(r.shape,s,i,o,l);return a.runWebGLProgram(u,[r],r.dtype)}};class ck{constructor(e,t,a,n,r){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=a,this.alpha=n,this.beta=r,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${a});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${r})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${r});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}}let cN={kernelName:f.ToN,backendName:"webgl",kernelFunc:e=>{let{inputs:t,backend:a,attrs:n}=e,{x:r,y:s,dy:i}=t,{depthRadius:o,bias:l,alpha:u,beta:h}=n,d=new ck(r.shape,o,l,u,h);return a.runWebGLProgram(d,[r,s,i],r.dtype)}};function cT(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{reductionIndices:i,keepDims:o}=r,l=s.shape.length,u=f.ZSL.parseAxisParam(i,s.shape),h=u,d=f.C0T.getAxesPermutation(h,l),p=null!=d,c=n.shouldExecuteOnCPU([s]),m=s;if(p){if(c){let e=n.texData.get(m.dataId).values,t=Array(l);for(let e=0;e<t.length;e++)t[e]=s.shape[d[e]];let a=(0,hu.Q5)(e,s.shape,s.dtype,d,t);m=n.makeTensorInfo(t,s.dtype),n.texData.get(m.dataId).values=a}else m=hC(s,d,n);h=f.C0T.getInnerMostAxes(h.length,l)}f.C0T.assertAxesAreInnerMostDims("max",h,l);let[g,x]=f.C0T.computeOutAndReduceShapes(m.shape,h),b=g;if(o&&(b=f.C0T.expandShapeToKeepDim(g,u)),c){let e=n.texData.get(m.dataId).values,a=(0,hu.rw)(e,f.ZSL.sizeFromShape(x),b,s.dtype);t=n.makeTensorInfo(b,s.dtype),n.texData.get(t.dataId).values=a}else{var y,v;let e,a,r,s,i;y=m,v=b,e=f.ZSL.sizeFromShape(x),a=f.ZSL.sizeFromShape(y.shape),s=hb(r=hf({inputs:{x:y},attrs:{shape:[a/e,e]},backend:n}),y.dtype,"max",n),i=hf({inputs:{x:s},attrs:{shape:v},backend:n}),n.disposeIntermediateTensorInfo(r),n.disposeIntermediateTensorInfo(s),t=i}return p&&n.disposeIntermediateTensorInfo(m),t}let c$={kernelName:f.VAI,backendName:"webgl",kernelFunc:cT},cE=hs({opSnippet:uj+`
  return max(a, b);
`,packedOpSnippet:`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+uY+`
  return result;
`,cpuKernelImpl:hu.Dy}),cF={kernelName:f.LDN,backendName:"webgl",kernelFunc:cE},cA={kernelName:f.t3d,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t;(0,uU.assertNotComplex)(r,"maxPool");let{filterSize:s,strides:i,pad:o,dimRoundingMode:l}=n;f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(i,1),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '1'`);let u=f.C0T.computePool2DInfo(r.shape,s,i,1,o,l);if(1===u.filterWidth&&1===u.filterHeight&&f.ZSL.arraysEqual(u.inShape,u.outShape))return u1({inputs:{x:r},backend:a});let h=new h3(u,"max",!1);return a.runWebGLProgram(h,[r],r.dtype)}},cR={kernelName:f.ySp,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{filterSize:s,strides:i,pad:o,dataFormat:l,dimRoundingMode:u}=n,h=new h4(f.C0T.computePool3DInfo(r.shape,s,i,[1,1,1],o,u,l),"max",!1);return a.runWebGLProgram(h,[r],r.dtype)}};class cD{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;const t=e.strideHeight,a=e.strideWidth,n=e.dilationHeight,r=e.effectiveFilterHeight,s=e.effectiveFilterWidth,i=r-1-e.padInfo.top,o=s-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${o});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${r};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${s}; wC++) {
            float dyC = float(dyCCorner + wC) / ${a}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${r*s-1} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${s} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}}class cL{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;const t=e.strideDepth,a=e.strideHeight,n=e.strideWidth,r=e.dilationDepth,s=e.dilationHeight,i=e.dilationWidth,o=e.effectiveFilterDepth,l=e.effectiveFilterHeight,u=e.effectiveFilterWidth,h=o-1-e.padInfo.front,d=l-1-e.padInfo.top,p=u-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${h}, ${d}, ${p});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${o};
           wD += ${r}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${l};
              wR += ${s}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${o*l*u-1} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${l} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}}let cO={kernelName:f.cHb,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s}=t,{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=n,h=f.C0T.computePool3DInfo(s.shape,i,o,[1,1,1],l,u),d=new h4(h,"max",!0),p=a.runWebGLProgram(d,[s],s.dtype),c=new cL(h),m=a.runWebGLProgram(c,[r,p],s.dtype);return a.disposeIntermediateTensorInfo(p),m}},c_={kernelName:f.RXX,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{dy:r,input:s,output:i}=t;(0,uU.assertNotComplex)([s,i],"maxPoolGrad");let{filterSize:o,strides:l,pad:u,dimRoundingMode:h}=n,d=f.C0T.computePool2DInfo(s.shape,o,l,1,u,h),p=new h3(d,"max",!0),c=a.runWebGLProgram(p,[s],s.dtype),m=new cD(d),g=a.runWebGLProgram(m,[r,c],s.dtype);return a.disposeIntermediateTensorInfo(c),g}},cP={kernelName:f.TL8,backendName:"webgl",kernelFunc:({inputs:e,attrs:t,backend:a})=>{let n,r,{x:s}=e,{filterSize:i,strides:o,pad:l,includeBatchInIndex:u}=t;f.ZSL.assert(4===s.shape.length,()=>`Error in maxPool: input must be rank 4 but got rank ${s.shape.length}.`);let h=[1,1];f.ZSL.assert(f.C0T.eitherStridesOrDilationsAreOne(o,h),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${o} and dilations '${h}'`);let d=f.C0T.computePool2DInfo(s.shape,i,o,h,l),[p,c]=(n=new h3(d,"max",!1),r=a.runWebGLProgram(n,[s],"float32"),n=new h3(d,"max",!0,!0,u),[r,a.runWebGLProgram(n,[s],"float32")]);return[p,c]}},cM={kernelName:f.g5A,backendName:"webgl",kernelFunc:({inputs:e,attrs:t,backend:a})=>{var n,r;let s,i,o,l,u,{x:h}=e,{keepDims:d,axis:p}=t,c=h.shape.length,m=f.ZSL.parseAxisParam(p,h.shape),g=m,x=f.C0T.getAxesPermutation(g,c),b=null!=x,y=a.shouldExecuteOnCPU([h]),v=[],C=h;if(b){if(y){let e=a.texData.get(C.dataId).values,t=Array(c);for(let e=0;e<t.length;e++)t[e]=h.shape[x[e]];let n=(0,hu.Q5)(e,h.shape,h.dtype,x,t);C=a.makeTensorInfo(t,h.dtype),a.texData.get(C.dataId).values=n}else C=hC(h,x,a);v.push(C),g=f.C0T.getInnerMostAxes(g.length,c)}f.C0T.assertAxesAreInnerMostDims("sum",g,c);let[w,I]=f.C0T.computeOutAndReduceShapes(C.shape,g),S=w;d&&(S=f.C0T.expandShapeToKeepDim(w,m));let k=(n=C,r=S,s=f.ZSL.sizeFromShape(I),i=f.ZSL.sizeFromShape(n.shape),l=hb(o=hf({inputs:{x:n},attrs:{shape:[i/s,s]},backend:a}),"float32","mean",a),u=hf({inputs:{x:l},attrs:{shape:r},backend:a}),a.disposeIntermediateTensorInfo(o),a.disposeIntermediateTensorInfo(l),u);for(let e of v)a.disposeIntermediateTensorInfo(e);return k}},cz={kernelName:f.lNG,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{axis:i,keepDims:o}=r,l=s.shape.length,u=f.ZSL.parseAxisParam(i,s.shape),h=u,d=f.C0T.getAxesPermutation(h,l),p=s;null!=d&&(p=hS({inputs:{x:s},backend:n,attrs:{perm:d}}),h=f.C0T.getInnerMostAxes(h.length,s.shape.length)),f.C0T.assertAxesAreInnerMostDims("min",h,l);let[c,m]=f.C0T.computeOutAndReduceShapes(p.shape,h),g=hf({inputs:{x:p},backend:n,attrs:{shape:[-1,f.ZSL.sizeFromShape(m)]}}),x=hb(g,g.dtype,"min",n);return t=o?hf({inputs:{x:x},backend:n,attrs:{shape:f.C0T.expandShapeToKeepDim(c,u)}}):hf({inputs:{x:x},backend:n,attrs:{shape:c}}),n.disposeIntermediateTensorInfo(g),n.disposeIntermediateTensorInfo(x),null!=d&&n.disposeIntermediateTensorInfo(p),t}},cW=hs({opSnippet:uj+`
  return min(a, b);
`,packedOpSnippet:`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+uY+`
  return result;
`,cpuKernelImpl:hu.h}),cB={kernelName:f.LG0,backendName:"webgl",kernelFunc:cW};class cV{constructor(e,t,a){this.variableNames=["x"],this.outputShape=t.map((t,a)=>t[0]+e[a]+t[1]);const n=e.length,r=(0,uJ.bf)(n),s=t.map(e=>e[0]).join(","),i=t.map((t,a)=>t[0]+e[a]).join(","),o=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),l=+("reflect"!==a);if(1===n){this.userCode=`
        int start = ${s};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${r} start = ${r}(${s});
      ${r} end = ${r}(${i});

      void main() {
        ${r} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${r} coords = outC - start;
        setOutput(getX(${o}));
      }
    `}}class cU{constructor(e,t,a){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((t,a)=>t[0]+e[a]+t[1]);const n=e.length,r=(0,uJ.bf)(n),s=t.map(e=>e[0]).join(","),i=t.map((t,a)=>t[0]+e[a]).join(","),o=(0,uq.Jp)("rc",n),l=(0,uq.Jp)("source",n),u=`${o[n-1]} < ${this.outputShape[n-1]}`,h=1===n?"source":`vec2(${l.slice(-2).join()})`,d=+("reflect"!==a);let p="";if(1===n){const e=`
        ${r} source = rc;
        if (source < start) {
          source = start * 2 - source - ${d};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${d};
        }
        source -= start;
      `;p=`
        ${r} rc = outputLoc;
        ${e}
        result[0] = getChannel(getX(${l.join()}), ${h});
        ${o[n-1]} += 1;
        if(${u}) {
          ${e}
          result[1] = getChannel(getX(${l.join()}), ${h});
        }
      `}else{const e=`
        ${r} source = rc;
        ${r} lt = ${r}(lessThan(source, start));
        ${r} gte = ${r}(greaterThanEqual(source, end));
        ${r} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${d}) +
                gte * ((end - 1) * 2 - source + ${d});
        source -= start;
      `;p=`
        ${r} rc = outputLoc;
        ${e}
        result[0] = getChannel(getX(${l.join()}), ${h});
        ${o[n-1]} += 1;
        if(${u}) {
          ${e}
          result[1] = getChannel(getX(${l.join()}), ${h});
        }
        rc = outputLoc;
        ${o[n-2]} += 1;
        if(${o[n-2]} < ${this.outputShape[n-2]}) {
          ${e}
          result[2] = getChannel(getX(${l.join()}), ${h});
          ${o[n-1]} += 1;
          if(${u}) {
            ${e}
            result[3] = getChannel(getX(${l.join()}), ${h});
          }
        }
      `}this.userCode=`
      const ${r} start = ${r}(${s});
      const ${r} end = ${r}(${i});

      void main() {
        ${r} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${p}
        setOutput(result);
      }
    `}}let cG={kernelName:f.x7F,backendName:"webgl",kernelFunc:({inputs:e,backend:t,attrs:a})=>{let{x:n}=e,{paddings:r,mode:s}=a,i=(0,f._K2)().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new cU(n.shape,r,s):new cV(n.shape,r,s);return t.runWebGLProgram(i,[n],n.dtype)}},cZ=hs({opSnippet:`if (b == 0.0) return NAN;
  return mod(a, b);`,packedOpSnippet:`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+uY+`
  return result;
`}),cQ={kernelName:f.BLA,backendName:"webgl",kernelFunc:cZ};class cH{constructor(e,t,a){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,a],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}}let cK=hs({opSnippet:`
if (a == b) {
  return 1.0;
};
return a / b;`,packedOpSnippet:`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,checkOutOfBounds:!0}),cj={kernelName:f.sDr,backendName:"webgl",kernelFunc:cK},cX="return a - b;",cq=hs({opSnippet:cX,packedOpSnippet:cX,supportsComplex:!0,cpuKernelImpl:hu.lL}),cJ={kernelName:f.PbM,backendName:"webgl",kernelFunc:cq};function cY(e){let{inputs:t,backend:a,attrs:n}=e,{logits:r}=t,{dim:s}=n,i=f.ZSL.parseAxisParam([s],r.shape),o=cT({inputs:{x:r},backend:a,attrs:{reductionIndices:i,keepDims:!1}}),l=f.C0T.expandShapeToKeepDim(o.shape,i),u=hf({inputs:{x:o},backend:a,attrs:{shape:l}}),h=cq({inputs:{a:r,b:u},backend:a}),d=p$({inputs:{x:h},backend:a}),p=hw({inputs:{x:d},backend:a,attrs:{axis:i,keepDims:!1}}),c=hf({inputs:{x:p},backend:a,attrs:{shape:l}}),m=cK({inputs:{a:d,b:c},backend:a});return a.disposeIntermediateTensorInfo(o),a.disposeIntermediateTensorInfo(u),a.disposeIntermediateTensorInfo(h),a.disposeIntermediateTensorInfo(d),a.disposeIntermediateTensorInfo(p),a.disposeIntermediateTensorInfo(c),m}let c0={kernelName:f.rFG,backendName:"webgl",kernelFunc:cY},c1={kernelName:f.WT3,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{logits:r}=t,{numSamples:s,seed:i,normalized:o}=n,l=o?r:cY({inputs:{logits:r},backend:a,attrs:{dim:r.shape.length-1}}),u=new cH(l.shape[0],l.shape[1],s),h=a.runWebGLProgram(u,[l],"int32",[[i]]);return o||a.disposeIntermediateTensorInfo(l),h}},c2=ht.dR+`
  return -x;
`,c3=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,c4={kernelName:f.l0G,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n}=e,{x:r}=a;if(n.shouldExecuteOnCPU([r])){let e=n.texData.get(r.dataId),[t,a]=(0,hu.rQ)(e.values,r.shape,r.dtype);return n.makeTensorInfo(a,r.dtype,t)}return t=(0,f._K2)().getBool("WEBGL_PACK_UNARY_OPERATIONS")?new ha.rf(r.shape,c3):new ht.hE(r.shape,c2),n.runWebGLProgram(t,[r],r.dtype)}},c5=f.kpo.nonMaxSuppressionV3Impl,c8={kernelName:f.SDM,backendName:"webgl",kernelFunc:function(e){f.C0T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:a,attrs:n}=e,{boxes:r,scores:s}=t,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l}=n,{selectedIndices:u}=c5(a.readSync(r.dataId),a.readSync(s.dataId),i,o,l);return a.makeTensorInfo([u.length],"int32",new Int32Array(u))}},c9=f.kpo.nonMaxSuppressionV4Impl,c6={kernelName:f.Zl4,backendName:"webgl",kernelFunc:function(e){f.C0T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:a,attrs:n}=e,{boxes:r,scores:s}=t,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,padToMaxOutputSize:u}=n,{selectedIndices:h,validOutputs:d}=c9(a.readSync(r.dataId),a.readSync(s.dataId),i,o,l,u);return[a.makeTensorInfo([h.length],"int32",new Int32Array(h)),a.makeTensorInfo([],"int32",new Int32Array([d]))]}},c7=f.kpo.nonMaxSuppressionV5Impl,fe={kernelName:f.e0f,backendName:"webgl",kernelFunc:function(e){f.C0T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:a,attrs:n}=e,{boxes:r,scores:s}=t,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,softNmsSigma:u}=n,{selectedIndices:h,selectedScores:d}=c7(a.readSync(r.dataId),a.readSync(s.dataId),i,o,l,u);return[a.makeTensorInfo([h.length],"int32",new Int32Array(h)),a.makeTensorInfo([d.length],"float32",new Float32Array(d))]}};class ft{constructor(e,t,a,n){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${a}),
                      float(index == coords.y)));
      }
    `}}let fa={kernelName:f.urI,backendName:"webgl",kernelFunc:e=>{let{inputs:t,backend:a,attrs:n}=e,{indices:r}=t,{dtype:s,depth:i,onValue:o,offValue:l}=n,u=f.ZSL.sizeFromShape(r.shape),h=new ft(u,i,o,l),d=hf({inputs:{x:r},backend:a,attrs:{shape:[u]}}),p=a.runWebGLProgram(h,[d],s);a.disposeIntermediateTensorInfo(d);let c=hf({inputs:{x:p},backend:a,attrs:{shape:[...r.shape,i]}});return a.disposeIntermediateTensorInfo(p),c}};function fn(e){let{inputs:t,backend:a}=e,{x:n}=t;if("complex64"!==n.dtype)return pz({attrs:{shape:n.shape,dtype:n.dtype,value:"string"===n.dtype?"":0},backend:a});{let e=dy({inputs:{input:n},backend:a}),t=fn({inputs:{x:e},backend:a}),r=dL({inputs:{input:n},backend:a}),s=fn({inputs:{x:r},backend:a}),i=u3({inputs:{real:t,imag:s},backend:a});return a.disposeIntermediateTensorInfo(e),a.disposeIntermediateTensorInfo(t),a.disposeIntermediateTensorInfo(r),a.disposeIntermediateTensorInfo(s),i}}let fr={kernelName:f.xJ3,backendName:"webgl",kernelFunc:fn},fs={kernelName:f.LWX,backendName:"webgl",kernelFunc:function e(t){let{inputs:a,backend:n}=t,{x:r}=a;if("string"===r.dtype)throw Error("onesLike is not supported under string dtype");if("complex64"!==r.dtype)return pz({attrs:{shape:r.shape,dtype:r.dtype,value:1},backend:n});{let t=dy({inputs:{input:r},backend:n}),a=e({inputs:{x:t},backend:n}),s=dL({inputs:{input:r},backend:n}),i=fn({inputs:{x:s},backend:n}),o=u3({inputs:{real:a,imag:i},backend:n});return n.disposeIntermediateTensorInfo(t),n.disposeIntermediateTensorInfo(a),n.disposeIntermediateTensorInfo(s),n.disposeIntermediateTensorInfo(i),o}}},fi={kernelName:f.mM$,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{axis:r}=n;if(1===t.length)return pF({inputs:{input:t[0]},backend:a,attrs:{dim:r}});let s=t[0].shape,i=t[0].dtype;t.forEach(e=>{f.ZSL.assertShapesMatch(s,e.shape,"All tensors passed to stack must have matching shapes"),f.ZSL.assert(i===e.dtype,()=>"All tensors passed to stack must have matching dtypes")});let o=[],l=d_({inputs:t.map(e=>{let t=pF({inputs:{input:e},backend:a,attrs:{dim:r}});return o.push(t),t}),backend:a,attrs:{axis:r}});return o.forEach(e=>a.disposeIntermediateTensorInfo(e)),l}};class fo{constructor(e,t,a){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((t,a)=>t[0]+e[a]+t[1]);const n=e.length,r=(0,uJ.bf)(n),s=t.map(e=>e[0]).join(","),i=t.map((t,a)=>t[0]+e[a]).join(","),o=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(1===n){this.userCode=`
        int start = ${s};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${r} start = ${r}(${s});
      ${r} end = ${r}(${i});

      void main() {
        ${r} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${r} coords = outC - start;
          setOutput(getX(${o}));
        }
      }
    `}}class fl{constructor(e,t,a){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((t,a)=>t[0]+e[a]+t[1]);const n=e.length,r=(0,uJ.bf)(n),s=t.map(e=>e[0]).join(","),i=t.map((t,a)=>t[0]+e[a]).join(","),o=(0,uq.Jp)("rc",n),l=(0,uq.Jp)("source",n),u=`${o[n-1]} < ${this.outputShape[n-1]}`,h=1===n?"source":`vec2(${l.slice(-2).join()})`,d=[`${r} rc = outputLoc;`,`${o[n-1]} += 1;
       if(${u}) {
      `,1===n?"":`}
       rc = outputLoc;
       ${o[n-2]} += 1;
       if(${o[n-2]} < ${this.outputShape[n-2]}) {`,1===n?"":`  ${o[n-1]} += 1;
         if(${u}) {`],p=1===n?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))";let c="";for(let e=0,t=1===n?2:4;e<t;e++)c+=`
        ${d[e]}
        if (${p}) {
          result[${e}] = float(value);
        } else {
          ${r} source = rc - start;
          result[${e}] = getChannel(getX(${l.join()}), ${h});
        }
      `;c+=1===n?"} ":"}}",this.userCode=`
      const ${r} start = ${r}(${s});
      const ${r} end = ${r}(${i});

      void main() {
        ${r} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${c}
        setOutput(result);
      }
    `}}let fu=e=>{let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{paddings:s,constantValue:i}=n;if(0===f.ZSL.sizeFromShape(r.shape))return pz({backend:a,attrs:{shape:s.map((e,t)=>e[0]+r.shape[t]+e[1]),value:i,dtype:r.dtype}});let o=(0,f._K2)().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new fl(r.shape,s,i):new fo(r.shape,s,i),l=[[i]];return a.runWebGLProgram(o,[r],r.dtype,l)},fh={kernelName:f.ODT,backendName:"webgl",kernelFunc:fu},fd=hs({opSnippet:`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,packedOpSnippet:`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+uY+`
  return result;
`}),fp={kernelName:f.pyJ,backendName:"webgl",kernelFunc:fd},fc={kernelName:f.kdj,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{axis:i,keepDims:o}=r,l=s.shape.length,u=[],h=f.ZSL.parseAxisParam(i,s.shape),d=h,p=f.C0T.getAxesPermutation(d,l),c=s;if(null!=p&&(c=hS({inputs:{x:s},backend:n,attrs:{perm:p}}),d=f.C0T.getInnerMostAxes(d.length,l),u.push(c)),f.C0T.assertAxesAreInnerMostDims("prod",d,l),n.shouldExecuteOnCPU([c])){let e=n.texData.get(c.dataId).values,{outVals:a,outShape:r,outDtype:s}=(0,hu.Og)(c.shape,c.dtype,e,d);t=n.makeTensorInfo(r,s,a)}else{let[e,a]=f.C0T.computeOutAndReduceShapes(c.shape,d),r=hf({inputs:{x:c},backend:n,attrs:{shape:[-1,f.ZSL.sizeFromShape(a)]}}),i=hb(r,(0,f.chL)(s.dtype),"prod",n);t=hf({inputs:{x:i},backend:n,attrs:{shape:e}}),u.push(r),u.push(i)}if(o){u.push(t);let e=f.C0T.expandShapeToKeepDim(t.shape,h);t=hf({inputs:{x:t},backend:n,attrs:{shape:e}})}return u.forEach(e=>n.disposeIntermediateTensorInfo(e)),t}},ff={kernelName:f.oJ2,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{paramsNestedSplits:r,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:o}=n,l=r.map(e=>a.readSync(e.dataId)),u=r.map(e=>e.shape),h=a.readSync(s.dataId),d=a.readSync(i.dataId),[p,c,f]=(0,hu.G4)(l,u,h,s.shape,s.dtype,d,i.shape,o),m=p.map(e=>a.makeTensorInfo([e.length],"int32",e)),g=a.makeTensorInfo(f,s.dtype,c);return m.concat([g])}},fm={kernelName:f.CQC,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{starts:n,limits:r,deltas:s}=t,i=a.readSync(n.dataId),o=a.readSync(r.dataId),l=a.readSync(s.dataId),[u,h]=(0,hu.Oy)(i,n.shape,n.dtype,o,r.shape,l,s.shape);return[a.makeTensorInfo([u.length],"int32",u),a.makeTensorInfo([h.length],n.dtype,h)]}},fg={kernelName:f.mH5,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{shape:r,values:s,defaultValue:i,rowPartitionTensors:o}=t,{rowPartitionTypes:l}=n,u=a.readSync(r.dataId),h=a.readSync(s.dataId),d=a.readSync(i.dataId),p=o.map(e=>a.readSync(e.dataId)),c=o.map(e=>e.shape),[f,m]=(0,hu.G3)(u,r.shape,h,s.shape,s.dtype,d,i.shape,p,c,l);return a.makeTensorInfo(f,s.dtype,m)}},fx=e=>{let{backend:t,attrs:a}=e,{start:n,stop:r,step:s,dtype:i}=a,o=(0,hu.we)(n,r,s,i);return t.makeTensorInfo([o.length],i,o)},fb={kernelName:f.Q6t,backendName:"webgl",kernelFunc:fx},fy=hr({opSnippet:"return 1.0 / x;"}),fv={kernelName:f.huO,backendName:"webgl",kernelFunc:fy},fC=hr({opSnippet:ht.dR+`
  return (x < 0.0) ? 0.0 : x;
`,packedOpSnippet:`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`}),fw={kernelName:f.fUj,backendName:"webgl",kernelFunc:fC},fI=hr({opSnippet:ht.dR+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,packedOpSnippet:`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`}),fS={kernelName:f.P_L,backendName:"webgl",kernelFunc:fI};class fk{constructor(e,t,a,n,r){this.variableNames=["A"],this.outputShape=[];const[s,i,o,l]=e;this.outputShape=[s,t,a,l];const u=[n&&t>1?i-1:i,n&&a>1?o-1:o],h=[n&&t>1?t-1:t,n&&a>1?a-1:a];this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/h[0]},
          ${u[1]/h[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${o}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${r?"(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":"vec2(yRC) * effectiveInputOverOutputRatioRC"};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}}class fN{constructor(e,t,a,n,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];const[s,i,o,l]=e;this.outputShape=[s,t,a,l];const u=[n&&t>1?i-1:i,n&&a>1?o-1:o],h=[n&&t>1?t-1:t,n&&a>1?a-1:a];this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/h[0]},
          ${u[1]/h[1]},
          ${u[1]/h[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${o}.0,
                                     ${o}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${r?"(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":"vec3(yRC) * effectiveInputOverOutputRatioRC"};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${a-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}}let fT={kernelName:f.hgw,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r}=t,{alignCorners:s,halfPixelCenters:i,size:o}=n,[l,u]=o,h=(0,f._K2)().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new fN(r.shape,l,u,s,i):new fk(r.shape,l,u,s,i);return a.runWebGLProgram(h,[r],"float32")}};class f${constructor(e,t,a){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;const[,n,r]=t,[,s,i]=e,o=[a&&s>1?n-1:n,a&&i>1?r-1:r],l=[a&&s>1?s-1:s,a&&i>1?i-1:i],u=o[0]/l[0],h=o[1]/l[1],d=1/u,p=1/h,c=2*Math.ceil(d)+2,f=2*Math.ceil(p)+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${h});

        const float invHeightScale = float(${d});
        const float invWidthScale = float(${p});

        const int winHeight = int(${c});
        const int winWidth = int(${f});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${s}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${r-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}}let fE={kernelName:f.FCQ,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r,dy:s}=t,{alignCorners:i}=n,o=new f$(s.shape,r.shape,i);return a.runWebGLProgram(o,[s],s.dtype)}};class fF{constructor(e,t,a,n,r){this.variableNames=["A"],this.outputShape=[];const[s,i,o,l]=e;this.outputShape=[s,t,a,l];const u=[n&&t>1?i-1:i,n&&a>1?o-1:o],h=[n&&t>1?t-1:t,n&&a>1?a-1:a];this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/h[0]},
          ${u[1]/h[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${o}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${r?"max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":"vec2(yRC) * effectiveInputOverOutputRatioRC"};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${n?"0.5":"0.0"})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}}class fA{constructor(e,t,a,n,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];const[s,i,o,l]=e;this.outputShape=[s,t,a,l];const u=[n&&t>1?i-1:i,n&&a>1?o-1:o],h=[n&&t>1?t-1:t,n&&a>1?a-1:a];this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/h[0]},
          ${u[1]/h[1]},
          ${u[1]/h[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${o}.0,
                                     ${o}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${r?"max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":"vec3(yRC) * effectiveInputOverOutputRatioRC"};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${n?"0.5":"0.0"})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${a-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}}let fR={kernelName:f.jOE,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r}=t,{alignCorners:s,halfPixelCenters:i,size:o}=n,[l,u]=o,h=(0,f._K2)().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new fA(r.shape,l,u,s,i):new fF(r.shape,l,u,s,i);return a.runWebGLProgram(h,[r],r.dtype)}};class fD{constructor(e,t,a){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;const[,n,r]=t,[,s,i]=e,o=[a&&s>1?n-1:n,a&&i>1?r-1:r],l=[a&&s>1?s-1:s,a&&i>1?i-1:i],u=o[0]/l[0],h=o[1]/l[1],d=1/u,p=1/h,c=2*Math.ceil(d)+2,f=2*Math.ceil(p)+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${h});

        const float invHeightScale = float(${d});
        const float invWidthScale = float(${p});

        const int winHeight = int(${c});
        const int winWidth = int(${f});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${s}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${o[0]}) *
                (float(dyR) / float(${l[0]}));

            float sourceFracCol =
                float(${o[1]}) *
                  (float(dyC) / float(${l[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${a} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${r}) - 1),
                ${a} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}}let fL={kernelName:f.XQy,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{images:r,dy:s}=t,{alignCorners:i}=n,o=new fD(s.shape,r.shape,i);return a.runWebGLProgram(o,[s],s.dtype)}};class fO{constructor(e,t){this.variableNames=["x"];const a=e.length;if(a>4)throw Error(`WebGL backend: Reverse of rank-${a} tensor is not yet supported`);if(this.outputShape=e,1===a){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}const n=e.map((a,n)=>-1!==t.indexOf(n)&&1!==e[n]?`${e[n]} - coords[${n}] - 1`:`coords[${n}]`).join(","),r=(0,uJ.bf)(a);this.userCode=`
      void main() {
        ${r} coords = getOutputCoords();
        setOutput(getX(${n}));
      }
    `}}class f_{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;const a=e.length;if(a>4)throw Error(`WebGL backend: Reverse of rank-${a} tensor is not yet supported`);this.outputShape=e;const n=(0,uq.Jp)("rc",a),r=`${n[a-1]} + 1 < ${this.outputShape[a-1]}`,s=`${n[a-2]} + 1 < ${this.outputShape[a-2]}`,i=(0,uJ.bf)(a);function o(a){let n=e.map((n,r)=>{var s,i;return s=r,i=a,-1!==t.indexOf(s)&&1!==e[s]?`${e[s]} - ${i[s]} - 1`:`${i[s]}`}),r=n.join(","),s=n.slice(-2).join(",");return`getChannel(getX(${r}), vec2(${s}))`}1===a?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${r}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${function(e){return o(e)}(n.slice())};
          if(${r}){
            result.g = ${function(e){return e[a-1]="("+e[a-1]+" + 1)",o(e)}(n.slice())};
          }
          if(${s}) {
            result.b = ${function(e){return e[a-2]="("+e[a-2]+" + 1)",o(e)}(n.slice())};
            if(${r}) {
              result.a = ${function(e){return e[a-1]="("+e[a-1]+" + 1)",e[a-2]="("+e[a-2]+" + 1)",o(e)}(n.slice())};
            }
          }
          setOutput(result);
        }
    `}}let fP={kernelName:f.D7i,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{dims:s}=n,i=r.shape.length,o=f.ZSL.parseAxisParam(s,r.shape);if(0===i)return u1({inputs:{x:r},backend:a});let l=(0,f._K2)().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new f_(r.shape,o):new fO(r.shape,o);return a.runWebGLProgram(l,[r],r.dtype)}};class fM{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];const a=e[1],n=e[2];this.outputShape=e;let r="";r="number"==typeof t?`float outputValue = ${t.toFixed(2)};`:`
        vec3 fill = vec3(${t.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${r}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${a}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}}let fz={kernelName:f.BK4,backendName:"webgl",kernelFunc:({inputs:e,attrs:t,backend:a})=>{let{image:n}=e,{radians:r,fillValue:s,center:i}=t,o=new fM(n.shape,s),[l,u]=f.C0T.getImageCenter(i,n.shape[1],n.shape[2]),h=[[l,u,Math.sin(r),Math.cos(r)]];return a.runWebGLProgram(o,[n],n.dtype,h)}},fW=hr({opSnippet:`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`}),fB={kernelName:f.hVg,backendName:"webgl",kernelFunc:fW},fV=hr({opSnippet:"return inversesqrt(x);",cpuKernelImpl:hu.tc}),fU={kernelName:f.TOR,backendName:"webgl",kernelFunc:fV};class fG{constructor(e,t,a,n,r,s,i=!0,o=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=s;const l=(0,uJ.bf)(r.length),u=(0,uJ.bf)(s.length);let h="";1===a?h="i":2===a&&(h="i, j");const d=`getIndices(${h})`;let p="";1===n?p="i":2===n&&(p="i, coords[1]");const c=`getUpdates(${p})`;let f="";o&&(f="coords[0], coords[1]");const m=`getDefaultValue(${f})`;this.userCode=`
        ${l} strides = ${l}(${r});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${d});
              flattenedIndex += index * ${t>1?"strides[j]":"strides"};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${c};
              found = true;
            }
          }
          setOutput(mix(${m}, sum, float(found)));
        }
      `}}class fZ{constructor(e,t,a,n,r,s,i=!0,o=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=s;const l=(0,uJ.bf)(r.length),u=(0,uJ.bf)(s.length);let h="";1===a?h="i":2===a&&(h="i, j");const d=`getIndices(${h})`;let p="";1===n?p="i":2===n&&(p="i, coords[1]");const c=`getUpdates(${p})`;let f="";o&&(f="coords[0], coords[1]");const m=`getDefaultValue(${f})`;this.userCode=`
        ${l} strides = ${l}(${r});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${d});
              flattenedIndex += index.xz * ${t>1?"strides[j]":"strides"};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${t>1?"strides[j + 1]":"strides"};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${c};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${m}, sum, found));
        }
      `}}let fQ={kernelName:f.pJc,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{indices:s,updates:i}=a,{shape:o}=r,{sliceRank:l,numUpdates:u,sliceSize:h,strides:d,outputSize:p}=f.C0T.calculateShapes(i,s,o),c=[p/h,h];if(0===p)return n.makeTensorInfo(o,s.dtype);let m=hf({inputs:{x:s},backend:n,attrs:{shape:[u,l]}}),g=hf({inputs:{x:i},backend:n,attrs:{shape:[u,h]}}),x=n.makeTensorInfo([],"float32",new Float32Array([0]));t=(0,f._K2)().getBool("WEBGL_PACK")?new fZ(u,l,m.shape.length,g.shape.length,d,c):new fG(u,l,m.shape.length,g.shape.length,d,c);let b=n.runWebGLProgram(t,[g,m,x],g.dtype),y=hf({inputs:{x:b},backend:n,attrs:{shape:o}});return n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(g),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(x),y}};class fH{constructor(e,t,a,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,a];const r=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,s=2===(0,f._K2)().getNumber("WEBGL_VERSION")?"while (left < right) {":r;this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${s}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${"left"===n?"<":"<="} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}}let fK={kernelName:f.uWl,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{sortedSequence:r,values:s}=t,{side:i}=n,o=new fH(r.shape[0],r.shape[1],s.shape[1],i),l=[[r.shape[1]]];return a.runWebGLProgram(o,[r,s],"int32",l)}};class fj{constructor(e,t,a){let n,r;if(this.variableNames=["c","a","b"],this.outputShape=t,a>4)throw Error(`Where for rank ${a} is not yet supported`);if(1===a)r="resRC",n="resRC";else{const a=["resRC.x","resRC.y","resRC.z","resRC.w"],s=[],i=[];for(let n=0;n<t.length;n++)i.push(`${a[n]}`),n<e&&s.push(`${a[n]}`);n=s.join(),r=i.join()}const s=(0,uJ.bf)(a);this.userCode=`
      void main() {
        ${s} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${r}));
        } else {
          setOutput(getB(${r}));
        }
      }
    `}}let fX={kernelName:f.l6P,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{condition:n,t:r,e:s}=t,i=new fj(n.shape.length,r.shape,r.shape.length);return a.runWebGLProgram(i,[n,r,s],(0,f.TuY)(r.dtype,s.dtype))}},fq=hr({opSnippet:`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${f.C0T.SELU_SCALEALPHA};
  float scale = ${f.C0T.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`}),fJ={kernelName:f.u$b,backendName:"webgl",kernelFunc:fq},fY=hr({opSnippet:hn+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,packedOpSnippet:`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,cpuKernelImpl:hu.BC}),f0={kernelName:f.vI1,backendName:"webgl",kernelFunc:fY},f1=hr({opSnippet:`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`}),f2={kernelName:f.YVe,backendName:"webgl",kernelFunc:f1},f3=hr({opSnippet:hn+`
  return sin(x);
`,packedOpSnippet:`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${uY}
  return result;
`}),f4={kernelName:f.hql,backendName:"webgl",kernelFunc:f3},f5=hr({opSnippet:`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`}),f8={kernelName:f.J3C,backendName:"webgl",kernelFunc:f5},f9=hr({opSnippet:`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`}),f6={kernelName:f.Fin,backendName:"webgl",kernelFunc:f9},f7={kernelName:f.A8B,backendName:"webgl",kernelFunc:e=>{let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{blockShape:s,paddings:i}=n;f.ZSL.assert(r.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let o=s.reduce((e,t)=>e*t),l=[[0,0]];l.push(...i);for(let e=1+s.length;e<r.shape.length;++e)l.push([0,0]);let u=[],h=fu({inputs:{x:r},backend:a,attrs:{paddings:l,constantValue:0}}),d=f.C0T.getReshaped(h.shape,s,o,!1),p=f.C0T.getPermuted(d.length,s.length,!1),c=f.C0T.getReshapedPermuted(h.shape,s,o,!1),m=hf({inputs:{x:h},backend:a,attrs:{shape:d}}),g=hS({inputs:{x:m},backend:a,attrs:{perm:p}}),x=hf({inputs:{x:g},backend:a,attrs:{shape:c}});return u.push(h),u.push(m),u.push(g),u.forEach(e=>a.disposeIntermediateTensorInfo(e)),x}},me={kernelName:f.C8s,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{indices:n,values:r,denseShape:s,defaultValue:i}=t;if(1!==s.shape.length)throw Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(2!==n.shape.length)throw Error(`Indices must be a matrix, saw:
         ${n.shape}`);if(1!==r.shape.length)throw Error(`Values must be a vector, saw:
         ${r.shape}`);if(0!==i.shape.length)throw Error(`Default value must be a scalar, saw:
        ${i.shape}`);let o=a.readSync(n.dataId),l=a.readSync(r.dataId),u=a.readSync(s.dataId),h=a.readSync(i.dataId)[0],[d,p,c,f,m]=(0,hu.sB)(o,n.shape,n.dtype,l,r.dtype,u,h);return[a.makeTensorInfo(p,n.dtype,d),a.makeTensorInfo([p[0]],r.dtype,c),a.makeTensorInfo([f.length],"bool",new Uint8Array(f.map(e=>Number(e)))),a.makeTensorInfo([m.length],n.dtype,new Int32Array(m))]}},mt={kernelName:f.BoJ,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{inputIndices:n,inputShape:r,newShape:s}=t;if(2!==n.shape.length)throw Error(`Input indices should be a matrix but received shape ${n.shape}`);if(1!==r.shape.length)throw Error(`Input shape should be a vector but received shape ${r.shape}`);if(1!==s.shape.length)throw Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(a.readSync(r.dataId)),o=a.readSync(n.dataId),l=Array.from(a.readSync(s.dataId)),[u,h,d]=(0,hu.vo)(o,n.shape,n.dtype,i,l);return[a.makeTensorInfo(h,n.dtype,u),a.makeTensorInfo([d.length],s.dtype,new Int32Array(d))]}},ma={kernelName:f.L6G,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{data:n,indices:r,segmentIds:s}=t;if(n.shape.length<1)throw Error("Data should be at least 1 dimensional but received scalar");if(1!==r.shape.length)throw Error(`Indices should be a vector but received shape
              ${r.shape}`);if(1!==s.shape.length)throw Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=a.readSync(n.dataId),o=a.readSync(r.dataId),l=a.readSync(s.dataId),[u,h]=(0,hu.zN)(i,n.shape,n.dtype,o,l,!0);return a.makeTensorInfo(h,n.dtype,u)}},mn={kernelName:f.DvZ,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a}=e,{data:n,indices:r,segmentIds:s}=t;if(n.shape.length<1)throw Error("Data should be at least 1 dimensional but received scalar");if(1!==r.shape.length)throw Error(`Indices should be a vector but received shape
             ${r.shape}`);if(1!==s.shape.length)throw Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=a.readSync(n.dataId),o=a.readSync(r.dataId),l=a.readSync(s.dataId),[u,h]=(0,hu.zN)(i,n.shape,n.dtype,o,l);return a.makeTensorInfo(h,n.dtype,u)}},mr={kernelName:f.jgd,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{sparseIndices:r,sparseValues:s,defaultValue:i}=t,{outputShape:o}=n,{sliceRank:l,numUpdates:u,sliceSize:h,strides:d,outputSize:p}=f.C0T.calculateShapes(s,r,o);if("string"===s.dtype){let e=a.bufferSync(r),t=a.bufferSync(s),n=f.ZSL.decodeString(a.readSync(i.dataId)[0]),c=(0,hu.fC)(e,t,o,p,h,u,l,d,n,!1);return a.makeTensorInfo(o,c.dtype,c.values)}let c=new fG(u,l,r.shape.length,s.shape.length,d,[p,1],!1),m=a.runWebGLProgram(c,[s,r,i],s.dtype),g=hf({inputs:{x:m},backend:a,attrs:{shape:o}});return a.disposeIntermediateTensorInfo(m),g}},ms={kernelName:f.Blb,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{numOrSizeSplits:s,axis:i}=n,o=f.ZSL.parseAxisParam(i,r.shape)[0],l=f.C0T.prepareSplitSize(r,s,o),u=Array(r.shape.length).fill(0),h=r.shape.slice();return l.map(e=>{let t=[...h];t[o]=e;let n=du({inputs:{x:r},backend:a,attrs:{begin:u,size:t}});return u[o]+=e,n})}},mi="return sqrt(x);",mo=hr({opSnippet:mi,packedOpSnippet:mi,cpuKernelImpl:hu.LF}),ml={kernelName:f.dFH,backendName:"webgl",kernelFunc:mo},mu=hr({opSnippet:"return x * x;"}),mh={kernelName:f.M6A,backendName:"webgl",kernelFunc:mu},md="return (a - b) * (a - b);",mp=hs({opSnippet:md,packedOpSnippet:md}),mc={kernelName:f.Ddj,backendName:"webgl",kernelFunc:mp},mf={kernelName:f.GZp,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t;if("string"!==r.dtype)throw Error("Input must be of datatype string");let s=a.readSync(r.dataId),i=f.C0T.fromUint8ToStringArray(s),o=(0,hu.yZ)(i,"string",n);return a.makeTensorInfo(r.shape,"string",o)}},mm={kernelName:f.pnw,backendName:"webgl",kernelFunc:function({inputs:e,attrs:t,backend:a}){let{x:n}=e,r=ht.dR+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new ht.hE(n.shape,r);return a.runWebGLProgram(s,[n],n.dtype)}};class mg{constructor(e,t,a){this.variableNames=["x"],this.outputShape=a;const n=a.length,r=(0,uJ.bf)(a.length),s=(0,uJ.bf)(a.length);let i="";if(1===n)i="coords * strides + begin";else{let e=0;i=a.map((t,n)=>(e++,1===a.length?`coords * strides[${n}] + begin[${n}]`:`coords[${e-1}] * strides[${n}] + begin[${n}]`)).join(",")}this.userCode=`
      ${r} begin = ${r}(${e});
      ${r} strides = ${r}(${t});

      void main() {
        ${s} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}}let mx={kernelName:f.UcO,backendName:"webgl",kernelFunc:function(e){let t,{inputs:a,backend:n,attrs:r}=e,{x:s}=a,{begin:i,end:o,strides:l,beginMask:u,endMask:h,ellipsisMask:d,newAxisMask:p,shrinkAxisMask:c}=r,{finalShapeSparse:m,finalShape:g,isIdentity:x,sliceDim0:b,isSimpleSlice:y,begin:v,end:C,strides:w}=f.Kro.sliceInfo(s.shape,i,o,l,u,h,d,p,c);if(x)t=hf({inputs:{x:s},backend:n,attrs:{shape:g}});else if(b||y){f.ZSL.assert(s.shape.length>=1,()=>`Input must have rank at least 1, got: ${s.shape.length}`);let e=f.Kro.computeOutShape(v,C,w),a=du({inputs:{x:s},backend:n,attrs:{begin:v,size:e}});t=hf({inputs:{x:a},backend:n,attrs:{shape:g}}),n.disposeIntermediateTensorInfo(a)}else if(n.shouldExecuteOnCPU([s])){let e=n.readSync(s.dataId),a=(0,f.ra8)(s.shape,s.dtype,e),r=(0,hu.cy)(m,a,w,v);t=n.makeTensorInfo(g,s.dtype,r.values)}else{let e=new mg(v,w,m);t=n.runWebGLProgram(e,[s],s.dtype)}let I=hf({inputs:{x:t},backend:n,attrs:{shape:g}});return n.disposeIntermediateTensorInfo(t),I}},mb={kernelName:f.YAb,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{separator:r,nGramWidths:s,leftPad:i,rightPad:o,padWidth:l,preserveShortSequences:u}=n,{data:h,dataSplits:d}=t,p=a.readSync(h.dataId),c=a.readSync(d.dataId),[f,m]=(0,hu.UC)(p,c,r,s,i,o,l,u);return[a.makeTensorInfo([f.length],"string",f),a.makeTensorInfo(d.shape,"int32",m)]}},my={kernelName:f.iW0,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{skipEmpty:r}=n,{input:s,delimiter:i}=t;if("string"!==s.dtype)throw Error("Input must be of datatype string");if(1!==s.shape.length)throw Error(`Input must be a vector, got shape: ${s.shape}`);if(0!==i.shape.length)throw Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let o=a.readSync(s.dataId),l=a.readSync(i.dataId)[0],[u,h,d]=(0,hu.S6)(o,l,r),p=h.length;return[a.makeTensorInfo([p,2],"int32",u),a.makeTensorInfo([p],"string",h),a.makeTensorInfo([2],"int32",new Int32Array(d))]}},mv={kernelName:f.$jE,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{numBuckets:r}=n,{input:s}=t;if("string"!==s.dtype)throw Error("Input must be of datatype string");if(r<=0)throw Error("Number of buckets must be at least 1");let i=a.readSync(s.dataId),o=(0,hu.fW)(i,r);return a.makeTensorInfo(s.shape,"int32",o)}},mC=hr({opSnippet:"return tan(x);"}),mw={kernelName:f.oFs,backendName:"webgl",kernelFunc:mC},mI=hr({opSnippet:`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`}),mS={kernelName:f.iuW,backendName:"webgl",kernelFunc:mI},mk={kernelName:f.X4r,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{tensor:r,indices:s,updates:i}=t,{}=n,{sliceRank:o,numUpdates:l,sliceSize:u,strides:h,outputSize:d}=f.C0T.calculateShapes(i,s,r.shape),p=[d/u,u];if(0===d)return a.makeTensorInfo(r.shape,s.dtype);let c=hf({inputs:{x:s},backend:a,attrs:{shape:[l,o]}}),m=hf({inputs:{x:i},backend:a,attrs:{shape:[l,u]}}),g=hf({inputs:{x:r},backend:a,attrs:{shape:p}}),x=new fG(l,o,c.shape.length,m.shape.length,h,p,!1,!0),b=a.runWebGLProgram(x,[m,c,g],g.dtype),y=hf({inputs:{x:b},backend:a,attrs:{shape:r.shape}});return a.disposeIntermediateTensorInfo(c),a.disposeIntermediateTensorInfo(m),a.disposeIntermediateTensorInfo(g),a.disposeIntermediateTensorInfo(b),y}};class mN{constructor(e,t){this.variableNames=["A"];const a=Array(e.length);for(let n=0;n<a.length;n++)a[n]=e[n]*t[n];this.outputShape=a,this.rank=a.length;const n=(0,uJ.bf)(this.rank),r=function(e){let t=e.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(1===t)return`imod(resRC, ${e[0]})`;let a=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[];for(let t=0;t<e.length;t++)n.push(`imod(${a[t]}, ${e[t]})`);return n.join()}(e);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${r}));
      }
    `}}function mT(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{reps:s}=n;if("string"===r.dtype||r.shape.length>5){let e=a.readSync(r.dataId),t="string"===r.dtype?e.map(e=>f.ZSL.decodeString(e)):e,n=(0,f.ra8)(r.shape,r.dtype,t),i=(0,hu.$O)(n,s);return a.makeTensorInfo(i.shape,i.dtype,i.values)}let i=new mN(r.shape,s);return a.runWebGLProgram(i,[r],r.dtype)}let m$={kernelName:f.FAs,backendName:"webgl",kernelFunc:mT};class mE{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}}class mF{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}}function mA(e,t){null!==t&&e.disposeIntermediateTensorInfo(t)}function mR(e){let t=1;for(;t<e;)t*=2;return t}let mD={kernelName:f.TBb,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r}=t,{k:s,sorted:i}=n,o=(0,f._K2)().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=(0,f._K2)().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),u=r.shape,h=u[u.length-1];if(a.shouldExecuteOnCPU([r])||h<o||s>l){let e=a.readSync(r.dataId),[t,n]=(0,hu.xt)(e,u,r.dtype,s,i);return[a.makeTensorInfo(t.shape,t.dtype,t.values),a.makeTensorInfo(n.shape,n.dtype,n.values)]}if(0===s)return u[u.length-1]=0,[a.makeTensorInfo(u,r.dtype,[]),a.makeTensorInfo(u,"int32",[])];if(1===h)return[r,pz({attrs:{shape:u,dtype:"int32",value:0},backend:a})];let d=a.texData.get(r.dataId),p=null!==d&&d.isPacked,c=p?a.unpackTensor(r):r,m=f.ZSL.sizeFromShape(u)/h,g=hf({inputs:{x:c},attrs:{shape:[m,h]},backend:a});p&&mA(a,c);let x=mR(s),b=mR(h),y=null,v=()=>null===y?[g,g]:[g,y],C=(e,t,n)=>{let r=v(),s=new mE(n),i=[[h],[+(null===y)],[-1/0],[e],[t]],o=y;y=a.runWebGLProgram(s,r,"int32",i),mA(a,o)};for(let e=1;e<x;e*=2){let t=2*e;for(let a=e;a>=1;a/=2)C(t,a,[m,b])}for(let e=b;e>x;e/=2){let t=v(),n=new mF([m,e/2]),r=[[h],[+(null===y)],[x]],s=y;y=a.runWebGLProgram(n,t,"int32",r),mA(a,s);let i=x/2,o=2*i;for(let e=i;e>=1;e/=2)C(o,e,y.shape)}let w=y;y=du({inputs:{x:y},backend:a,attrs:{begin:0,size:[m,s]}}),mA(a,w);let I=p4({inputs:{x:g,indices:y},backend:a,attrs:{axis:1,batchDims:1}});mA(a,g);let S=u.slice(0,-1);S.push(s),w=y,y=hf({inputs:{x:y},attrs:{shape:S},backend:a}),mA(a,w);let k=I;return I=hf({inputs:{x:I},attrs:{shape:S},backend:a}),mA(a,k),[I,y]}};class mL{constructor(e,t,a,n,r,s){let i;switch(this.variableNames=["Image","Transforms"],this.outputShape=s,n){case"constant":default:i=1;break;case"reflect":i=2;break;case"wrap":i=3;break;case"nearest":i=4}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${i} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${i} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${i} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${r});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${r});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${"nearest"===a?1:2} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}}let mO={kernelName:f.dLy,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{image:r,transforms:s}=t,{interpolation:i,fillMode:o,fillValue:l,outputShape:u}=n,[h,d,p,c]=r.shape,[f,m]=null!=u?u:[d,p],g=new mL(d,p,i,o,l,[h,f,m,c]);return a.runWebGLProgram(g,[r,s],"float32")}},m_={kernelName:f.EwU,backendName:"webgl",kernelFunc:function(e){let{inputs:t,attrs:a,backend:n}=e,{axis:r}=a,{x:s}=t;(0,uU.assertNotComplex)(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=n.readSync(s.dataId),{outputValues:o,outputShape:l,indices:u}=(0,hu.M_)(i,r,s.shape,s.dtype);return[n.makeTensorInfo(l,s.dtype,o),n.makeTensorInfo([u.length],"int32",u)]}},mP={kernelName:f.dXR,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{value:r}=t,{axis:s}=n;s<0&&(s+=r.shape.length);let i=r.shape.length,o=r.shape[s],l=Array(i-1),u=0;for(let e=0;e<i;e++)e!==s&&(l[u++]=r.shape[e]);let h=[],d=Array(i).fill(0),p=r.shape.slice();p[s]=1;let c=Array(o);for(let e=0;e<c.length;e++){d[s]=e;let t=du({inputs:{x:r},backend:a,attrs:{begin:d,size:p}}),n=hf({inputs:{x:t},backend:a,attrs:{shape:l}});c[e]=n,h.push(t)}return h.forEach(e=>a.disposeIntermediateTensorInfo(e)),c}};class mM{constructor(e,t){this.variableNames=["x","segmentIds"];const a=e.windowSize,n=e.batchSize,r=e.inSize,s=e.numSegments,i=s*Math.ceil(r/a);this.outputShape=[n,i];const o=4*Math.floor(a/4),l=a%4,u=`
        sumValue += dot(values, segFilter);
    `;let h="";r%a>0&&(h=`
        if (inIdx < 0 || inIdx >= ${r}) {
          return initializationValue;
        }
      `);let d="";r%a>0&&(d=`
        if (inIdx < 0 || inIdx >= ${r}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = 0.0;

      float getValue(int batch, int inIdx) {
        ${h}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${s})) * float(${a}));
        int currentSeg = int(mod(float(outIdx), float(${s})));

        float sumValue = 0.0;

        for (int i = 0; i < ${o}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${u}
        }

        int inIdx = inOffset + ${o};
        if (${1===l}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${u}
        } else if (${2===l}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${u}
        } else if (${3===l}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${u}
        }
        setOutput(sumValue);
      }
    `}}for(let e of[hT,hE,hA,hD,h_,hz,hW,hB,hZ,hQ,hK,hX,hJ,h0,h2,h5,h8,h7,de,dt,dr,dd,dp,dm,dg,dC,dS,dT,u4,dF,dP,dQ,dq,dY,d0,d1,d2,d4,d8,d6,pn,pr,ps,po,ph,pc,pf,pg,pb,py,pC,pI,pk,pT,pE,pA,pL,pP,pW,pV,pZ,pH,pq,pY,p0,p2,p5,p9,p7,u2,ce,dO,ca,cr,ci,u9,cl,ch,cd,cc,cm,cx,cy,cC,cS,cN,c$,cF,cA,cR,cO,c_,cP,cM,cz,cB,cG,cQ,c1,hp,c4,c8,c6,fe,db,fa,fs,fi,fh,fp,he,fc,ff,fm,fg,fb,dv,cj,fv,fw,fS,hm,fT,fE,fR,fL,fP,fz,fB,fU,fQ,fK,fX,fJ,f0,f2,f4,f8,dh,c0,f6,f7,me,mt,ma,mn,mr,ms,ml,mh,mc,mf,mm,mx,mb,my,mv,cJ,hI,mw,mS,mk,m$,mD,mO,hk,m_,mP,{kernelName:f.pPe,backendName:"webgl",kernelFunc:function(e){let{inputs:t,backend:a,attrs:n}=e,{x:r,segmentIds:s}=t,{numSegments:i}=n,o=r.shape.length,l=[],u=0,h=f.C0T.getAxesPermutation([u],o),d=r;null!=h&&(d=hS({inputs:{x:r},backend:a,attrs:{perm:h}}),l.push(d),u=f.C0T.getInnerMostAxes(1,o)[0]);let p=f.C0T.segment_util.computeOutShape(d.shape,u,i),c=f.ZSL.sizeFromShape([d.shape[u]]),m=hf({inputs:{x:d},backend:a,attrs:{shape:[-1,c]}});l.push(m);let g=(0,f.chL)(r.dtype),x=(e,t,n,r,s)=>{let i=e.shape[0],o=e.shape[1],u=f.C0T.segment_util.segOpComputeOptimalWindowSize(o,s),h=new mM({windowSize:u,inSize:o,batchSize:i,numSegments:s},t),d=a.compileAndRun(h,[e,n],r);if(l.push(d),d.shape[1]===s)return d;let p=fx({backend:a,attrs:{start:0,stop:s,step:1,dtype:"float32"}}),c=mT({inputs:{x:p},backend:a,attrs:{reps:[o/u]}});return l.push(p),l.push(c),x(d,t,c,r,s)},b=hf({inputs:{x:x(m,"unsortedSegmentSum",s,g,i)},backend:a,attrs:{shape:p}}),y=b;return null!=h&&(l.push(b),y=hS({inputs:{x:y},backend:a,attrs:{perm:f.C0T.getUndoAxesPermutation(h)}})),l.forEach(e=>a.disposeIntermediateTensorInfo(e)),y}},fr])(0,f.tAK)(e);let mz={"tfjs-core":f.bgA,"tfjs-backend-cpu":sv,"tfjs-backend-webgl":uB,"tfjs-data":sm,"tfjs-layers":ry.r,"tfjs-converter":rv.uW,tfjs:"4.22.0"}},87306:(e,t,a)=>{a.d(t,{Qu:()=>u,UB:()=>o,nV:()=>l});var n=a(71411),r=a(63222),s=a(15029),i=a(23710);class o extends s.Wd{constructor(e){super(e),this.supportsMasking=!0,this.stddev=e.stddev}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={stddev:this.stddev};return Object.assign(t,e),t}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,i.un)(e),s=()=>(0,n.WQq)(r.FE(a.shape,0,this.stddev),a);return r.Ls(s,()=>a,t.training||!1)})}}o.className="GaussianNoise",n.JFn.registerClass(o);class l extends s.Wd{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,i.un)(e);if(this.rate>0&&this.rate<1){let e=()=>{let e=Math.sqrt(this.rate/(1-this.rate));return(0,n.lKK)(a,r.FE(a.shape,1,e))};return r.Ls(e,()=>a,t.training||!1)}return a})}}l.className="GaussianDropout",n.JFn.registerClass(l);class u extends s.Wd{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate,this.noiseShape=e.noiseShape}_getNoiseShape(e){return this.noiseShape||(0,i.un)(e).shape}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return(0,n.DZQ)(()=>{if(this.rate<1&&this.rate>0){let a=this._getNoiseShape(e),s=()=>{let t=(0,i.un)(e),s=(0,n.DQN)((0,n.YeY)(a),this.rate);s=r.wg(s,"float32");let o=((1-this.rate)*(1+3.09091329228798*this.rate))**-.5,l=-(-1.7580993408473766*o)*this.rate,u=(0,n.WQq)((0,n.lKK)(t,s),(0,n.lKK)((0,n.WQq)(s,-1),-1.7580993408473766));return(0,n.WQq)((0,n.lKK)(u,o),l)};return r.Ls(s,()=>(0,i.un)(e),t.training||!1)}return e})}}u.className="AlphaDropout",n.JFn.registerClass(u)},88040:(e,t,a)=>{a.d(t,{BC:()=>p,IU:()=>d,Kx:()=>u,Uc:()=>c,tB:()=>l,uM:()=>i,uU:()=>o});var n=a(67159),r=a(39278);let s=new Map;function i(e){(0,r.E6)(n.To,"DataFormat",e)}function o(e){(0,r.E6)(n.ft,"InterpolationFormat",e)}function l(e){(0,r.E6)(n.EY,"PaddingMode",e)}function u(e){(0,r.E6)(n.bb,"PoolMode",e)}let h=[];function d(e,t){h.push(e);try{let e=t();return h.pop(),e}catch(e){throw h.pop(),e}}function p(e){if(!m(e))throw Error("Not a valid tensor name: '"+e+"'");return(0===h.length?"":h.join("/")+"/")+e}function c(e){if(!m(e))throw Error("Not a valid tensor name: '"+e+"'");s.has(e)||s.set(e,0);let t=s.get(e);if(s.set(e,s.get(e)+1),!(t>0))return e;{let a=`${e}_${t}`;return s.set(a,1),a}}let f=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function m(e){return!!e.match(f)}},90584:(e,t,a)=>{a.d(t,{M5:()=>i,tP:()=>s,zO:()=>r});var n=a(71411);function r(e,t){var a="classWeight";let n=t.length;if(null==e||Array.isArray(e)&&0===e.length)return t.map(e=>null);if(1===n)if(Array.isArray(e)&&1===e.length)return e;else if("object"==typeof e&&t[0]in e)return[e[t[0]]];else return[e];if(Array.isArray(e)){if(e.length!==n)throw Error(`Provided ${a} is an array of ${e.length} element(s), but the model has ${n} outputs. Make sure a set of weights is provided for each model output.`);return e}if("object"==typeof e&&Object.keys(e).length>0&&"object"==typeof e[Object.keys(e)[0]]){let a=[];return t.forEach(t=>{t in e?a.push(e[t]):a.push(null)}),a}throw Error(`The model has multiple (${n}) outputs, so ${a} must be either an array with ${n} elements or an object with ${t} keys. Provided ${a} not understood: ${JSON.stringify(e)}`)}async function s(e,t,a,r){if(null!=t||null!=r)throw Error("Support sampleWeight is not implemented yet");if(null==a)return null;{let t=(0,n.DZQ)(()=>{if(1===e.shape.length)return(0,n.o8B)(e);if(2===e.shape.length)if(e.shape[1]>1)return(0,n.FLi)(e,1);else if(1===e.shape[1])return(0,n.tQQ)(e,[e.shape[0]]);else throw Error(`Encountered unexpected last-dimension size (${e.shape[1]}) during handling of class weights. The size is expected to be >= 1.`);throw Error(`Unexpected rank of target (y) tensor (${e.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),r=Array.from(await t.data());(0,n.ASo)(t);let s=[];return r.forEach(e=>{if(null==a[e])throw Error(`classWeight must contain all classes in the training data. The class ${e} exists in the data but not in classWeight`);s.push(a[e])}),(0,n.tGX)(s,"float32")}}function i(e,t){return(0,n.lKK)(e,t)}},91138:(e,t,a)=>{a.d(t,{EH:()=>i,Qp:()=>s,bu:()=>r,l7:()=>n,pf:()=>o});class n extends Error{constructor(e){super(e),Object.setPrototypeOf(this,n.prototype)}}class r extends Error{constructor(e){super(e),Object.setPrototypeOf(this,r.prototype)}}class s extends Error{constructor(e){super(e),Object.setPrototypeOf(this,s.prototype)}}class i extends Error{constructor(e){super(e),Object.setPrototypeOf(this,i.prototype)}}class o extends Error{constructor(e){super(e),Object.setPrototypeOf(this,o.prototype)}}},93712:(e,t,a)=>{a.d(t,{Yl:()=>n});function n(e,t,a=!1){if(null==e||"object"!=typeof e||Object.getPrototypeOf(e)!==Object.prototype||!function e(t){if(null===t)return!0;if("object"==typeof t)if(Object.getPrototypeOf(t)===Object.prototype){for(let a of Object.keys(t))if("string"!=typeof a||!e(t[a]))return!1;return!0}else{if(!Array.isArray(t))return!1;for(let a of t)if(!e(a))return!1;return!0}{let e=typeof t;return"string"===e||"number"===e||"boolean"===e}}(e))throw Error("User-defined metadata is expected to be a JSON object, but is not.");if(a){let a=JSON.stringify(e);a.length>1048576&&console.warn(`User-defined metadata of model "${t}" is too large in size (length=${a.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= 1048576.`)}}},94457:(e,t,a)=>{a.d(t,{u:()=>u});var n=a(71411),r=a(23710),s=a(15029),i=a(63222);let{resizeBilinear:o,cropAndResize:l}=n.Slp;class u extends s.Wd{constructor(e){super(e),this.height=e.height,this.width=e.width}centerCrop(e,t,a,s,o,u,h,d){return(0,n.DZQ)(()=>{let p,c=!1,f=[t/u,a/h,(s+t)/u,(o+a)/h],m=[];3===e.rank?(c=!0,p=(0,n.t$z)([e])):p=e;for(let e=0;e<p.shape[0];e++)m.push(f);let g=l(p,(0,n.OEK)(m,[m.length,4]),(0,n.y17)(0,m.length,1,"int32"),[s,o],"nearest");return c?i.wg((0,r.un)((0,n.K$i)(g)),d):i.wg(g,d)})}upsize(e,t,a,r){return(0,n.DZQ)(()=>{let n=o(e,[t,a]);return i.wg(n,r)})}call(e,t){return(0,n.DZQ)(()=>{let t=(0,r.un)(e),a=t.dtype,n=t.shape,s=n[n.length-3],i=n[n.length-2],o=0;s!==this.height&&(o=Math.floor((s-this.height)/2));let l=0;return(i!==this.width&&0===(l=Math.floor((i-this.width)/2))&&(l=1),o>=0&&l>=0)?this.centerCrop(t,o,l,this.height,this.width,s,i,a):this.upsize(e,this.height,this.width,a)})}getConfig(){let e={height:this.height,width:this.width};return Object.assign(e,super.getConfig()),e}computeOutputShape(e){let t=(e=(0,r.U$)(e)).length-3,a=e.length-2;return e[t]=this.height,e[a]=this.width,e}}u.className="CenterCrop",n.JFn.registerClass(u)},94867:(e,t,a)=>{a.d(t,{BB:()=>i,EX:()=>d,EZ:()=>m,GM:()=>p,NO:()=>c,PM:()=>f,Qn:()=>h,j:()=>l,tT:()=>o});var n,r,s,i,o,l,u=a(71411);function h(e,t){return[t,e]}function d(e,t){return e*t}function p(e){let t=Math.ceil(u.ZSL.sizeFromShape(e)/4);return u.ZSL.sizeToSquarishShape(t)}function c(e,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(e/2))]}function f(e,t){let[a,n]=c(e,t);return a*n*4}function m(e,t){let a,n,r,s,i,o,l,h,d,p;return 2===(0,u._K2)().getNumber("WEBGL_VERSION")?(a=e.R32F,n=e.R16F,r=e.RGBA16F,s=e.RGBA32F,i=e.RED,l=4,h=1,d=e.HALF_FLOAT,p=e.FLOAT,o=e.RGBA8):(a=e.RGBA,n=e.RGBA,r=e.RGBA,s=e.RGBA,i=e.RGBA,l=4,h=4,d=null!=t?t.HALF_FLOAT_OES:null,p=e.FLOAT,o=e.RGBA),{internalFormatFloat:a,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:r,internalFormatPackedFloat:s,textureFormatFloat:i,downloadTextureFormat:o,downloadUnpackNumChannels:l,defaultNumChannels:h,textureTypeHalfFloat:d,textureTypeFloat:p}}(n=i||(i={}))[n.DENSE=0]="DENSE",n[n.SHARED_BATCH=1]="SHARED_BATCH",(r=o||(o={}))[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD",(s=l||(l={}))[s.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",s[s.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",s[s.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",s[s.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",s[s.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"},95415:(e,t,a)=>{a.d(t,{Gx:()=>g,O0:()=>f,U3:()=>c});var n=a(71411),r=a(30185),s=a(56330),i=a(15029),o=a(71206),l=a(91138),u=a(9456),h=a(39278),d=a(53959),p=a(23710);async function c(e,t){"modelTopology"in e||(e={modelTopology:e});let a=e.modelTopology;null!=a.model_config&&(a=a.model_config);let r=(0,d.w)(a),s=(0,u.i)(r,t);if(null!=e.weightsManifest){let t=await n.io.loadWeights(e.weightsManifest,e.pathPrefix,s.weights.map(e=>e.originalName)),a={};for(let e of s.weights)a[e.originalName]=t[e.originalName];s.loadWeights(a),(0,n.ASo)(t)}return s}async function f(e,t){if(null==t&&(t={}),"string"==typeof e){let a=n.io.getLoadHandlers(e,t);if(0===a.length)a.push(n.io.browserHTTPRequest(e,t));else if(a.length>1)throw new l.Qp(`Found more than one (${a.length}) load handlers for URL '${e}'`);e=a[0]}return m(e,void 0,t)}async function m(e,t,a){if(null==a&&(a={}),null==e.load)throw new l.Qp("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let r=await e.load(),s=r.modelTopology;null!=s.model_config&&(s=s.model_config);let i=null==a.strict||a.strict,o=null!=r.weightData&&null!=r.weightSpecs&&i,h=(0,u.i)((0,d.w)(s),t,o),p=r.trainingConfig;if(null!=p&&h.loadTrainingConfig(p),null!=r.userDefinedMetadata&&h.setUserDefinedMetadata(r.userDefinedMetadata),null!=r.weightData){var c,f;let e,t,a;if(null==r.weightSpecs)throw new l.Qp("LayersModel artifacts contains weight data, but not weight specs. Therefore loading of weights cannot proceed.");let{modelWeights:s,optimizerWeights:o}=(c=r.weightData,f=r.weightSpecs,e=n.io.decodeWeights(c,f),t={},a=[],f.forEach(n=>{"optimizer"===n.group?a.push({name:n.name,tensor:e[n.name]}):t[n.name]=e[n.name]}),{modelWeights:t,optimizerWeights:a});h.loadWeights(s,i),null!=h.optimizer&&o.length>0&&await h.optimizer.setWeights(o),(0,n.ASo)(s),(0,n.ASo)(o.map(e=>e.tensor))}return h}class g extends o.Gw{constructor(e){if(super({inputs:[],outputs:[]}),e=e||{},this.trainable=!0,this.built=!1,this.name=null!=e.name?e.name:(0,r.v)("sequential_"),null!=e.layers)for(const t of e.layers)this.add(t)}checkShape(e){if(e.inboundNodes[0].outputTensors[0].shape.some(e=>e<0))throw new l.Qp(`Negative dimension size caused by adding layer ${e.name} with input shape [${e.inboundNodes[0].inputTensors[0].shape}]`)}add(e){let t,a=e instanceof g||e instanceof o.Gw;if(a){if(1!==(t=e).outputs.length)throw new l.Qp("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");if(1!==t.inputs.length)throw new l.Qp("All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.")}if(0===this.outputs.length){if(0===e.inboundNodes.length){if(null==e.batchInputShape)throw new l.Qp("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");let t=(0,s.p)({batchShape:e.batchInputShape,dtype:e.dtype,name:e.name+"_input"});e.apply(t)}if(a)this.outputs=t.outputs,this.inputs=t.inputs;else{if(1!==e.inboundNodes.length)throw new l.Qp(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${e.name} which has ${e.inboundNodes.length} pre-existing inbound connections.`);if(1!==e.inboundNodes[0].outputTensors.length)throw new l.Qp("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(e),this.outputs=[e.inboundNodes[0].outputTensors[0]],this.inputs=(0,i.X6)(this.outputs[0])}this.inboundNodes=[],new i.bP({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:h.fD(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(e=>e.shape),outputShapes:this.outputs[0].shape})}else{let t=e.apply(this.outputs[0]);if(Array.isArray(t))throw TypeError("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(e),this.outputs=[t],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(e),this.built=!1}pop(){if(0===this.layers.length)throw TypeError("There are no layers in the model.");if(this.layers.pop(),0===this.layers.length)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{let e=this.layers.length-1;this.layers[e].outboundNodes=[],this.outputs=[this.layers[e].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(e,t){return null==this.model&&this.build(),this.model.call(e,t)}build(e){if((0,p.U$)(e),0===this.inputs.length||0===this.outputs.length)throw TypeError("Sequential model cannot be built: model is empty. Add some layers first.");this.model=new o.Gw({inputs:this.inputs,outputs:this.outputs[0],name:this.name+"_model"}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(e,t,a=console.log){this.built||this.build(),super.summary(e,t,a)}setWeights(e){null==this.model&&this.build(),this.model.setWeights(e)}evaluate(e,t,a={}){if(!this.built)throw new l.bu("The model needs to be compiled before being used.");return this.model.evaluate(e,t,a)}async evaluateDataset(e,t){if(!this.built)throw new l.bu("The model needs to be compiled before being used.");return this.model.evaluateDataset(e,t)}predict(e,t={}){return null==this.model&&this.build(),this.model.predict(e,t)}predictOnBatch(e){return null==this.model&&this.build(),this.model.predictOnBatch(e)}compile(e){this.build(),this.model.compile(e),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return null==this.model?void 0:this.model.optimizer}set optimizer(e){this.model.optimizer=e}async fit(e,t,a={}){if(!this.built)throw new l.bu("The model needs to be compiled before being used.");return this.model.fit(e,t,a)}async fitDataset(e,t){if(!this.built)throw new l.bu("The model needs to be compiled before being used.");return this.model.fitDataset(e,t)}async trainOnBatch(e,t){return this.model.trainOnBatch(e,t)}static fromConfig(e,t,a={},r=!1){let s,i={};if(t instanceof Array){if(null==t[0].className||"Merge"===t[0].className)throw new l.Qp("Legacy serialization format not supported yet.");s=t}else n.ZSL.assert(null!=t.layers,()=>"When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field."),s=t.layers,delete t.layers,i=t;let o=new e(i);if(!(o instanceof g))throw new l.EH(`Sequential.fromConfig called on non-Sequential input: ${o}`);for(let e of s){let t,a=(0,u.i)(e,t,r);r&&a.setFastWeightInitDuringBuild(!0),o.add(a)}return o}set stopTraining(e){if(null==this.model)throw new l.Qp("Cannot set the stopTraining property of a sequential model before it is compiled.");this.model.stopTraining=e}get stopTraining(){if(null==this.model)throw new l.Qp("Cannot get the stopTraining property of a sequential model before it is compiled.");return this.model.stopTraining}getConfig(){let e=[];for(let t of this.layers){let a={};a.className=t.getClassName(),a.config=t.getConfig(),e.push(a)}return{name:this.name,layers:e}}}g.className="Sequential",n.JFn.registerClass(g)},96276:(e,t,a)=>{a.d(t,{O0:()=>i.O0,ZS:()=>h,ge:()=>o,hF:()=>u,il:()=>l});var n=a(65899),r=a(56330),s=a(71206),i=a(95415);function o(e){return new s.Gw(e)}function l(e){return new i.Gx(e)}function u(e){return(0,r.p)(e)}function h(e,t){n.t6.registerCallbackConstructor(e,t)}},99183:(e,t,a)=>{a.d(t,{C2:()=>f,FA:()=>x,JW:()=>y,L:()=>w,R2:()=>v,XO:()=>m,Yv:()=>g,tg:()=>C,xq:()=>b});var n=a(71411),r=a(37058),s=a(63222),i=a(70540),o=a(15029),l=a(91138),u=a(60699),h=a(50768),d=a(39278),p=a(52039),c=a(23710);class f extends o.Wd{constructor(e){super(e),this.rate=Math.max(Math.min(e.rate,1),0),this.noiseShape=e.noiseShape,this.seed=e.seed,this.supportsMasking=!0}getNoiseShape(e){if(null==this.noiseShape)return this.noiseShape;let t=e.shape,a=[];for(let e=0;e<this.noiseShape.length;++e)a.push(null==this.noiseShape[e]?t[e]:this.noiseShape[e]);return a}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,c.un)(e);if(0<this.rate&&this.rate<1){let e=null!=t.training&&t.training,n=this.getNoiseShape(a);return s.Ls(()=>s.EZ(a,this.rate,n,this.seed),()=>a,e)}return e})}getConfig(){let e={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed};return Object.assign(e,super.getConfig()),e}dispose(){return super.dispose()}}f.className="Dropout",n.JFn.registerClass(f);class m extends f{constructor(e){super(e),this.inputSpec=[{ndim:3}]}getNoiseShape(e){let t=e.shape;return[t[0],1,t[2]]}}m.className="SpatialDropout1D",n.JFn.registerClass(m);class g extends o.Wd{constructor(e){if(super(e),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",null==e.batchInputShape&&null==e.inputShape&&null!=e.inputDim){let t=null;null!=e.batchSize&&(t=e.batchSize),this.batchInputShape=[t,e.inputDim]}this.units=e.units,(0,d.oo)(this.units,"units"),this.activation=(0,r.b_)(e.activation),null!=e.useBias&&(this.useBias=e.useBias),this.kernelInitializer=(0,u.Fe)(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=(0,u.Fe)(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=(0,i.YZ)(e.kernelConstraint),this.biasConstraint=(0,i.YZ)(e.biasConstraint),this.kernelRegularizer=(0,h.Bm)(e.kernelRegularizer),this.biasRegularizer=(0,h.Bm)(e.biasRegularizer),this.activityRegularizer=(0,h.Bm)(e.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(e){let t=(e=(0,c.U$)(e))[e.length-1];null==this.kernel&&(this.kernel=this.addWeight("kernel",[t,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:t}}],this.built=!0}computeOutputShape(e){let t=(e=(0,c.U$)(e)).slice();return t[t.length-1]=this.units,t}call(e,t){return(0,n.DZQ)(()=>{let a;this.invokeCallHook(e,t);let n=(0,c.un)(e),r=(0,d.Cd)(this.activation.getClassName());return null!=r?a=s.Om(n,this.kernel.read(),r,this.bias?this.bias.read():null):(a=s.Om(n,this.kernel.read()),null!=this.bias&&(a=s.ni(a,this.bias.read())),null!=this.activation&&(a=this.activation.apply(a))),a})}getConfig(){let e={units:this.units,activation:(0,r.Bu)(this.activation),useBias:this.useBias,kernelInitializer:(0,u.zo)(this.kernelInitializer),biasInitializer:(0,u.zo)(this.biasInitializer),kernelRegularizer:(0,h.R9)(this.kernelRegularizer),biasRegularizer:(0,h.R9)(this.biasRegularizer),activityRegularizer:(0,h.R9)(this.activityRegularizer),kernelConstraint:(0,i.uH)(this.kernelConstraint),biasConstraint:(0,i.uH)(this.biasConstraint)};return Object.assign(e,super.getConfig()),e}}g.className="Dense",n.JFn.registerClass(g);class x extends o.Wd{constructor(e){super(e=e||{}),this.inputSpec=[{minNDim:3}],this.dataFormat=e.dataFormat}computeOutputShape(e){for(let t of(e=(0,c.U$)(e)).slice(1))if(null==t)throw new l.Qp(`The shape of the input to "Flatten" is not fully defined (got ${e.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[e[0],(0,p.no)(e,1)]}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,c.un)(e);if("channelsFirst"===this.dataFormat&&a.rank>1){let e=[0];for(let t=2;t<a.rank;++t)e.push(t);e.push(1),a=(0,n.mgz)(a,e)}return s.PS(a)})}getConfig(){let e={};return null!=this.dataFormat&&(e.dataFormat=this.dataFormat),Object.assign(e,super.getConfig()),e}}x.className="Flatten",n.JFn.registerClass(x);class b extends o.Wd{constructor(e){super(e),this.supportsMasking=!0,this.activation=(0,r.b_)(e.activation)}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,c.un)(e);return this.activation.apply(a)})}getConfig(){let e={activation:(0,r.Bu)(this.activation)};return Object.assign(e,super.getConfig()),e}}b.className="Activation",n.JFn.registerClass(b);class y extends o.Wd{constructor(e){super(e),this.n=e.n,this.inputSpec=[{ndim:2}]}computeOutputShape(e){return[e[0],this.n,e[1]]}call(e,t){return(0,n.DZQ)(()=>(e=(0,c.un)(e),s.ux(e,this.n)))}getConfig(){let e={n:this.n};return Object.assign(e,super.getConfig()),e}}y.className="RepeatVector",n.JFn.registerClass(y);class v extends o.Wd{constructor(e){super(e),this.targetShape=e.targetShape;for(let e=0;e<this.targetShape.length;++e)this.isUnknown(this.targetShape[e])&&(this.targetShape[e]=null)}isUnknown(e){return e<0||null==e}fixUnknownDimension(e,t){let a="Total size of new array must be unchanged.",n=t.slice(),r=1,s=null;for(let e=0;e<n.length;++e){let t=n[e];if(this.isUnknown(t))if(null===s)s=e;else throw new l.Qp("Can only specifiy one unknown dimension.");else r*=t}let i=(0,p.no)(e);if(null!==s){if(0===r||i%r!=0)throw new l.Qp(a);n[s]=i/r}else if(i!==r)throw new l.Qp(a);return n}computeOutputShape(e){let t=!1;for(let a=0;a<e.length;++a)if(this.isUnknown(e[a])){t=!0;break}return t?e.slice(0,1).concat(this.targetShape):e.slice(0,1).concat(this.fixUnknownDimension(e.slice(1),this.targetShape))}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,c.un)(e),r=a.shape,s=r.slice(0,1).concat(this.fixUnknownDimension(r.slice(1),this.targetShape));return(0,n.tQQ)(a,s)})}getConfig(){let e={targetShape:this.targetShape};return Object.assign(e,super.getConfig()),e}}v.className="Reshape",n.JFn.registerClass(v);class C extends o.Wd{constructor(e){if(super(e),null==e.dims)throw Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(e.dims))throw Error(`Permute constructor requires \`dims\` to be an Array, but received ${e.dims} instead.`);const t=(0,p.y1)(1,e.dims.length+1);if(!n.ZSL.arraysEqual(e.dims.slice().sort(),t))throw Error("Invalid permutation `dims`: "+JSON.stringify(e.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=e.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new o.eO({ndim:this.dims.length+1})]}computeOutputShape(e){let t=(e=(0,c.U$)(e)).slice();return this.dims.forEach((a,n)=>{t[n+1]=e[a]}),t}call(e,t){return(0,n.mgz)((0,c.un)(e),this.dimsIncludingBatch)}getConfig(){let e={dims:this.dims};return Object.assign(e,super.getConfig()),e}}C.className="Permute",n.JFn.registerClass(C);class w extends o.Wd{constructor(e){super(null==e?{}:e),this.supportsMasking=!0,null!=e?this.maskValue=null==e.maskValue?0:e.maskValue:this.maskValue=0}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={maskValue:this.maskValue};return Object.assign(t,e),t}computeMask(e,t){let a=(0,c.un)(e);return(0,n.bzn)((0,n.Ec)(a,this.maskValue),-1)}call(e,t){return(0,n.DZQ)(()=>{this.invokeCallHook(e,t);let a=(0,c.un)(e),r=(0,n.bzn)((0,n.Ec)(a,this.maskValue),-1,!0);return(0,n.lKK)(a,(0,n.wgE)(r,a.dtype))})}}w.className="Masking",n.JFn.registerClass(w)}}]);