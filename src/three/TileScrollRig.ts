import * as THREE from "three";
import { mediaPath } from "@/lib/assets";

type TileScrollRigOptions = {
  onHover?: (label: string | null) => void;
  onProgress?: (progress: number) => void;
};

type TilePiece = {
  mesh: THREE.Mesh<THREE.ExtrudeGeometry, THREE.MeshStandardMaterial>;
  origin: THREE.Vector3;
  rotation: number;
};

const COLORS = ["#bdf059", "#024bb9", "#e7d8c8", "#f0eee7", "#131314"];
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (value: number) => value * value * (3 - 2 * value);

function createSteppedShape() {
  const shape = new THREE.Shape();
  shape.moveTo(-1.1, -0.75);
  shape.lineTo(0.35, -0.75);
  shape.lineTo(0.35, -0.2);
  shape.lineTo(1.05, -0.2);
  shape.lineTo(1.05, 0.75);
  shape.lineTo(-0.25, 0.75);
  shape.lineTo(-0.25, 0.25);
  shape.lineTo(-1.1, 0.25);
  shape.closePath();
  return shape;
}

function createVideo(src: string) {
  const video = document.createElement("video");
  video.crossOrigin = "anonymous";
  video.src = src;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "auto";
  video.setAttribute("aria-hidden", "true");
  return video;
}

export class TileScrollRig {
  private readonly options: TileScrollRigOptions;
  private host: HTMLElement | null = null;
  private scrollBounds: HTMLElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private intersectionObserver: IntersectionObserver | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private animationFrame = 0;
  private targetProgress = 0;
  private progress = 0;
  private reducedMotion = false;
  private hoveredLabel: string | null = null;
  private isVisible = true;
  private tileGroup = new THREE.Group();
  private swatchGroup = new THREE.Group();
  private cadGroup = new THREE.Group();
  private tilePieces: TilePiece[] = [];
  private swatchCards: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>[] = [];
  private cadMaterial: THREE.MeshBasicMaterial | null = null;
  private cadReferenceMaterial: THREE.MeshBasicMaterial | null = null;
  private waterMaterial: THREE.MeshBasicMaterial | null = null;
  private waterVideo: HTMLVideoElement | null = null;
  private cadVideo: HTMLVideoElement | null = null;
  private textures: THREE.Texture[] = [];
  private geometries: THREE.BufferGeometry[] = [];
  private materials: THREE.Material[] = [];

  private readonly onScroll = () => this.updateTargetProgress();
  private readonly onPointerMove = (event: PointerEvent) => {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.updateHover();
  };
  private readonly onPointerLeave = () => this.setHovered(null);

  constructor(options: TileScrollRigOptions = {}) {
    this.options = options;
  }

