import * as THREE from "three";

export interface CoffeeCupSceneOptions {
  /** "ceramic" for the hero/collection cup, "glass" for the signature-drink showcase */
  variant?: "ceramic" | "glass";
  /** enables click-and-drag orbit instead of cursor-parallax drift */
  interactive?: boolean;
  /** respects prefers-reduced-motion */
  reducedMotion?: boolean;
  /** 0 -> 1, how full the cup is / assembly progress (0 = broken shattered cup, 1 = fully assembled with steam) */
  fill?: number;
}

interface CupFragment {
  mesh: THREE.Mesh;
  intactPos: THREE.Vector3;
  intactRot: THREE.Euler;
  shatteredPos: THREE.Vector3;
  shatteredRot: THREE.Euler;
}

interface CoffeeDroplet {
  mesh: THREE.Mesh;
  intactPos: THREE.Vector3;
  shatteredPos: THREE.Vector3;
}

interface SmokePuff {
  sprite: THREE.Sprite;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  scale: number;
  rotSpeed: number;
  phase: number;
  currentX: number;
  currentY: number;
}

export class CoffeeCupScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  
  // Main Intact Cup Group & Meshes
  private cupGroup = new THREE.Group();
  private intactCupGroup = new THREE.Group();
  private fragmentsGroup = new THREE.Group();
  private emblemMesh!: THREE.Mesh;

  private fragments: CupFragment[] = [];
  private droplets: CoffeeDroplet[] = [];
  private beans: THREE.Mesh[] = [];
  private smokePuffs: SmokePuff[] = [];
  
  private dust!: THREE.Points;
  private keyLight!: THREE.PointLight;
  private fillLight!: THREE.PointLight;
  private rimLight!: THREE.DirectionalLight;
  
  private clock = new THREE.Clock();
  private raf = 0;
  private target = { x: 0, y: 0 };
  private current = { x: 0, y: 0 };
  private mouseWorld = new THREE.Vector3(0, 0, 0);
  private dragging = false;
  private dragRotationY = 0.4;
  private lastPointer = { x: 0, y: 0 };
  private opts: Required<CoffeeCupSceneOptions>;
  private coffeeMesh!: THREE.Mesh;
  private disposed = false;
  
  private emblemTexture!: THREE.CanvasTexture;
  private smokeTexture!: THREE.CanvasTexture;

  constructor(container: HTMLElement, options: CoffeeCupSceneOptions = {}) {
    this.container = container;
    this.opts = {
      variant: options.variant ?? "ceramic",
      interactive: options.interactive ?? false,
      reducedMotion: options.reducedMotion ?? false,
      fill: options.fill ?? 1,
    };

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(36, container.clientWidth / container.clientHeight, 0.1, 100);
    this.camera.position.set(0, 0.6, 7.2);

    this.emblemTexture = this.createEmblemTexture();
    this.smokeTexture = this.createSmokeTexture();

    this.buildLights();
    this.buildGround();
    this.buildPristineCup();
    this.buildShatteredFragments();
    this.buildCoffeeDroplets();
    this.buildBeans();
    this.buildRealisticFumes();
    this.buildDust();

    this.cupGroup.position.set(0.4, -0.25, 0);
    this.scene.add(this.cupGroup);

    window.addEventListener("resize", this.onResize);
    window.addEventListener("mousemove", this.onMouseMove);
    if (this.opts.interactive) {
      container.addEventListener("pointerdown", this.onPointerDown);
      window.addEventListener("pointermove", this.onPointerMove);
      window.addEventListener("pointerup", this.onPointerUp);
    }

    this.animate();
  }

  /** Generates high-DPI metallic gold STAR BREWERIES emblem texture */
  private createEmblemTexture(): THREE.CanvasTexture {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      ctx.clearRect(0, 0, 1024, 512);

      // Gold Glow Shadow
      ctx.shadowColor = "rgba(245, 208, 97, 0.9)";
      ctx.shadowBlur = 20;

      // Top Star Icon
      ctx.fillStyle = "#F7D774";
      ctx.font = "bold 44px serif";
      ctx.textAlign = "center";
      ctx.fillText("★", 512, 105);

      // Top Decorative Gold Line
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(180, 135);
      ctx.lineTo(844, 135);
      ctx.stroke();

      // Main Brand Text Gradient
      const goldGrad = ctx.createLinearGradient(0, 160, 0, 280);
      goldGrad.addColorStop(0, "#FFFFFF");
      goldGrad.addColorStop(0.2, "#FFF4B8");
      goldGrad.addColorStop(0.55, "#F5C748");
      goldGrad.addColorStop(0.85, "#D4AF37");
      goldGrad.addColorStop(1, "#8C6311");

      ctx.fillStyle = goldGrad;
      ctx.font = "900 64px 'Cinzel', 'Playfair Display', 'Georgia', serif";
      ctx.fillText("STAR BREWERIES", 512, 230);

      // Bottom Decorative Gold Line
      ctx.beginPath();
      ctx.moveTo(180, 285);
      ctx.lineTo(844, 285);
      ctx.stroke();

      // Subtitle
      ctx.shadowBlur = 8;
      ctx.font = "600 22px 'Courier New', monospace";
      ctx.fillStyle = "#E6C56E";
      ctx.fillText("E S T .  2 0 2 6   ·   C R A F T   C O F F E E", 512, 340);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  /** Generates soft volumetric smoke cloud texture */
  private createSmokeTexture(): THREE.CanvasTexture {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, "rgba(255, 245, 235, 0.7)");
      grad.addColorStop(0.25, "rgba(240, 225, 210, 0.45)");
      grad.addColorStop(0.65, "rgba(200, 185, 170, 0.12)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  private buildLights() {
    const ambient = new THREE.AmbientLight(0x3d281c, 1.4);
    this.scene.add(ambient);

    this.keyLight = new THREE.PointLight(0xffca99, 16, 25, 2);
    this.keyLight.name = "key";
    this.keyLight.position.set(3.5, 4, 4);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.bias = -0.0001;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x99baff, 1.4);
    this.rimLight.position.set(-4, 3, -3);
    this.scene.add(this.rimLight);

    this.fillLight = new THREE.PointLight(0xe09b53, 5, 16);
    this.fillLight.position.set(-2.5, -1, 3);
    this.scene.add(this.fillLight);
  }

  private buildGround() {
    const ground = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.ShadowMaterial({ opacity: 0.38 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.55;
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  /** Builds the pristine, 100% photorealistic intact ceramic coffee cup with metallic emblem */
  private buildPristineCup() {
    const glass = this.opts.variant === "glass";

    // Ultra high-gloss ceramic material with clearcoat glaze
    const ceramicMat = glass
      ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0, transmission: 0.92, thickness: 0.4, ior: 1.4 })
      : new THREE.MeshPhysicalMaterial({
          color: 0xfaf7f2,
          roughness: 0.12,
          metalness: 0.05,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          reflectivity: 0.9,
        });

    const coffeeMat = new THREE.MeshStandardMaterial({ color: 0x241106, roughness: 0.18, metalness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe0b253, roughness: 0.25, metalness: 0.8 });

    // 1. Cup Main Body (Smooth Tapered Ceramic Cylinder)
    const bodyGeo = new THREE.CylinderGeometry(1.05, 0.82, 1.55, 64, 1, false);
    const bodyMesh = new THREE.Mesh(bodyGeo, ceramicMat);
    bodyMesh.castShadow = !glass;
    bodyMesh.receiveShadow = true;
    this.intactCupGroup.add(bodyMesh);

    // 2. Gold Rim Accent
    const rimGeo = new THREE.TorusGeometry(1.05, 0.045, 24, 64);
    const rimMesh = new THREE.Mesh(rimGeo, goldMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = 0.775;
    this.intactCupGroup.add(rimMesh);

    // 3. Base Ring
    const baseGeo = new THREE.CylinderGeometry(0.82, 0.68, 0.12, 64);
    const baseMesh = new THREE.Mesh(baseGeo, ceramicMat);
    baseMesh.position.y = -0.83;
    baseMesh.castShadow = !glass;
    this.intactCupGroup.add(baseMesh);

    // 4. Coffee Liquid
    const fillHeight = 0.06 + this.opts.fill * 1.35;
    const coffeeGeo = new THREE.CylinderGeometry(0.98, 0.98, fillHeight, 64);
    const coffeeMesh = new THREE.Mesh(coffeeGeo, coffeeMat);
    coffeeMesh.position.y = -0.78 + fillHeight / 2;
    this.coffeeMesh = coffeeMesh;
    this.intactCupGroup.add(coffeeMesh);

    if (!glass) {
      // 5. Ergonomic Curved Handle
      const handleCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.92, 0.48, 0),
        new THREE.Vector3(1.52, 0.40, 0),
        new THREE.Vector3(1.62, 0.0, 0),
        new THREE.Vector3(1.48, -0.38, 0),
        new THREE.Vector3(0.82, -0.45, 0),
      ]);
      const handleGeo = new THREE.TubeGeometry(handleCurve, 64, 0.088, 20, false);
      const handleMesh = new THREE.Mesh(handleGeo, ceramicMat);
      handleMesh.castShadow = true;
      this.intactCupGroup.add(handleMesh);

      // 6. Matching Ceramic Saucer Plate
      const saucerGeo = new THREE.CylinderGeometry(1.92, 1.75, 0.09, 64);
      const saucerMesh = new THREE.Mesh(saucerGeo, ceramicMat);
      saucerMesh.position.y = -1.0;
      saucerMesh.receiveShadow = true;
      saucerMesh.castShadow = true;
      this.intactCupGroup.add(saucerMesh);

      // 7. Dedicated Front Emblem Badge for "STAR BREWERIES"
      const emblemMat = new THREE.MeshStandardMaterial({
        map: this.emblemTexture,
        transparent: true,
        roughness: 0.2,
        metalness: 0.7,
        depthWrite: false,
      });
      const emblemGeo = new THREE.CylinderGeometry(1.056, 0.826, 1.2, 48, 1, true, -Math.PI / 3, (Math.PI * 2) / 3);
      this.emblemMesh = new THREE.Mesh(emblemGeo, emblemMat);
      this.emblemMesh.position.y = 0.02;
      this.intactCupGroup.add(this.emblemMesh);
    }

    this.cupGroup.add(this.intactCupGroup);
  }

  /** Builds shattered fragments for smooth flying reassembly without seam glitches */
  private buildShatteredFragments() {
    const glass = this.opts.variant === "glass";
    const ceramicMat = glass
      ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0, transmission: 0.92, thickness: 0.4 })
      : new THREE.MeshPhysicalMaterial({ color: 0xfaf7f2, roughness: 0.15, metalness: 0.05, clearcoat: 0.8 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe0b253, roughness: 0.25, metalness: 0.8 });

    // Create 8 body fragments
    const SHARD_COUNT = 8;
    for (let i = 0; i < SHARD_COUNT; i++) {
      const angleStart = (i / SHARD_COUNT) * Math.PI * 2;
      const angleLen = (Math.PI * 2) / SHARD_COUNT * 0.94;
      const shardGeo = new THREE.CylinderGeometry(1.05, 0.82, 1.55, 12, 1, true, angleStart, angleLen);
      const mesh = new THREE.Mesh(shardGeo, ceramicMat);

      const intactPos = new THREE.Vector3(0, 0, 0);
      const intactRot = new THREE.Euler(0, 0, 0);

      const dir = new THREE.Vector3(Math.cos(angleStart + angleLen / 2), 0.2, Math.sin(angleStart + angleLen / 2)).normalize();
      const shatteredPos = dir.clone().multiplyScalar(3.2 + Math.random() * 1.5).add(
        new THREE.Vector3(0, (Math.random() - 0.5) * 2, 0)
      );

      const shatteredRot = new THREE.Euler(
        (Math.random() - 0.5) * Math.PI * 2,
        (Math.random() - 0.5) * Math.PI * 2,
        (Math.random() - 0.5) * Math.PI * 2
      );

      this.fragments.push({ mesh, intactPos, intactRot, shatteredPos, shatteredRot });
      this.fragmentsGroup.add(mesh);
    }

    // Create 4 gold rim fragments
    const RIM_COUNT = 4;
    for (let i = 0; i < RIM_COUNT; i++) {
      const angleStart = (i / RIM_COUNT) * Math.PI * 2;
      const rimGeo = new THREE.TorusGeometry(1.05, 0.045, 12, 16, (Math.PI * 2) / RIM_COUNT * 0.92);
      const mesh = new THREE.Mesh(rimGeo, goldMat);
      mesh.rotation.x = Math.PI / 2;
      mesh.rotation.z = angleStart;
      mesh.position.y = 0.775;

      const intactPos = new THREE.Vector3(0, 0.775, 0);
      const intactRot = new THREE.Euler(Math.PI / 2, 0, angleStart);
      const shatteredPos = intactPos.clone().add(
        new THREE.Vector3(Math.cos(angleStart) * 3.5, 1.5 + Math.random() * 1.5, Math.sin(angleStart) * 3.5)
      );
      const shatteredRot = new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

      this.fragments.push({ mesh, intactPos, intactRot, shatteredPos, shatteredRot });
      this.fragmentsGroup.add(mesh);
    }

    this.cupGroup.add(this.fragmentsGroup);
  }

  private buildCoffeeDroplets() {
    const DROPLET_COUNT = 32;
    const dropGeo = new THREE.SphereGeometry(0.065, 8, 8);
    const dropMat = new THREE.MeshStandardMaterial({ color: 0x241106, roughness: 0.15, metalness: 0.2 });

    for (let i = 0; i < DROPLET_COUNT; i++) {
      const drop = new THREE.Mesh(dropGeo, dropMat);
      const intactPos = new THREE.Vector3(
        (Math.random() - 0.5) * 1.4,
        -0.2 + (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 1.4
      );

      const shatteredPos = intactPos.clone().add(
        new THREE.Vector3(
          (Math.random() - 0.5) * 6.0,
          Math.random() * 4.0 + 0.5,
          (Math.random() - 0.5) * 6.0
        )
      );

      drop.scale.set(1 + Math.random() * 0.6, 1 + Math.random() * 0.6, 1 + Math.random() * 0.6);
      this.cupGroup.add(drop);
      this.droplets.push({ mesh: drop, intactPos, shatteredPos });
    }
  }

  private buildBeans() {
    const beanGeo = new THREE.SphereGeometry(0.09, 10, 8);
    const beanMat = new THREE.MeshStandardMaterial({ color: 0x3a2213, roughness: 0.55 });
    const BEAN_COUNT = 14;
    for (let i = 0; i < BEAN_COUNT; i++) {
      const bean = new THREE.Mesh(beanGeo, beanMat);
      const angle = (i / BEAN_COUNT) * Math.PI * 2;
      const radius = 2.6 + Math.random() * 1.4;
      bean.position.set(
        Math.cos(angle) * radius * 0.6 + (Math.random() - 0.5),
        Math.random() * 3 - 1,
        Math.sin(angle) * radius * 0.5 - 1.5
      );
      bean.scale.set(1, 0.62, 1.35);
      bean.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      bean.castShadow = true;
      bean.userData = {
        baseY: bean.position.y,
        speed: 0.3 + Math.random() * 0.4,
        offset: Math.random() * Math.PI * 2,
        spin: 0.1 + Math.random() * 0.3,
      };
      this.scene.add(bean);
      this.beans.push(bean);
    }
  }

  /** Builds realistic volumetric smoke fumes with soft cloud texture */
  private buildRealisticFumes() {
    const PUFF_COUNT = 24;

    for (let i = 0; i < PUFF_COUNT; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.smokeTexture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      const sprite = new THREE.Sprite(mat);
      const r = Math.random() * 0.45;
      const a = Math.random() * Math.PI * 2;
      const baseX = 0.4 + Math.cos(a) * r;
      const baseY = 0.78 + Math.random() * 2.2;
      const baseZ = Math.sin(a) * r;

      sprite.position.set(baseX, baseY, baseZ);
      const scale = 0.6 + Math.random() * 0.8;
      sprite.scale.set(scale, scale, 1);

      this.scene.add(sprite);
      this.smokePuffs.push({
        sprite,
        baseX,
        baseY,
        baseZ,
        speed: 0.006 + Math.random() * 0.005,
        scale,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        phase: Math.random() * Math.PI * 2,
        currentX: baseX,
        currentY: baseY,
      });
    }
  }

  private buildDust() {
    const DUST = 60;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xd9a857, size: 0.025, transparent: true, opacity: 0.35, depthWrite: false });
    this.dust = new THREE.Points(geo, mat);
    this.scene.add(this.dust);
  }

  private onMouseMove = (e: MouseEvent) => {
    this.target.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.target.y = (e.clientY / window.innerHeight) * 2 - 1;

    // Unproject mouse position into 3D world space at z=0 for smoke deflection
    const vec = new THREE.Vector3(this.target.x, -this.target.y, 0.5);
    vec.unproject(this.camera);
    const dir = vec.sub(this.camera.position).normalize();
    const dist = -this.camera.position.z / dir.z;
    this.mouseWorld.copy(this.camera.position).add(dir.multiplyScalar(dist));
  };

  private onPointerDown = (e: PointerEvent) => {
    this.dragging = true;
    this.lastPointer = { x: e.clientX, y: e.clientY };
  };
  private onPointerMove = (e: PointerEvent) => {
    if (!this.dragging) return;
    const dx = e.clientX - this.lastPointer.x;
    this.dragRotationY += dx * 0.005;
    this.lastPointer = { x: e.clientX, y: e.clientY };
  };
  private onPointerUp = () => {
    this.dragging = false;
  };

  private onResize = () => {
    if (!this.container) return;
    this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
  };

  /** Update how full the cup is / reassemble progress (0 = broken, 1 = assembled) */
  setFill(fill: number) {
    this.opts.fill = Math.max(0, Math.min(1, fill));
  }

  setReducedMotion(v: boolean) {
    this.opts.reducedMotion = v;
  }

  private animate = () => {
    if (this.disposed) return;
    const t = this.clock.getElapsedTime();
    const motion = this.opts.reducedMotion ? 0.15 : 1;
    const assembleProgress = this.opts.fill;

    // Smooth cubic easing curve
    const easeProgress = assembleProgress < 0.5
      ? 4 * assembleProgress * assembleProgress * assembleProgress
      : 1 - Math.pow(-2 * assembleProgress + 2, 3) / 2;

    // 1. Fragment Flying Reassembly (0 -> 0.85)
    this.fragments.forEach((frag) => {
      frag.mesh.position.lerpVectors(frag.shatteredPos, frag.intactPos, easeProgress);
      frag.mesh.rotation.x = frag.shatteredRot.x * (1 - easeProgress) + frag.intactRot.x * easeProgress;
      frag.mesh.rotation.y = frag.shatteredRot.y * (1 - easeProgress) + frag.intactRot.y * easeProgress;
      frag.mesh.rotation.z = frag.shatteredRot.z * (1 - easeProgress) + frag.intactRot.z * easeProgress;
    });

    // Crossfade between shattered fragments and 100% pristine intact cup mesh
    if (easeProgress > 0.8) {
      const fadeFactor = (easeProgress - 0.8) / 0.2;
      this.intactCupGroup.visible = true;
      this.fragmentsGroup.visible = fadeFactor < 0.99;
    } else {
      this.intactCupGroup.visible = false;
      this.fragmentsGroup.visible = true;
    }

    // 2. Coffee Droplets falling back into cup
    this.droplets.forEach((drop) => {
      drop.mesh.position.lerpVectors(drop.shatteredPos, drop.intactPos, easeProgress);
      drop.mesh.scale.setScalar((1 - easeProgress) * 1.2 + easeProgress * 0.05);
      drop.mesh.visible = easeProgress < 0.95;
    });

    // Coffee Liquid Fill Height
    const fillHeight = (0.06 + assembleProgress * 1.35) * easeProgress;
    this.coffeeMesh.scale.y = Math.max(0.01, fillHeight / (0.06 + 1.35));
    this.coffeeMesh.position.y = -0.78 + fillHeight / 2;
    this.coffeeMesh.visible = easeProgress > 0.1;

    // Camera and Cup rotation
    if (this.opts.interactive) {
      this.cupGroup.rotation.y += (this.dragRotationY - this.cupGroup.rotation.y) * 0.15;
    } else {
      this.current.x += (this.target.x - this.current.x) * 0.04;
      this.current.y += (this.target.y - this.current.y) * 0.04;
      this.camera.position.x = this.current.x * 0.7 * motion;
      this.camera.position.y = 0.6 - this.current.y * 0.35 * motion;
      this.camera.lookAt(0.2, 0, 0);
      this.cupGroup.rotation.y = 0.6 + t * 0.18 * motion;
    }

    // Floating Coffee Beans
    this.beans.forEach((b) => {
      b.position.y = b.userData.baseY + Math.sin(t * b.userData.speed + b.userData.offset) * 0.35 * motion;
      b.rotation.x += 0.003 * motion;
      b.rotation.y += b.userData.spin * 0.01 * motion;
    });

    // 3. Realistic Volumetric Fumes Animation + Interactive Mouse Deflection
    const maxFumesOpacity = Math.max(0, (easeProgress - 0.4) / 0.6) * 0.38;

    this.smokePuffs.forEach((puff) => {
      const mat = puff.sprite.material as THREE.SpriteMaterial;
      
      // Update vertical rising motion
      puff.currentY += puff.speed * motion;
      puff.currentX = puff.baseX + Math.sin(t * 0.8 + puff.phase) * 0.08 * motion;

      // Mouse Deflection Force
      const dx = (puff.currentX + 0.4) - this.mouseWorld.x;
      const dy = puff.currentY - (this.mouseWorld.y + 0.2);
      const distSq = dx * dx + dy * dy;

      if (distSq < 2.5) {
        const dist = Math.sqrt(distSq) + 0.001;
        const force = Math.max(0, (1.6 - dist) / 1.6) * 0.05;
        puff.currentX += (dx / dist) * force;
        puff.currentY += (dy / dist) * force * 0.3;
      }

      // Update Sprite Position
      puff.sprite.position.set(puff.currentX, puff.currentY, puff.baseZ);

      // Height ratio (0 at cup rim, 1 at top)
      const heightRatio = Math.max(0, Math.min(1, (puff.currentY - 0.78) / 2.4));
      
      // Expanding scale as smoke rises
      const currentScale = puff.scale * (0.8 + heightRatio * 1.5);
      puff.sprite.scale.set(currentScale, currentScale, 1);

      // Smooth opacity curve (fade in at bottom, fade out at top)
      let opacity = maxFumesOpacity;
      if (heightRatio < 0.2) opacity *= (heightRatio / 0.2);
      else if (heightRatio > 0.6) opacity *= (1 - (heightRatio - 0.6) / 0.4);

      mat.opacity = Math.max(0, opacity);

      // Reset when reaching top
      if (puff.currentY > 3.2) {
        const r = Math.random() * 0.45;
        const a = Math.random() * Math.PI * 2;
        puff.baseX = 0.4 + Math.cos(a) * r;
        puff.currentX = puff.baseX;
        puff.currentY = 0.78 + Math.random() * 0.2;
      }
    });

    this.dust.rotation.y = t * 0.02 * motion;
    if (this.keyLight) this.keyLight.position.x = 3.5 + Math.sin(t * 0.3) * 0.4;

    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.animate);
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("mousemove", this.onMouseMove);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    this.container.removeEventListener("pointerdown", this.onPointerDown);

    if (this.emblemTexture) this.emblemTexture.dispose();
    if (this.smokeTexture) this.smokeTexture.dispose();

    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      if (mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => m.dispose());
      }
    });
    this.renderer.dispose();
    if (this.container.contains(this.renderer.domElement)) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
