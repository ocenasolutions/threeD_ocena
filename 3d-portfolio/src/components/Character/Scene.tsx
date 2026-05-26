import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/useLoading";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../utils/loadingProgress";

type ScreenLightMaterial = THREE.MeshStandardMaterial & {
  emissiveIntensity: number;
  opacity: number;
};

type ScreenLightObject = THREE.Object3D & {
  material: ScreenLightMaterial;
};

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();

  useEffect(() => {
    let isDisposed = false;
    const canvasElement = canvasDiv.current;
    if (!canvasElement) return;

    const rect = canvasElement.getBoundingClientRect();
    const container = { width: rect.width, height: rect.height };
    const aspect = container.width / container.height;
    const scene = sceneRef.current;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setSize(container.width, container.height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    canvasElement.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.z = 10;
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: ScreenLightObject | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let currentCharacter: THREE.Object3D | null = null;
    let hoverCleanup: (() => void) | undefined;
    let introTimeout: ReturnType<typeof setTimeout> | null = null;

    const clock = new THREE.Clock();
    const light = setLighting(scene);
    const progress = setProgress(setLoading);
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    loadCharacter().then((gltf) => {
      if (!gltf || isDisposed) return;

      const animations = setAnimations(gltf);
      if (hoverDivRef.current) {
        hoverCleanup = animations.hover(gltf, hoverDivRef.current);
      }
      mixer = animations.mixer;
      currentCharacter = gltf.scene;
      scene.add(currentCharacter);
      headBone = currentCharacter.getObjectByName("spine006") || null;
      screenLight =
        (currentCharacter.getObjectByName("screenlight") as ScreenLightObject | null) ||
        null;

      progress.loaded().then(() => {
        if (isDisposed) return;
        introTimeout = setTimeout(() => {
          if (isDisposed) return;
          light.turnOnLights();
          animations.startIntro();
        }, 2500);
      });
    });

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => {
        mouse = { x, y };
      });
    };

    const onTouchMove = (event: TouchEvent) => {
      handleTouchMove(event, (x, y) => {
        mouse = { x, y };
      });
    };

    let debounce: ReturnType<typeof setTimeout> | null = null;
    const landingDiv = document.getElementById("landingDiv");

    const onTouchStart = () => {
      debounce = setTimeout(() => {
        landingDiv?.addEventListener("touchmove", onTouchMove);
      }, 200);
    };

    const onTouchEnded = () => {
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    const onResize = () => {
      if (currentCharacter) {
        handleResize(renderer, camera, canvasDiv, currentCharacter);
      }
    };

    document.addEventListener("mousemove", onMouseMove);
    landingDiv?.addEventListener("touchstart", onTouchStart);
    landingDiv?.addEventListener("touchend", onTouchEnded);
    window.addEventListener("resize", onResize);

    let animationFrameId = 0;
    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);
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
      mixer?.update(delta);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      if (debounce) {
        clearTimeout(debounce);
      }
      if (introTimeout) {
        clearTimeout(introTimeout);
      }
      hoverCleanup?.();
      if (currentCharacter) {
        scene.remove(currentCharacter);
      }
      window.cancelAnimationFrame(animationFrameId);
      scene.clear();
      renderer.dispose();
      document.removeEventListener("mousemove", onMouseMove);
      landingDiv?.removeEventListener("touchstart", onTouchStart);
      landingDiv?.removeEventListener("touchend", onTouchEnded);
      landingDiv?.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
      if (canvasElement.contains(renderer.domElement)) {
        canvasElement.removeChild(renderer.domElement);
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
