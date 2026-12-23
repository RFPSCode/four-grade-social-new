// ===== Blender 3D GLB Loader & Model Registry (Three.js r149 compatible) =====
const Models3D = (() => {
  const CHAR_MAP = {
    me: "me",
    wadan: "wadan",
    deng: "deng",
    ji: "ji",
    yan: "yan",
    li: "li",
    grandma: "grandma",
    farmer: "farmer",
    oldfarmer: "oldfarmer",
    pastor: "pastor",
    soup: "soup",
    bunun: "bunun",
    tao: "tao",
    keeper: "keeper",
    librarian: "librarian",
    paiwan: "paiwan",
    tsou: "tsou",
    temple: "temple",
    tribeman: "tribeman",
    churchlady: "churchlady",
    boatman: "boatman",
    cloth: "cloth",
    craft: "craft",
    basket: "basket",
    teacher: "teacher",
    teacher3: "teacher3",
    teacher5: "teacher5",
    rukai: "rukai",
    tangyuan: "tangyuan",
    nurse: "nurse",
    police: "police",
    monument: "monument",
    foreign: "foreign",
    vendor: "vendor",
    vendor5: "vendor5",
    shop: "vendor",
    kid: "kid",
  };
  const MON_MAP = {
    // Bosses
    statue: "statue",
    giant: "giant",
    beast: "beast",
    shadow: "shadow",
    ji: "ji_boss",
    // Small monsters & elites (all 16 + fog0 alias)
    fog0: "blamefog",
    blamefog: "blamefog",
    ashcrow: "ashcrow",
    muteowl: "muteowl",
    wallfog: "wallfog",
    crane: "crane",
    dozer: "dozer",
    noonfog: "noonfog",
    glaremoth: "glaremoth",
    sundial: "sundial",
    samefog: "samefog",
    dimlantern: "dimlantern",
    greymoon: "greymoon",
    forgetfog: "forgetfog",
    stopgear: "stopgear",
    pendulum: "pendulum",
    residue: "residue",
    // Chapter 1-5 overworld myth monsters (30 total)
    m1a: "m1a", m1b: "m1b", m1c: "m1c", m1d: "m1d", m1e: "m1e", m1f: "m1f",
    m2a: "m2a", m2b: "m2b", m2c: "m2c", m2d: "m2d", m2e: "m2e", m2f: "m2f",
    m3a: "m3a", m3b: "m3b", m3c: "m3c", m3d: "m3d", m3e: "m3e", m3f: "m3f",
    m4a: "m4a", m4b: "m4b", m4c: "m4c", m4d: "m4d", m4e: "m4e", m4f: "m4f",
    m5a: "m5a", m5b: "m5b", m5c: "m5c", m5d: "m5d", m5e: "m5e", m5f: "m5f",
  };
  const BLDG_MAP = {
    clock: "b_clock_tower",
    atayal: "b_atayal_house",
    temple: "b_earth_temple",
    church: "b_tribal_church",
    qilou: "b_qilou_shophouse",
    hall: "b_calendar_hall",
  };

  const CACHE = {};
  let loadPromise = null;

  // Shared smooth 64x1 watercolor ramp for commercial Switch/Ghibli cel-shading
  const toonGrad = (() => {
    const w = 64;
    const data = new Uint8Array(w * 4);
    const ss = (a, b, x) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    for (let i = 0; i < w; i++) {
      const x = i / (w - 1);
      let v = 0.64;
      if (x < 0.25) v = 0.64 + 0.08 * ss(0.0, 0.25, x);
      else if (x < 0.55) v = 0.72 + 0.14 * ss(0.25, 0.55, x);
      else if (x < 0.85) v = 0.86 + 0.08 * ss(0.55, 0.85, x);
      else v = 0.94 + 0.04 * ss(0.85, 1.0, x);
      const byte = Math.min(250, Math.round(v * 255));
      data[i * 4] = byte;
      data[i * 4 + 1] = byte;
      data[i * 4 + 2] = byte;
      data[i * 4 + 3] = 255;
    }
    const tex = new THREE.DataTexture(data, w, 1, THREE.RGBAFormat);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    tex.userData.keep = 1;
    return tex;
  })();

  // ===== 依三視圖重建的模型（tools/models3d/build93.py）=====
  // 貼圖＝前／側／背三張原圖；頂點有三組 UV（uv＝正面、uvS＝側面、uvB＝背面）與遮擋補色（_occf/_occs/_occb）。
  // 鏡頭在模型正面 ±62° 只用正面原圖、62°～118° 用側面、其餘用背面（交界約 2°），每個角度看都和三視圖一樣。
  // 但每個面若幾乎和那張圖的方向垂直（例如從斜後方看時身體的側面），改用最正對它的那張圖，
  // 不會把圖片邊緣（垂在身旁的鑰匙、手）拉成一長條。
  // 被手臂、道具擋住的身體改用補色，不會出現第二隻手。原圖已畫好明暗 → 法線 75% 朝向鏡頭，光線均勻。
  // VP_TILT：依鏡頭仰角把模型沿視線方向剪切（y' = y/cos(p) + z·tan(p)，p＝仰角×VP_TILT），
  // 從斜上方看時，人物仍像三視圖那樣正對鏡頭站著，不會露出拉長的頭頂；建築用 0（保持真實 3D）。
  // 腳底附近（離地 0.18 以內）剪切逐漸減為 0，腳跟、裙襬後緣不會被壓到地面下。
  // soft＝人物：身體（頭以外）依「表面朝哪裡」混合前／側／背三張圖（斜看時身體側面用側面圖，不會把正面圖拉長貼上去）；
  // 頭部維持依鏡頭方向選一張圖（臉不會出現兩組五官）。怪物的臉常畫在身體上，維持原本做法。
  function applyViewProj(mat, tilt, soft) {
    mat.defines = Object.assign({}, mat.defines, { VP_TILT: (tilt || 0).toFixed(3), VP_TILT_ON: tilt ? 1 : 0, VP_SOFT: soft ? 1 : 0 });
    mat.userData.vpTilt = tilt || 0;
    mat.userData.vpSoft = soft ? 1 : 0;
    mat.customProgramCacheKey = () => "viewProj6_" + (tilt || 0) + "_" + (soft ? 1 : 0);
    mat.onBeforeCompile = (sh) => {
      const hp = mat.userData.headPivot || [0, 0, 0];
      sh.uniforms.uHP = { value: new THREE.Vector3(hp[0], hp[1], hp[2]) };
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nuniform vec3 uHP; float hA; float hWt;\nattribute vec2 uvS; attribute vec2 uvB; attribute vec4 _occf; attribute vec4 _occs; attribute vec4 _occb;\nvarying vec2 vUvF; varying vec2 vUvS; varying vec2 vUvB; varying vec3 vVW; varying vec4 vOF; varying vec4 vOS; varying vec4 vOB;")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\nhA = 0.0; hWt = 0.0;\nvUvF = uv; vUvS = uvS; vUvB = uvB; vOF = _occf; vOS = _occs; vOB = _occb;\n{\n#if __VERSION__ >= 300\n vec3 od = inverse(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#else\n vec3 od = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#endif\n vec2 h = normalize(od.xz + vec2(1e-4, 0.0)); float th = atan(abs(h.x), h.y);\n float wf = 1.0 - smoothstep(1.065, 1.10, th); float wb = smoothstep(2.04, 2.075, th);\n vVW = vec3(wf, max(0.0, 1.0 - wf - wb), wb); vec3 nb = normalize(normal); float an = abs(nb.z), ax = abs(nb.x); float gF = (1.0 - smoothstep(0.22, 0.42, an)) * smoothstep(-0.05, 0.1, ax - an); float gS = (1.0 - smoothstep(0.08, 0.2, ax)) * smoothstep(-0.05, 0.1, an - ax); float mv = (vVW.x + vVW.z) * gF; vVW.x *= 1.0 - gF; vVW.z *= 1.0 - gF; vVW.y += mv; float ms = vVW.y * gS * (1.0 - gF); vVW.y -= ms; if (nb.z >= 0.0) vVW.x += ms; else vVW.z += ms;\n#if VP_SOFT == 1\n { float cF = max(0.0, h.y), cB = max(0.0, -h.y), cS = abs(h.x); float nF = max(0.0, nb.z), nB = max(0.0, -nb.z), nS = abs(nb.x); vec3 w = vec3(pow(nF + 0.06, 4.0) * pow(cF + 0.06, 3.0) * (0.03 + _occf.a), pow(nS + 0.06, 4.0) * pow(cS + 0.06, 3.0) * (0.03 + _occs.a), pow(nB + 0.06, 4.0) * pow(cB + 0.06, 3.0) * (0.03 + _occb.a)); w /= (w.x + w.y + w.z + 1e-6); float hw = 0.0;\n#ifdef USE_SKINNING\n if (abs(skinIndex.x - 3.0) < 0.5) hw += skinWeight.x; if (abs(skinIndex.y - 3.0) < 0.5) hw += skinWeight.y; if (abs(skinIndex.z - 3.0) < 0.5) hw += skinWeight.z; if (abs(skinIndex.w - 3.0) < 0.5) hw += skinWeight.w;\n#endif\n float ph = atan(h.x, h.y); float t_ = abs(ph); float r_ = t_ < 1.0825 ? clamp((t_ - 0.45) * 0.9, 0.0, 0.55) : (t_ < 2.0575 ? 1.5708 - (1.5708 - t_) * 0.4 : max(t_, 2.2)); hWt = hw; hA = sign(ph) * (t_ - r_) * hw; float th2 = r_; float wf2 = 1.0 - smoothstep(1.065, 1.10, th2); float wb2 = smoothstep(2.04, 2.075, th2); vec3 vH = vec3(wf2, max(0.0, 1.0 - wf2 - wb2), wb2); float mv2 = (vH.x + vH.z) * gF; vH.x *= 1.0 - gF; vH.z *= 1.0 - gF; vH.y += mv2; float ms2 = vH.y * gS * (1.0 - gF); vH.y -= ms2; if (nb.z >= 0.0) vH.x += ms2; else vH.z += ms2; vVW = mix(w, vH, smoothstep(0.3, 0.7, hw)); }\n#endif\n }")
        .replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal = normalize(mix(transformedNormal, vec3(0.0, 0.0, 1.0), 0.75));")
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n#if VP_SOFT == 1\n{ float c_ = cos(hA), s_ = sin(hA); objectNormal = vec3(objectNormal.x * c_ + objectNormal.z * s_, objectNormal.y, -objectNormal.x * s_ + objectNormal.z * c_); }\n#endif")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n#if VP_SOFT == 1\n{ float c_ = cos(hA), s_ = sin(hA); vec3 q_ = transformed - uHP; transformed = uHP + vec3(q_.x * c_ + q_.z * s_, q_.y, -q_.x * s_ + q_.z * c_); }\n#endif")
        .replace("#include <project_vertex>", "vec4 vpW = modelMatrix * vec4(transformed, 1.0);\n#if VP_TILT_ON == 1\n{ vec3 anc = modelMatrix[3].xyz; vec3 r = vpW.xyz - anc; vec3 cd = cameraPosition - anc;\n  vec2 f = normalize(cd.xz + vec2(1e-4, 0.0)); float p = atan(cd.y, length(cd.xz)) * float(VP_TILT);\n  vpW.y = anc.y + r.y / cos(p) + dot(r.xz, f) * tan(p) * clamp(r.y / 0.18, 0.0, 1.0); }\n#endif\nvec4 mvPosition = viewMatrix * vpW;\ngl_Position = projectionMatrix * mvPosition;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vUvF; varying vec2 vUvS; varying vec2 vUvB; varying vec3 vVW; varying vec4 vOF; varying vec4 vOS; varying vec4 vOB;\nvec4 vp1(sampler2D t, vec2 u, vec4 o) { vec4 c = texture2D(t, u); return vec4(mix(pow(o.rgb, vec3(2.2)), c.rgb, clamp(o.a, 0.0, 1.0)), c.a); }\nvec4 vpTex(sampler2D t) { return vp1(t, vUvF, vOF) * vVW.x + vp1(t, vUvS, vOS) * vVW.y + vp1(t, vUvB, vOB) * vVW.z; }")
        .replace("#include <map_fragment>", "#ifdef USE_MAP\n  diffuseColor *= vpTex(map);\n#endif");
    };
    // 遊戲裡常 material.clone()（受傷閃光各自獨立）；three 的 clone 不會複製 onBeforeCompile，這裡補上
    mat.clone = function () {
      const c = THREE.MeshToonMaterial.prototype.clone.call(this);
      return applyViewProj(c, this.userData.vpTilt, this.userData.vpSoft);
    };
    mat.needsUpdate = true;
    return mat;
  }

  // ===== 五視圖重建的模型（tools/models3d/five.py）=====
  // 貼圖有八個方向（0、±45、±90、±135、180；+ 方向是原圖左右鏡像），頂點各有八組 UV（uv5a～uv5d 每個 vec4 兩組）。
  // 依鏡頭在模型座標的水平角度，選最接近的兩個方向，在兩個方向的正中間 ±3.5° 交叉淡化。
  // 每個部位的貼圖只含自己看得到的像素（被擋住處已補畫），不需要遮擋補色，也不需要轉頭。
  function applyView5(mat, tilt, dim) {
    mat.defines = Object.assign({}, mat.defines, { VP_TILT: (tilt || 0).toFixed(3), VP_TILT_ON: tilt ? 1 : 0 });
    mat.userData.vpTilt = tilt || 0;
    mat.userData.vp5 = 1;
    mat.userData.vpDim = dim || 1;
    mat.customProgramCacheKey = () => "view5_3_" + (tilt || 0) + "_" + (dim || 1);
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.dir8 = { value: dim === 0.82 ? 1 : 0 }; // 魔王、小怪：正面圖用到 37°（戰鬥時多半是這個角度，臉才不會變形）
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec4 uv5a; attribute vec4 uv5b; attribute vec4 uv5c; attribute vec4 uv5d;\nvarying vec2 vU0; varying vec2 vU1; varying float vT;\nuniform float dir8;\nvec2 pick5(int k) { if (k == 0) return uv5a.xy; if (k == -1) return uv5a.zw; if (k == -2) return uv5b.xy; if (k == -3) return uv5b.zw; if (k == 4 || k == -4) return uv5c.xy; if (k == 1) return uv5c.zw; if (k == 2) return uv5d.xy; return uv5d.zw; }")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\n{\n#if __VERSION__ >= 300\n vec3 od = inverse(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#else\n vec3 od = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#endif\n vec2 h = normalize(od.xz + vec2(1e-4, 0.0)); float q = atan(h.x, h.y) / 0.7853982; float fl = floor(q); int k0 = int(fl); int k1 = k0 + 1; if (k1 > 4) k1 -= 8; float th = dir8 > 0.5 ? (fl == 0.0 ? 0.82 : fl == -1.0 ? 0.18 : 0.5) : 0.5; vT = smoothstep(th - 0.08, th + 0.08, q - fl); vU0 = pick5(k0); vU1 = pick5(k1); }")
        .replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal = normalize(mix(transformedNormal, vec3(0.0, 0.0, 1.0), 0.75));")
        .replace("#include <project_vertex>", "vec4 vpW = modelMatrix * vec4(transformed, 1.0);\n#if VP_TILT_ON == 1\n{ vec3 anc = modelMatrix[3].xyz; vec3 r = vpW.xyz - anc; vec3 cd = cameraPosition - anc;\n  vec2 f = normalize(cd.xz + vec2(1e-4, 0.0)); float p = atan(cd.y, length(cd.xz)) * float(VP_TILT);\n  vpW.y = anc.y + r.y / cos(p) + dot(r.xz, f) * tan(p) * clamp(r.y / 0.18, 0.0, 1.0); }\n#endif\nvec4 mvPosition = viewMatrix * vpW;\ngl_Position = projectionMatrix * mvPosition;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vU0; varying vec2 vU1; varying float vT;")
        .replace("#include <map_fragment>", "#ifdef USE_MAP\n  diffuseColor *= mix(texture2D(map, vU0), texture2D(map, vU1), vT);\n  diffuseColor.rgb *= " + (dim || 1).toFixed(3) + ";\n#endif");
    };
    mat.clone = function () {
      const c = THREE.MeshToonMaterial.prototype.clone.call(this);
      return applyView5(c, this.userData.vpTilt, this.userData.vpDim);
    };
    mat.needsUpdate = true;
    return mat;
  }

  // ===== 先骨架、再多邊形、最後貼圖的人物（tools/models3d/bonemesh.py）=====
  // 每張原圖各貼一層，不互相混合；UV 固定在多邊形上，手腳怎麼動都不會拉扯。
  // tilt：和其他人物一樣依鏡頭仰角剪切，讓人物正對斜上方的鏡頭站著。line：外擴的描邊層（漫畫輪廓線）。
  const TILT_GLSL = "vec4 vpW = modelMatrix * vec4(transformed, 1.0);\n{ vec3 anc = modelMatrix[3].xyz; vec3 r = vpW.xyz - anc; vec3 cd = cameraPosition - anc;\n vec2 f = normalize(cd.xz + vec2(1e-4, 0.0)); float p = atan(cd.y, length(cd.xz)) * float(VP_TILT);\n vpW.y = anc.y + r.y / cos(p) + dot(r.xz, f) * tan(p) * clamp(r.y / 0.18, 0.0, 1.0) * (1.0 - smoothstep(0.4, 0.62, -dot(r.xz, f))); }\nvec4 mvPosition = viewMatrix * vpW;\ngl_Position = projectionMatrix * mvPosition;"; // 倒地（往後躺）時不剪切，頭才不會翻面變黑
  function applyBonePaint(mat, tilt, line) {
    mat.defines = Object.assign({}, mat.defines, { VP_TILT: tilt.toFixed(3) });
    mat.userData.vpTilt = tilt;
    mat.userData.boneLine = line || 0;
    mat.customProgramCacheKey = () => "bonePaint5_" + tilt + "_" + (line || 0);
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <project_vertex>", line && line !== 0.0065 ? TILT_GLSL.replace(" * (1.0 - smoothstep(0.4, 0.62, -dot(r.xz, f)))", "") : TILT_GLSL); // 怪物的描邊要和 applyView5 的剪切一模一樣，不然後仰時黑邊會跑到前面
      // 五層貼圖（0/45/90/135/180° 原圖由上到下）：依身體面對鏡頭的角度選層；從角色左側看時用鏡像 UV（uvS）
      if (!line) {
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nattribute vec2 uvS; varying vec2 vU0; varying vec2 vU1; varying float vT;\nvec2 lay(float k) { float a = min(abs(k), 4.0); vec2 u = k > 0.5 && k < 3.5 ? uvS : uv; return vec2(u.x, (u.y + a) / 5.0); }")
          .replace("#include <uv_vertex>", "#include <uv_vertex>\n{\n#if __VERSION__ >= 300\n vec3 od = inverse(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#else\n vec3 od = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#endif\n vec2 h = normalize(od.xz + vec2(1e-4, 0.0)); float q = atan(h.x, h.y) / 0.7853982; float fl = floor(q); vT = smoothstep(0.47, 0.53, q - fl); vU0 = lay(fl); vU1 = lay(fl + 1.0); }");
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying vec2 vU0; varying vec2 vU1; varying float vT;")
          .replace("#include <map_fragment>", "#ifdef USE_MAP\n diffuseColor.rgb *= mix(texture2D(map, vU0), texture2D(map, vU1), vT).rgb * 0.8;\n#endif");
      }
      if (line) sh.vertexShader = sh.vertexShader.replace("#include <begin_vertex>", "vec3 transformed = position + normal * " + line.toFixed(5) + ";");
      else sh.vertexShader = sh.vertexShader.replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal = normalize(mix(transformedNormal, vec3(0.0, 0.0, 1.0), 0.6));");
    };
    const proto = Object.getPrototypeOf(mat);
    mat.clone = function () { return applyBonePaint(proto.clone.call(this), tilt, line); };
    mat.needsUpdate = true;
    return mat;
  }
  const boneLineMats = {};
  function getBoneLine(w) {
    w = w || 0.0065;
    let boneLineMat = boneLineMats[w];
    if (!boneLineMat) {
      boneLineMat = boneLineMats[w] = applyBonePaint(new THREE.MeshToonMaterial({ color: 0x000000, emissive: new THREE.Color(0x3a2418).convertSRGBToLinear(), side: THREE.BackSide }), 0.6, w) /* 不能用 Basic：three 不會給它 cameraPosition */;
      boneLineMat.userData.keep = 1;
    }
    return boneLineMat;
  }

  const COMP_CNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
  const COMP_ARR = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  };
  const COMP_NORM_DIV = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 };

  function readAccessor(gltf, bin, accIdx) {
    const acc = gltf.accessors[accIdx];
    const bv = gltf.bufferViews[acc.bufferView || 0];
    const itemSize = COMP_CNT[acc.type] || 1;
    const Typed = COMP_ARR[acc.componentType];
    const bpe = Typed.BYTES_PER_ELEMENT;
    const stride = bv.byteStride || itemSize * bpe;
    const start = (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const out = !acc.normalized && (acc.componentType === 5125 || acc.componentType === 5123) ? new Uint32Array(acc.count * itemSize) : new Float32Array(acc.count * itemSize);
    const dv = new DataView(bin);
    const normDiv = acc.normalized ? COMP_NORM_DIV[acc.componentType] || 1 : 0;

    for (let i = 0; i < acc.count; i++) {
      const base = start + i * stride;
      for (let j = 0; j < itemSize; j++) {
        const off = base + j * bpe;
        let v = 0;
        switch (acc.componentType) {
          case 5120: v = dv.getInt8(off); break;
          case 5121: v = dv.getUint8(off); break;
          case 5122: v = dv.getInt16(off, true); break;
          case 5123: v = dv.getUint16(off, true); break;
          case 5125: v = dv.getUint32(off, true); break;
          case 5126: v = dv.getFloat32(off, true); break;
        }
        if (normDiv && out instanceof Float32Array) {
          v = Math.max(-1, v / normDiv);
        }
        out[i * itemSize + j] = v;
      }
    }
    return { array: out, itemSize, count: acc.count };
  }

  function mapWrap(w) {
    if (w === 33071) return THREE.ClampToEdgeWrapping;
    if (w === 33648) return THREE.MirroredRepeatWrapping;
    return THREE.RepeatWrapping;
  }

  function decodeTexture(gltf, bin, texIdx) {
    const texDef = gltf.textures && gltf.textures[texIdx];
    if (!texDef || texDef.source == null) return Promise.resolve(null);
    const imgDef = gltf.images[texDef.source];
    if (!imgDef || imgDef.bufferView == null) return Promise.resolve(null);
    const bv = gltf.bufferViews[imgDef.bufferView];
    const bytes = new Uint8Array(bin, bv.byteOffset || 0, bv.byteLength);
    const blob = new Blob([bytes], { type: imgDef.mimeType || "image/png" });
    const url = URL.createObjectURL(blob);
    const sampler = (gltf.samplers && texDef.sampler != null && gltf.samplers[texDef.sampler]) || {};
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const tex = new THREE.Texture(img);
        tex.flipY = false;
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 4;
        tex.wrapS = mapWrap(sampler.wrapS);
        tex.wrapT = mapWrap(sampler.wrapT);
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        tex.userData.keep = 1;
        resolve(tex);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  async function parseGLB(buf) {
    const dv = new DataView(buf);
    if (dv.getUint32(0, true) !== 0x46546c67 || dv.getUint32(4, true) !== 2) {
      throw new Error("Invalid GLB header");
    }
    let off = 12;
    let gltf = null;
    let bin = null;
    while (off + 8 <= buf.byteLength) {
      const len = dv.getUint32(off, true);
      const type = dv.getUint32(off + 4, true);
      const start = off + 8;
      if (type === 0x4e4f534a) {
        const txt = new TextDecoder("utf-8").decode(new Uint8Array(buf, start, len));
        gltf = JSON.parse(txt);
      } else if (type === 0x004e4942) {
        bin = buf.slice(start, start + len);
      }
      off = start + len;
    }
    if (!gltf) throw new Error("Missing glTF JSON chunk");

    // Decode all embedded textures first
    const textures = await Promise.all(
      (gltf.textures || []).map((_, idx) => decodeTexture(gltf, bin, idx))
    );

    // Build materials (MeshPhongMaterial for subtle soft highlights on eyes, hair, leather & metals)
    const materials = (gltf.materials || []).map((m) => {
      const pbr = m.pbrMetallicRoughness || {};
      const bcf = pbr.baseColorFactor || [1, 1, 1, 1];
      const ef = m.emissiveFactor || [0, 0, 0];
      const es = m.extensions && m.extensions.KHR_materials_emissive_strength && m.extensions.KHR_materials_emissive_strength.emissiveStrength;
      const map = pbr.baseColorTexture ? textures[pbr.baseColorTexture.index] : null;
      const emap = m.emissiveTexture ? textures[m.emissiveTexture.index] : null;
      const alphaMode = m.alphaMode || "OPAQUE";
      const opts = {
        color: new THREE.Color().setRGB(bcf[0], bcf[1], bcf[2]),
        emissive: new THREE.Color().setRGB(ef[0], ef[1], ef[2]),
        emissiveIntensity: (ef[0] || ef[1] || ef[2]) ? Math.min(2.2, Math.max(1.35, es || 1.4)) : 1.0,
        gradientMap: toonGrad,
        side: m.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
      };
      if (map) opts.map = map;
      if (emap) opts.emissiveMap = emap;
      if (alphaMode === "MASK") {
        opts.alphaTest = m.alphaCutoff != null ? m.alphaCutoff : 0.45;
      } else if (alphaMode === "BLEND" || bcf[3] < 0.999) {
        opts.transparent = true;
        opts.opacity = bcf[3];
      }
      const mat = new THREE.MeshToonMaterial(opts);
      mat.userData.keep = 1;
      if (m.extras && m.extras.bonePaint) {
        applyBonePaint(mat, 0.6, 0);
        mat.userData.bonePaint = 1;
        mat.userData.keep = 1;
      } else if (m.extras && m.extras.viewProj === 5) {
        applyView5(mat, /^bldg_/.test(m.name || "") ? 0 : 0.6, m.extras.line === 2 ? 0.821 : m.extras.line ? 0.82 : 1);
        if (m.extras.line) mat.userData.outline = /^boss_/.test(m.name || "") ? 0.0105 : 0.0046; // 魔王、小怪（creaturemesh.py）：外擴描邊
        mat.userData.keep = 1;
      } else if (m.extras && m.extras.viewProj) {
        // 依三視圖重建的模型：人物、怪物剪切對準鏡頭；建築（名稱 bldg_）保持真實 3D
        applyViewProj(mat, /^bldg_/.test(m.name || "") ? 0 : 0.6, !/^(bldg_|mob_|boss_)/.test(m.name || "") && !/^(yan|li|deng)$/.test(m.name || ""));
        mat.userData.keep = 1;
      }
      return mat;
    });
    const fallbackMat = new THREE.MeshToonMaterial({ color: 0xd8d0c4, gradientMap: toonGrad });
    fallbackMat.userData.keep = 1;

    // Build meshes (array of THREE.Object3D groups/meshes)
    const meshBuilders = (gltf.meshes || []).map((meshDef) => {
      const prims = (meshDef.primitives || []).map((prim) => {
        const geo = new THREE.BufferGeometry();
        const attrs = prim.attributes || {};
        if (attrs.POSITION != null) {
          const d = readAccessor(gltf, bin, attrs.POSITION);
          geo.setAttribute("position", new THREE.BufferAttribute(d.array, 3));
        }
        if (attrs.NORMAL != null) {
          const d = readAccessor(gltf, bin, attrs.NORMAL);
          geo.setAttribute("normal", new THREE.BufferAttribute(d.array, 3));
        }
        if (attrs.TEXCOORD_0 != null) {
          const d = readAccessor(gltf, bin, attrs.TEXCOORD_0);
          geo.setAttribute("uv", new THREE.BufferAttribute(d.array, 2));
        }
        // 三視圖投影：側面、背面 UV 與遮擋補色；骨架權重
        [["TEXCOORD_1", "uvS"], ["TEXCOORD_2", "uvB"], ["_OCCF", "_occf"], ["_OCCS", "_occs"], ["_OCCB", "_occb"],
         ["_UV5A", "uv5a"], ["_UV5B", "uv5b"], ["_UV5C", "uv5c"], ["_UV5D", "uv5d"],
         ["JOINTS_0", "skinIndex"], ["WEIGHTS_0", "skinWeight"]].forEach(([k, nm]) => {
          if (attrs[k] == null) return;
          const d = readAccessor(gltf, bin, attrs[k]);
          const arr = nm === "skinIndex" ? Float32Array.from(d.array) : d.array;
          geo.setAttribute(nm, new THREE.BufferAttribute(arr, d.itemSize));
        });
        let hasColor = false;
        if (attrs.COLOR_0 != null) {
          const d = readAccessor(gltf, bin, attrs.COLOR_0);
          geo.setAttribute("color", new THREE.BufferAttribute(d.array, d.itemSize));
          hasColor = true;
        }
        if (prim.indices != null) {
          const idx = readAccessor(gltf, bin, prim.indices);
          geo.setIndex(new THREE.BufferAttribute(idx.array, 1));
        }
        if (attrs.NORMAL == null) geo.computeVertexNormals();
        geo.userData.keep = 1;

        let mat = prim.material != null ? materials[prim.material] : fallbackMat;
        if (hasColor && !mat.vertexColors) {
          mat = mat.clone();
          mat.vertexColors = true;
          mat.userData.keep = 1;
        }
        return { geo, mat };
      });
      return prims;
    });

    // 骨架：skin 用到的節點做成 Bone，掛 skin 的網格做成 SkinnedMesh，全部建好後再綁定
    // 依三視圖手繪貼圖的人物、怪物：不投射、不接收光線陰影，只用腳下原本的圓形影子。
    // （平面手繪的明暗已畫在貼圖裡；斜光拉出的長影子形狀和畫不合，在迷宮牆上會變成奇怪的色塊）
    // 建築是真正的 3D，照常有陰影。
    const paintedMat = (m) => !!(m && m.userData && m.userData.vpTilt > 0);
    const jointSet = new Set();
    (gltf.skins || []).forEach((sk) => (sk.joints || []).forEach((j) => jointSet.add(j)));
    const nodeObj = {};
    const skinned = [];
    function buildNode(nodeIdx) {
      const nd = gltf.nodes[nodeIdx];
      let obj;
      if (nd.mesh != null && nd.skin != null && meshBuilders[nd.mesh].length === 1) {
        const p0 = meshBuilders[nd.mesh][0];
        obj = new THREE.SkinnedMesh(p0.geo, p0.mat);
        // 頭的轉軸（脖子）：頭骨權重大的頂點最低處、水平置中。人物斜看時頭會轉向鏡頭（見 applyViewProj 的 soft）
        {
          const P = p0.geo.attributes.position, SI = p0.geo.attributes.skinIndex, SW = p0.geo.attributes.skinWeight;
          if (P && SI && SW && p0.mat && p0.mat.userData) {
            let ymin = 1e9, sx = 0, sz = 0, n = 0;
            for (let i = 0; i < P.count; i++) {
              const ji = [SI.getX(i), SI.getY(i), SI.getZ(i), SI.getW(i)], jw = [SW.getX(i), SW.getY(i), SW.getZ(i), SW.getW(i)];
              let w = 0;
              for (let k = 0; k < 4; k++) if (Math.round(ji[k]) === 3) w += jw[k];
              if (w > 0.5) { ymin = Math.min(ymin, P.getY(i)); sx += P.getX(i); sz += P.getZ(i); n++; }
            }
            if (n) p0.mat.userData.headPivot = [sx / n, ymin, sz / n];
          }
        }
        obj.castShadow = !paintedMat(p0.mat);
        obj.receiveShadow = !paintedMat(p0.mat);
        obj.frustumCulled = false;
        skinned.push([obj, nd.skin]);
        if (p0.mat.userData.bonePaint || p0.mat.userData.outline) {
          const ln = new THREE.SkinnedMesh(p0.geo, getBoneLine(p0.mat.userData.outline));
          ln.name = "outline"; ln.frustumCulled = false;
          ln.castShadow = ln.receiveShadow = false;
          obj.add(ln);
          skinned.push([ln, nd.skin]);
        }
      } else if (jointSet.has(nodeIdx)) {
        obj = new THREE.Bone();
      } else if (nd.mesh != null) {
        const prims = meshBuilders[nd.mesh];
        if (prims.length === 1) {
          obj = new THREE.Mesh(prims[0].geo, prims[0].mat);
          obj.castShadow = !paintedMat(prims[0].mat);
          obj.receiveShadow = !paintedMat(prims[0].mat);
        } else {
          obj = new THREE.Group();
          prims.forEach((p) => {
            const m = new THREE.Mesh(p.geo, p.mat);
            m.castShadow = true;
            m.receiveShadow = true;
            obj.add(m);
          });
        }
      } else {
        obj = new THREE.Group();
      }
      obj.name = nd.name || "";
      if (nd.matrix) {
        const m4 = new THREE.Matrix4().fromArray(nd.matrix);
        m4.decompose(obj.position, obj.quaternion, obj.scale);
      } else {
        if (nd.translation) obj.position.fromArray(nd.translation);
        if (nd.rotation) obj.quaternion.fromArray(nd.rotation);
        if (nd.scale) obj.scale.fromArray(nd.scale);
      }
      if (nd.children) {
        nd.children.forEach((cIdx) => obj.add(buildNode(cIdx)));
      }
      nodeObj[nodeIdx] = obj;
      return obj;
    }

    const root = new THREE.Group();
    const sc = (gltf.scenes && gltf.scenes[gltf.scene || 0]) || { nodes: [] };
    (sc.nodes || []).forEach((nIdx) => root.add(buildNode(nIdx)));
    if (skinned.length) {
      root.updateMatrixWorld(true);
      skinned.forEach(([mesh, si]) => {
        const sk = gltf.skins[si];
        const ibm = sk.inverseBindMatrices != null ? readAccessor(gltf, bin, sk.inverseBindMatrices).array : null;
        const bones = sk.joints.map((j) => nodeObj[j]);
        const inv = sk.joints.map((_, i) => (ibm ? new THREE.Matrix4().fromArray(ibm, i * 16) : new THREE.Matrix4()));
        mesh.bind(new THREE.Skeleton(bones, inv), mesh.matrixWorld);
      });
    }
    return root;
  }

  // 有骨架的模型不能直接 clone(true)（新網格會綁回舊骨頭）：依名稱對應到複製出來的骨頭重新綁定
  function cloneDeep(src) {
    const copy = src.clone(true);
    const srcSk = [], dstSk = [];
    src.traverse((o) => o.isSkinnedMesh && srcSk.push(o));
    if (!srcSk.length) return copy;
    copy.traverse((o) => o.isSkinnedMesh && dstSk.push(o));
    const byName = {};
    copy.traverse((o) => o.isBone && (byName[o.name] = o));
    copy.updateMatrixWorld(true);
    dstSk.forEach((m, i) => {
      const sk = srcSk[i].skeleton;
      const bones = sk.bones.map((b) => byName[b.name]);
      m.bind(new THREE.Skeleton(bones, sk.boneInverses.map((x) => x.clone())), srcSk[i].bindMatrix.clone());
    });
    return copy;
  }

  function cloneTemplate(id, cloneMats) {
    const tpl = CACHE[id];
    if (!tpl) return null;
    const copy = cloneDeep(tpl);
    if (cloneMats) {
      copy.traverse((o) => {
        if (o.isMesh && o.material) {
          o.material = o.material.clone();
          o.material.userData.keep = 0;
        }
      });
    }
    return copy;
  }

  return {
    preload: function (base, prog) {
      if (loadPromise) return loadPromise;
      const b = base || "";
      const ids = Array.from(
        new Set([].concat(Object.values(CHAR_MAP), Object.values(MON_MAP), Object.values(BLDG_MAP)))
      );
      let ok = 0;
      const get = (id) =>
        fetch(b + "assets/models/" + id + ".glb?v=__MODELVER__").then((r) => {
          if (!r.ok) throw new Error(r.status);
          return r.arrayBuffer();
        });
      loadPromise = Promise.all(
        ids.map((id) =>
          get(id)
            .catch(() => new Promise((r) => setTimeout(r, 1200)).then(() => get(id))) // 失敗再試一次
            .then((buf) => parseGLB(buf))
            .then((grp) => {
              CACHE[id] = grp;
            })
            .catch((e) => {
              console.warn("3D model skip:", id, e);
            })
            .then(() => prog && prog(++ok, ids.length))
        )
      );
      return loadPromise;
    },
    hasChar: (id) => !!(CHAR_MAP[id] && CACHE[CHAR_MAP[id]]),
    hasMon: (id) => !!(MON_MAP[id] && CACHE[MON_MAP[id]]),
    hasBldg: (key) => !!(BLDG_MAP[key] && CACHE[BLDG_MAP[key]]),
    buildChar: function (id, targetH) {
      const root = cloneTemplate(CHAR_MAP[id], true);
      const box = new THREE.Box3().setFromObject(root);
      const bh = Math.max(0.25, box.max.y - box.min.y);
      const sc = (targetH || 1.2) / bh;
      const cx = (box.min.x + box.max.x) / 2;
      const cz = (box.min.z + box.max.z) / 2;
      root.scale.setScalar(sc);
      root.position.set(-cx * sc, -box.min.y * sc, -cz * sc);

      const wrap = new THREE.Group();
      wrap.add(root);

      const found = {};
      root.traverse((o) => {
        if (o.name) found[o.name.toLowerCase()] = o;
      });
      const legs = [found.legl, found.legr].filter(Boolean);
      const arms = [found.arml, found.armr].filter(Boolean);
      return {
        wrap,
        parts: {
          body: found.body || found.hips || root,
          head: found.head || null,
          legs,
          arms,
          // 有前臂骨頭（先骨架建模的人物）：手肘會彎
          fore: found.forel && found.forer ? [found.forel, found.forer] : null,
          // 手上的長道具、提著的道具（握在掌心的骨頭）：[左手, 右手]
          prop: found.propl && found.propr ? [found.propl, found.propr] : null,
          cape: found.cape || null,
          wings: null,
          // 腳底範圍的一半（遊戲單位）：身體前傾、側傾時用來把人往上補，腳尖、腳跟不會陷進地面
          hw: (Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * sc) / 2,
        },
        h: bh * sc,
      };
    },
    attachMon: function (parent, id) {
      const root = cloneTemplate(MON_MAP[id], false);
      if (root) parent.add(root);
      return root;
    },
    buildBldg: function (key, targetW) {
      const root = cloneTemplate(BLDG_MAP[key], false);
      if (!root) return null;
      const box = new THREE.Box3().setFromObject(root);
      const bw = Math.max(0.3, box.max.x - box.min.x);
      const sc = (targetW || 2.5) / bw;
      const cx = (box.min.x + box.max.x) / 2;
      const cz = (box.min.z + box.max.z) / 2;
      root.scale.setScalar(sc);
      root.position.set(-cx * sc, -box.min.y * sc, -cz * sc);
      const wrap = new THREE.Group();
      wrap.add(root);
      return wrap;
    },
  };
})();
window.Models3D = Models3D;