  mount(host: HTMLElement, scrollBounds: HTMLElement) {
    this.host = host;
    this.scrollBounds = scrollBounds;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.createRenderer();
    this.createScene();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(host);
    this.intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        this.isVisible = entry.isIntersecting;
        if (this.isVisible) {
          this.playVideos();
          this.start();
        } else {
          this.pauseVideos();
        }
      },
      { threshold: 0.01 },
    );
    this.intersectionObserver.observe(host);
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.canvas?.addEventListener("pointermove", this.onPointerMove);
    this.canvas?.addEventListener("pointerleave", this.onPointerLeave);
    this.updateTargetProgress();
    this.resize();
    this.start();
  }

  destroy() {
    window.removeEventListener("scroll", this.onScroll);
    this.canvas?.removeEventListener("pointermove", this.onPointerMove);
    this.canvas?.removeEventListener("pointerleave", this.onPointerLeave);
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    cancelAnimationFrame(this.animationFrame);
    this.pauseVideos();
    this.disposeScene();
    this.renderer?.dispose();
    this.canvas?.remove();
    this.renderer = null;
    this.canvas = null;
    this.host = null;
    this.scrollBounds = null;
  }

  private createRenderer() {
    this.canvas = document.createElement("canvas");
    this.canvas.setAttribute("aria-hidden", "true");
    this.canvas.className = "absolute inset-0 size-full";
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.domElement.className = this.canvas.className;
    this.canvas = this.renderer.domElement;
    this.host?.append(this.canvas);
  }

  private createScene() {
    this.camera.position.set(0, 0.5, 8.5);
    this.scene.add(this.tileGroup, this.swatchGroup, this.cadGroup);
    this.scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(3, 5, 6);
    this.scene.add(keyLight);

    this.createTiles();
    this.createSwatches();
    this.createMediaPlanes();
  }

  private createTiles() {
    const geometry = new THREE.ExtrudeGeometry(createSteppedShape(), {
      depth: 0.32,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.08,
      bevelThickness: 0.08,
      curveSegments: 2,
    });
    geometry.center();
    this.geometries.push(geometry);

    const positions = [
      [-1.6, 0.8, 0.2],
      [0, 1.0, 0.45],
      [1.6, 0.75, 0.15],
      [-0.8, -0.75, 0.35],
      [0.9, -0.65, 0.05],
    ] as const;

    positions.forEach(([x, y, z], index) => {
      const material = new THREE.MeshStandardMaterial({
        color: COLORS[index],
        roughness: index === 4 ? 0.32 : 0.62,
        metalness: index === 4 ? 0.18 : 0,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.rotation.z = (index - 2) * 0.08;
      mesh.userData.label = ["Lime finish", "Cobalt finish", "Clay finish", "Porcelain finish", "Graphite finish"][index];
      this.tileGroup.add(mesh);
      this.materials.push(material);
      this.tilePieces.push({
        mesh,
        origin: mesh.position.clone(),
        rotation: mesh.rotation.z,
      });
    });
  }

  private createSwatches() {
    const geometry = new THREE.BoxGeometry(1.15, 1.65, 0.14);
    this.geometries.push(geometry);
    COLORS.slice(0, 4).forEach((color, index) => {
      const material = new THREE.MeshStandardMaterial({ color, roughness: 0.55 });
      const card = new THREE.Mesh(geometry, material);
      card.position.set((index - 1.5) * 1.25, 0, 0);
      card.rotation.z = (index - 1.5) * 0.14;
      card.userData.label = ["Brighter lime", "Industrial blue", "Earth clay", "Soft porcelain"][index];
      this.swatchGroup.add(card);
      this.materials.push(material);
      this.swatchCards.push(card);
    });
  }

  private createMediaPlanes() {
    const loader = new THREE.TextureLoader();
    const cadTexture = loader.load(mediaPath("/assets/ref-cad.jpg"));
    cadTexture.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(cadTexture);
    const cadReference = new THREE.Mesh(
      new THREE.PlaneGeometry(5.5, 3.25),
      new THREE.MeshBasicMaterial({ map: cadTexture, transparent: true, opacity: 0 }),
    );
    this.cadReferenceMaterial = cadReference.material;
    this.cadGroup.add(cadReference);
    this.geometries.push(cadReference.geometry);
    this.materials.push(cadReference.material);

    this.cadVideo = createVideo(mediaPath("/assets/cad-screen.mp4"));
    const cadVideoTexture = new THREE.VideoTexture(this.cadVideo);
    cadVideoTexture.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(cadVideoTexture);
    this.cadMaterial = new THREE.MeshBasicMaterial({ map: cadVideoTexture, transparent: true, opacity: 0 });
    const cadVideoPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 3.25), this.cadMaterial);
    this.cadGroup.add(cadVideoPlane);
    this.geometries.push(cadVideoPlane.geometry);
    this.materials.push(this.cadMaterial);

    this.waterVideo = createVideo(mediaPath("/assets/waterjet-loop.mp4"));
    const waterTexture = new THREE.VideoTexture(this.waterVideo);
    waterTexture.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(waterTexture);
    this.waterMaterial = new THREE.MeshBasicMaterial({ map: waterTexture, transparent: true, opacity: 0 });
    const waterPlane = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 3.65), this.waterMaterial);
    this.cadGroup.add(waterPlane);
    this.geometries.push(waterPlane.geometry);
    this.materials.push(this.waterMaterial);
    waterPlane.position.z = 0.08;
  }

  private updateTargetProgress() {
    if (!this.scrollBounds) return;
    const rect = this.scrollBounds.getBoundingClientRect();
    const start = window.scrollY + rect.top;
    const travel = Math.max(this.scrollBounds.offsetHeight - window.innerHeight, 1);
    this.targetProgress = clamp((window.scrollY - start) / travel);
  }

  private start() {
    if (this.animationFrame || !this.isVisible) return;
    this.animationFrame = requestAnimationFrame(this.render);
  }

  private readonly render = () => {
    this.animationFrame = 0;
    if (!this.renderer || !this.isVisible) return;
    this.progress = this.reducedMotion ? this.targetProgress : THREE.MathUtils.lerp(this.progress, this.targetProgress, 0.075);
    this.options.onProgress?.(this.progress);
    this.animateScene(this.progress);
    this.renderer.render(this.scene, this.camera);
    this.animationFrame = requestAnimationFrame(this.render);
  };

  private animateScene(progress: number) {
    const lockUp = smoothstep(clamp(progress / 0.35));
    const swatches = smoothstep(clamp((progress - 0.28) / 0.42));
    const media = smoothstep(clamp((progress - 0.68) / 0.32));

    this.tilePieces.forEach((piece, index) => {
      const spread = 1 - lockUp;
      piece.mesh.position.x = piece.origin.x + (index - 2) * 0.42 * spread;
      piece.mesh.position.y = piece.origin.y + Math.sin(index * 1.7) * 0.28 * spread;
      piece.mesh.position.z = piece.origin.z + (index % 2 ? 0.35 : -0.15) * spread;
      piece.mesh.rotation.z = piece.rotation + (index - 2) * 0.3 * spread;
      piece.mesh.scale.setScalar(0.82 + lockUp * 0.18);
      piece.mesh.material.wireframe = media > 0.45;
      piece.mesh.material.opacity = 1 - media * 0.78;
      piece.mesh.material.transparent = media > 0;
    });

    this.swatchGroup.visible = swatches > 0.01 && media < 0.8;
    this.swatchCards.forEach((card, index) => {
      card.position.y = (index % 2 ? 0.12 : -0.12) * swatches;
      card.position.z = 0.35 + index * 0.05;
      card.rotation.z = (index - 1.5) * 0.14 + (index - 1.5) * 0.16 * (1 - swatches);
      card.material.opacity = swatches;
      card.material.transparent = true;
    });

    this.cadGroup.position.z = -0.1;
    if (this.cadReferenceMaterial) this.cadReferenceMaterial.opacity = media * 0.28;
    if (this.cadMaterial) this.cadMaterial.opacity = media * (1 - smoothstep(clamp((media - 0.45) / 0.55)));
    if (this.waterMaterial) this.waterMaterial.opacity = smoothstep(clamp((media - 0.25) / 0.75));
    this.cadGroup.rotation.y = (1 - media) * 0.12;
    this.camera.position.x = media * 0.35;
    this.camera.position.y = 0.45 + media * 0.2;
    this.camera.lookAt(0, 0, 0);
  }

  private updateHover() {
    if (!this.renderer) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects([...this.tileGroup.children, ...this.swatchGroup.children]);
    const label = hits[0]?.object.userData.label;
    this.setHovered(typeof label === "string" ? label : null);
  }

  private setHovered(label: string | null) {
    if (this.hoveredLabel === label) return;
    this.hoveredLabel = label;
    this.options.onHover?.(label);
  }

  private playVideos() {
    void this.waterVideo?.play().catch(() => undefined);
    void this.cadVideo?.play().catch(() => undefined);
  }

  private pauseVideos() {
    this.waterVideo?.pause();
    this.cadVideo?.pause();
  }

  private resize() {
    if (!this.renderer || !this.host) return;
    const width = Math.max(this.host.clientWidth, 1);
    const height = Math.max(this.host.clientHeight, 1);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  private disposeScene() {
    this.geometries.forEach((geometry) => geometry.dispose());
    this.materials.forEach((material) => material.dispose());
    this.textures.forEach((texture) => texture.dispose());
    this.scene.clear();
    this.tilePieces = [];
    this.swatchCards = [];
  }
}
