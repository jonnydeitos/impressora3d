import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-model-viewer-3d',
  standalone: true,
  templateUrl: './model-viewer-3d.component.html',
  styles: `
    :host {
      display: block;
    }

    .viewer-canvas {
      position: relative;
    }

    .viewer-canvas canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
})
export class ModelViewer3dComponent implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('canvasContainer') canvasContainer!: ElementRef<HTMLDivElement>;
  @Input({ required: true }) meshColor = 0x10b981;

  loading = true;
  rotationActive = true;

  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private renderer?: THREE.WebGLRenderer;
  private pivot?: THREE.Group;
  private currentMesh?: THREE.Mesh;
  private gridHelper?: THREE.GridHelper;
  private animationFrameId?: number;
  private resizeObserver?: ResizeObserver;
  private isDragging = false;
  private previousMouse = { x: 0, y: 0 };
  private readonly lookAtTarget = new THREE.Vector3(0, 0, 0);
  private readonly defaultCameraPosition = new THREE.Vector3(0, 0.8, 5.5);

  private readonly onMouseDown = () => {
    this.isDragging = true;
  };
  private readonly onMouseUp = () => {
    this.isDragging = false;
  };
  private readonly onMouseMove = (e: MouseEvent) => {
    if (!this.isDragging || !this.pivot) return;
    const container = this.canvasContainer?.nativeElement;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    this.pivot.rotation.y += (x - this.previousMouse.x) * 0.005;
    this.pivot.rotation.x += (y - this.previousMouse.y) * 0.005;
    this.previousMouse = { x, y };
  };
  private readonly onTouchStart = (e: TouchEvent) => {
    this.isDragging = true;
    const touch = e.touches[0];
    this.previousMouse = { x: touch.clientX, y: touch.clientY };
  };
  private readonly onTouchMove = (e: TouchEvent) => {
    if (!this.isDragging || !this.pivot) return;
    const touch = e.touches[0];
    this.pivot.rotation.y += (touch.clientX - this.previousMouse.x) * 0.005;
    this.pivot.rotation.x += (touch.clientY - this.previousMouse.y) * 0.005;
    this.previousMouse = { x: touch.clientX, y: touch.clientY };
  };
  private readonly onTouchEnd = () => {
    this.isDragging = false;
  };

  ngAfterViewInit(): void {
    requestAnimationFrame(() => this.initViewer());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['meshColor'] && this.currentMesh && !changes['meshColor'].firstChange) {
      (this.currentMesh.material as THREE.MeshStandardMaterial).color.setHex(this.meshColor);
    }
  }

  ngOnDestroy(): void {
    this.disposeViewer();
  }

  changeMaterialColor(hexColor: string): void {
    if (!this.currentMesh) return;
    const color = parseInt(hexColor.replace('#', ''), 16);
    (this.currentMesh.material as THREE.MeshStandardMaterial).color.setHex(color);
  }

  resetCamera(): void {
    if (this.camera && this.pivot) {
      this.pivot.rotation.set(0, 0, 0);
      this.frameCamera();
    }
  }

  toggleRotation(): boolean {
    this.rotationActive = !this.rotationActive;
    return this.rotationActive;
  }

  private initViewer(): void {
    const container = this.canvasContainer.nativeElement;
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) {
      requestAnimationFrame(() => this.initViewer());
      return;
    }

    this.loading = true;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x070a08, 0.03);

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.setClearColor(0x070a08, 1);
    container.appendChild(this.renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    this.scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(4, 8, 6);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x10b981, 0.55);
    fillLight.position.set(-6, 2, -4);
    this.scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x6ee7b7, 0.35);
    rimLight.position.set(0, -2, -8);
    this.scene.add(rimLight);

    const geometry = new THREE.TorusKnotGeometry(1.2, 0.38, 150, 20);
    geometry.computeBoundingBox();
    const center = new THREE.Vector3();
    geometry.boundingBox!.getCenter(center);
    geometry.translate(-center.x, -center.y, -center.z);

    const material = new THREE.MeshStandardMaterial({
      color: this.meshColor,
      roughness: 0.28,
      metalness: 0.82,
      flatShading: true,
    });

    this.currentMesh = new THREE.Mesh(geometry, material);

    this.pivot = new THREE.Group();
    this.pivot.add(this.currentMesh);
    this.scene.add(this.pivot);

    const box = new THREE.Box3().setFromObject(this.currentMesh);
    const size = box.getSize(new THREE.Vector3());
    this.gridHelper = new THREE.GridHelper(10, 20, 0x10b981, 0x1b241f);
    this.gridHelper.position.y = -size.y / 2 - 0.2;
    this.scene.add(this.gridHelper);

    this.frameCamera();

    container.addEventListener('mousedown', this.onMouseDown);
    container.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mouseup', this.onMouseUp);
    container.addEventListener('touchstart', this.onTouchStart, { passive: true });
    container.addEventListener('touchmove', this.onTouchMove, { passive: true });
    container.addEventListener('touchend', this.onTouchEnd);

    this.resizeObserver = new ResizeObserver(() => this.onResize());
    this.resizeObserver.observe(container);

    setTimeout(() => (this.loading = false), 600);
    this.animate();
  }

  private frameCamera(resetRotation = true): void {
    if (!this.camera || !this.currentMesh || !this.pivot) return;

    if (resetRotation) {
      this.pivot.rotation.set(0, 0, 0);
    }

    const box = new THREE.Box3().setFromObject(this.currentMesh);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    const fovRad = (this.camera.fov * Math.PI) / 180;
    const distance = (maxDim / 2 / Math.tan(fovRad / 2)) * 1.55;

    this.lookAtTarget.set(0, 0, 0);
    this.defaultCameraPosition.set(0, maxDim * 0.12, distance);

    this.camera.position.copy(this.defaultCameraPosition);
    this.camera.lookAt(this.lookAtTarget);
    this.camera.updateProjectionMatrix();
  }

  private animate = (): void => {
    this.animationFrameId = requestAnimationFrame(this.animate);
    if (this.rotationActive && !this.isDragging && this.pivot) {
      this.pivot.rotation.y += 0.008;
    }
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  };

  private onResize(): void {
    const container = this.canvasContainer?.nativeElement;
    if (!container || !this.camera || !this.renderer) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.frameCamera(false);
  }

  private disposeViewer(): void {
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);

    const container = this.canvasContainer?.nativeElement;
    if (container) {
      container.removeEventListener('mousedown', this.onMouseDown);
      container.removeEventListener('mousemove', this.onMouseMove);
      container.removeEventListener('touchstart', this.onTouchStart);
      container.removeEventListener('touchmove', this.onTouchMove);
      container.removeEventListener('touchend', this.onTouchEnd);
      container.querySelectorAll('canvas').forEach((c) => c.remove());
    }

    window.removeEventListener('mouseup', this.onMouseUp);
    this.resizeObserver?.disconnect();

    this.currentMesh?.geometry.dispose();
    if (this.currentMesh?.material instanceof THREE.Material) {
      this.currentMesh.material.dispose();
    }
    this.renderer?.dispose();
  }
}
