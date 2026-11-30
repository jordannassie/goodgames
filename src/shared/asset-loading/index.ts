export type ModelSlot = {
  id: string;
  src: string;
  source: "Meshy AI" | "Blender" | "Mixamo" | "ChatGPT Images" | "Placeholder";
  kind: "glb" | "gltf" | "texture" | "audio" | "image";
  notes: string;
};

export const modelSlots: ModelSlot[] = [
  {
    id: "rocket.spacecraft",
    src: "/assets/models/rocket/spacecraft.glb",
    source: "Placeholder",
    kind: "glb",
    notes: "Replace with a GLB from Blender or Meshy. The Rocket demonstration loads this path when the file exists.",
  },
  {
    id: "jungle.kiri",
    src: "/assets/characters/kiri.glb",
    source: "Placeholder",
    kind: "glb",
    notes: "Original runner. A Mixamo skeleton can be bound in Blender and exported to this path.",
  },
  {
    id: "gold.pell",
    src: "/assets/characters/pell.glb",
    source: "Placeholder",
    kind: "glb",
    notes: "Brass prospector automaton.",
  },
];

export async function probeAsset(src: string) {
  if (typeof window === "undefined") return false;
  try {
    const response = await fetch(src, { method: "HEAD" });
    return response.ok;
  } catch {
    return false;
  }
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${src}`));
    image.src = src;
  });
}
