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

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            const skinMaterial = new THREE.MeshStandardMaterial({
              color: "#e0a988",
              roughness: 0.55,
              metalness: 0.02,
            });
            const shirtMaterial = new THREE.MeshStandardMaterial({
              color: "#28223a",
              roughness: 0.7,
              metalness: 0.05,
            });
            const pantMaterial = new THREE.MeshStandardMaterial({
              color: "#151622",
              roughness: 0.8,
              metalness: 0.04,
            });
            const shoeMaterial = new THREE.MeshStandardMaterial({
              color: "#1b1824",
              roughness: 0.5,
              metalness: 0.1,
            });
            const soleMaterial = new THREE.MeshStandardMaterial({
              color: "#dcd7e6",
              roughness: 0.6,
              metalness: 0.02,
            });
            const propMaterial = new THREE.MeshStandardMaterial({
              color: "#16121f",
              roughness: 0.65,
              metalness: 0.15,
            });

            const partMaterials: Record<string, THREE.MeshStandardMaterial> = {
              Plane007: skinMaterial,
              Ear001: skinMaterial,
              Neck: skinMaterial,
              Hand: skinMaterial,
              BODYSHIRT: shirtMaterial,
              Pant: pantMaterial,
              Shoe: shoeMaterial,
              Sole: soleMaterial,
              Cube002: propMaterial,
              Plane003: propMaterial,
            };

            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                const normName = mesh.name.replace(/\./g, "");
                if (partMaterials[normName]) {
                  mesh.material = partMaterials[normName];
                }
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });
            await renderer.compileAsync(character, camera, scene);
            resolve(gltf);
            URL.revokeObjectURL(blobUrl);
            setCharTimeline(character, camera);
            setAllTimeline();
            const footR = character.getObjectByName("footR");
            const footL = character.getObjectByName("footL");
            if (footR) footR.position.y = 3.36;
            if (footL) footL.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            URL.revokeObjectURL(blobUrl);
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
