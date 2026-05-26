import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    let blobUrl = "";

    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc?v=2",
        "MyCharacter12"
      );
      blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      const gltf = await loader.loadAsync(blobUrl);
      const character = gltf.scene;
      await renderer.compileAsync(character, camera, scene);

      character.traverse((child) => {
        if (!(child instanceof THREE.Mesh) || Array.isArray(child.material)) {
          return;
        }

        const mesh = child;
        const material = mesh.material.clone() as THREE.MeshStandardMaterial;

        if (mesh.name === "BODY.SHIRT") {
          material.color = new THREE.Color("#8B4513");
          mesh.material = material;
        } else if (mesh.name === "Pant") {
          material.color = new THREE.Color("#000000");
          mesh.material = material;
        }

        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = true;
      });

      setCharTimeline(character, camera);
      setAllTimeline();
      character.getObjectByName("footR")!.position.y = 3.36;
      character.getObjectByName("footL")!.position.y = 3.36;

      dracoLoader.dispose();
      return gltf;
    } catch (err) {
      console.error("Error loading GLTF model:", err);
      dracoLoader.dispose();
      return null;
    } finally {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    }
  };

  return { loadCharacter };
};

export default setCharacter;
