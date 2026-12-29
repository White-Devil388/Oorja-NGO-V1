# Oorja Health Care Foundation — `.glb` 3D Model Specs & Copy-Paste Prompts

Use this file to generate or commission the 3D `.glb` models for the **Beej se Oorja** website. You can paste each prompt directly into tools like **Meshy.ai, Tripo3D, Rodin (Hyper3D), Blender, or a 3D artist brief**.

Place the final compressed files inside:
```text
public/models/
```

---

## Global Technical Rules (MANDATORY for all models)

| Setting | Requirement | Why |
|---|---|---|
| File format | **`.glb` (binary glTF 2.0)** | Single fast-loading file |
| Compression | **Draco compressed** | Small size, smooth mobile scroll |
| Coordinate system | **Y-up, Front facing +Z** | Matches Three.js / React Three Fiber |
| Pivot / Origin | **Bottom-center at `(0, 0, 0)`** (for `seed.glb`, center at `(0,0,0)`) | Places cleanly on the ground |
| Textures | **1K (`1024×1024`) max, embedded PBR** (Base Color, Normal, Roughness) | Prevents Android GPU memory crashes |
| Lighting baked in? | **No** (no background, no floor plane, no cameras, no lights) | Scene lighting handles sunrise & shadows |
| Style | **Hopeful, warm, clean, semi-realistic stylized PBR** | Cohesive look across all sections |
| Color palette | Forest `#0F3D2E`, Leaf `#4C9A5B`, Marigold `#F59E0B`, Saffron `#E8622C`, Cream `#FFF8EC` | Matches brand UI |
| File size target | **Under 1.0–1.5 MB per file** (total < 5 MB) | Fast load on 4G mobile |

> **Compression command (after exporting `.glb`):**
> ```bash
> npx @gltf-transform/cli optimize input.glb output.glb --compress draco --texture-size 1024
> ```

---

## 1. `seed.glb` — Glowing Seed of Light (Hero & About)
- **File path:** `public/models/seed.glb`
- **Target triangles:** `2,000 – 6,000`
- **Target size:** `< 500 KB`
- **Height / Scale:** `~0.8 units` tall, pivot centered at `(0, 0, 0)`
- **Copy-paste prompt:**
  > Semi-realistic 3D organic teardrop plant seed glowing softly with warm golden marigold energy (`#F59E0B`), delicate translucent amber outer shell with subtle botanical vein ridges, warm inner light core, smooth PBR textures, clean topology, isolated single object, no background, no floor, centered pivot, game-ready glTF asset.

---

## 2. `tree.glb` — Full Community Tree (Plantation & Donate)
- **File path:** `public/models/tree.glb`
- **Target triangles:** `12,000 – 20,000`
- **Target size:** `< 1.5 MB`
- **Height / Scale:** `~4.0 – 4.5 units` tall, trunk bottom at `(0, 0, 0)`
- **Copy-paste prompt:**
  > Hopeful, lush semi-realistic Indian banyan/neem-inspired shade tree with organically curving textured brown bark trunk, subtle flared roots at base, 5–6 graceful spreading branches, full rounded canopy made of layered soft green leaf clusters (`#4C9A5B`, `#2E7D4A`, `#74BC80`), subtle warm sunrise feel, PBR bark and foliage textures, no ground plane, no grass patch, no background, bottom-center pivot at (0,0,0), mobile-optimized glTF asset.

---

## 3. `camp-tent.glb` — Village Health Camp Tent & Medical Kit
- **File path:** `public/models/camp-tent.glb`
- **Target triangles:** `8,000 – 14,000`
- **Target size:** `< 1.2 MB`
- **Height / Scale:** `~2.2 units` tall, `~2.8 units` wide, bottom at `(0, 0, 0)`
- **Copy-paste prompt:**
  > Clean, welcoming village medical health camp canopy tent made of warm cream canvas fabric (`#FFF8EC`) with forest green trim (`#0F3D2E`), open front, neat saffron medical cross emblem (`#E8622C`) on top front flap, small white first-aid medical kit box placed beside the entrance, subtle realistic woven fabric PBR texture, hopeful community clinic vibe, no ground plane, no background, bottom-center pivot, mobile-optimized glTF asset.

---

## 4. `herbs.glb` — Ayurvedic / Herbal Cluster (Tulsi, Neem, Aloe + Mortar & Pestle)
- **File path:** `public/models/herbs.glb`
- **Target triangles:** `6,000 – 12,000`
- **Target size:** `< 1.0 MB`
- **Height / Scale:** `~1.5 units` tall, `~2.4 units` wide, bottom at `(0, 0, 0)`
- **Copy-paste prompt:**
  > Clean semi-realistic Ayurvedic herbal wellness arrangement: carved grey stone mortar and pestle in the center surrounded by fresh green Tulsi plant, small Aloe vera rosette, and Neem leaf sprig, natural organic PBR stone and leaf textures, calm hopeful mood, isolated cluster, no table, no floor plane, no background, bottom-center pivot, mobile-optimized glTF asset.

---

## Checklist Before Sending Files Back
- [ ] All filenames exact: `seed.glb`, `tree.glb`, `camp-tent.glb`, `herbs.glb`
- [ ] No floor planes, sky domes, lights, or cameras inside the `.glb`
- [ ] Upright (**Y-up**), textures **≤ 1024px**, total folder size **< 5 MB**
- [ ] Draco compressed
