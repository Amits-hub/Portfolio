import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    const containerEl = canvasDiv.current;
    if (!containerEl) return;

    let isDisposed = false;
    let animFrameId = 0;
    let introTimeout: number | undefined;
    let cleanupHover: (() => void) | undefined;
    let cleanupScroll: (() => void) | undefined;
    let loadedCharacter: THREE.Object3D | null = null;

    const rect = containerEl.getBoundingClientRect();
    const container = {
      width: Math.max(rect.width, 1),
      height: Math.max(rect.height, 1),
    };
    const aspect = container.width / container.height;
    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setSize(container.width, container.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = aspect < 1 ? Math.max(0.55, aspect * 1.15) : 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | undefined;

    const clock = new THREE.Clock();

    const light = setLighting(scene);
    const progress = setProgress((value) => {
      if (!isDisposed) setLoading(value);
    });
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    const onResize = () => {
      if (loadedCharacter) {
        cleanupScroll?.();
        cleanupScroll = handleResize(renderer, camera, canvasDiv, loadedCharacter);
      }
    };

    loadCharacter().then((gltf) => {
      if (isDisposed || !gltf) return;
      const animations = setAnimations(gltf);
      if (hoverDivRef.current) {
        cleanupHover = animations.hover(gltf, hoverDivRef.current);
      }
      mixer = animations.mixer;
      loadedCharacter = gltf.scene;
      scene.add(loadedCharacter);
      headBone = loadedCharacter.getObjectByName("spine006") || null;
      screenLight = loadedCharacter.getObjectByName("screenlight") || null;
      progress.loaded().then(() => {
        if (isDisposed) return;
        introTimeout = window.setTimeout(() => {
          if (isDisposed) return;
          light.turnOnLights();
          animations.startIntro();
        }, 2500);
      });
      window.addEventListener("resize", onResize);
    });

    let mouse = { x: 0, y: 0 },
      interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => (mouse = { x, y }));
    };
    const onTouchMove = (e: TouchEvent) => {
      handleTouchMove(e, (x, y) => (mouse = { x, y }));
    };
    let debounce: number | undefined;
    let touchTarget: HTMLElement | null = null;
    const onTouchStart = (event: TouchEvent) => {
      touchTarget = event.target as HTMLElement;
      debounce = window.setTimeout(() => {
        touchTarget?.addEventListener("touchmove", onTouchMove);
      }, 200);
    };

    const onTouchEnd = () => {
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart);
      landingDiv.addEventListener("touchend", onTouchEnd);
    }
    const animate = () => {
      if (isDisposed) return;
      animFrameId = requestAnimationFrame(animate);
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      const delta = clock.getDelta();
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animFrameId);
      clearTimeout(debounce);
      clearTimeout(introTimeout);
      progress.cancel();
      cleanupScroll?.();
      cleanupHover?.();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      touchTarget?.removeEventListener("touchmove", onTouchMove);
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
      scene.clear();
      renderer.dispose();
      if (renderer.domElement.parentElement === containerEl) {
        containerEl.removeChild(renderer.domElement);
      }
    };
  }, [setLoading]);

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;