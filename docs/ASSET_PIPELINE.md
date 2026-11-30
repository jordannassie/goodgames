# Asset pipeline

Drop finished files into `public/assets`. Game modules point at stable paths, so a replacement does not require a code change when the filename stays the same.

| Directory | Use |
| --- | --- |
| `characters` | GLB characters, including Mixamo skeletons exported from Blender |
| `environments` | HDR or GLB sets |
| `models` | Props and vehicles, glTF or GLB |
| `textures` | PBR maps |
| `audio` | Howler sources. The current cues are synthesized tones |
| `covers` | Portrait catalog art |
| `screenshots` | Wide stills used on detail pages |
| `animations` | Clips that are not already embedded in a GLB |

## Tools

- **ChatGPT Images** — covers and stills. Export without baked-in title text. The site renders the name in HTML.
- **Meshy AI** — generate a GLB, then save it to the slot in `src/shared/asset-loading/index.ts`.
- **Blender** — cleanup, scale to meters, and export glTF binary.
- **Mixamo** — bind a humanoid or creature, download the FBX, and re-export a GLB from Blender into `public/assets/characters`.

Rocket reads `/assets/models/rocket/spacecraft.glb`. If the request 404s, the scene keeps the temporary craft. Jungle Run and Gold Rush reserve `/assets/characters/kiri.glb` and `/assets/characters/pell.glb`.

Keep textures at power-of-two sizes where possible, and prefer meshes that stay under a few hundred thousand triangles for phones. The hero canvas is disabled on small screens and when the visitor asks for reduced motion.
