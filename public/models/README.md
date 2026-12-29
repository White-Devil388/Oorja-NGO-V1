# Optional Realistic 3D Models (`.glb`)

Place your licensed, **Draco-compressed** `.glb` models in this folder to automatically replace the built-in procedural 3D scenes:

- `seed.glb` — glowing seed / sprout hero object
- `tree.glb` — realistic community tree with branches & leaves
- `camp-tent.glb` — village health camp tent & medical kit
- `herbs.glb` — Tulsi, Neem, Aloe vera & mortar/pestle cluster

## Performance Budget (for smooth Android mobile scroll)
- Target **5k–20k triangles** per model
- Textures **max 1024×1024** (WebP or KTX2 preferred)
- Compress with Draco before copying here:
  ```bash
  npx @gltf-transform/cli optimize input.glb tree.glb --compress draco --texture-size 1024
  ```

After placing your files here, set `ENABLE_EXTERNAL_MODELS = true` inside `src/three/GLBModelSlot.jsx`.
