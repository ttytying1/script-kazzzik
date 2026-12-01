# Minecraft client UI kit

Ten self-contained HUD / GUI / main-menu sets for a Minecraft client, ranked best (01) to worst (10).

Open `index.html` at the top level for a gallery that links every page, or open any folder's files directly. No build step, no network, no dependencies.

## Each folder contains

| File | Screen |
|---|---|
| `index.html` | Main menu |
| `hud.html` | In-game HUD (hotbar, health, hunger, armour, XP, chat, effects, boss bar, F3 overlay) |
| `gui.html` | Inventory GUI (armour, crafting, 27 slots, hotbar, tooltip) |
| `style.css` | Theme stylesheet (rank 10 has none, on purpose) |

## Ranking

| Rank | Folder | Theme | Why it sits here |
|---|---|---|---|
| 01 | `01-obsidian-glass` | Obsidian Glass | Frosted dark glass, animated panorama, full HUD and a complete inventory with crafting, armour and live tooltips. |
| 02 | `02-redstone-neon` | Redstone Neon | High-contrast neon take: glowing redstone accents, scanline panorama, same complete HUD and GUI coverage. |
| 03 | `03-nether-ember` | Nether Ember | Warm basalt and ember palette with soft bloom. Slightly busier than the top two, still fully featured. |
| 04 | `04-emerald-flat` | Emerald Flat | Clean flat design, solid colours, no blur or animation. Readable but unremarkable. |
| 05 | `05-vanilla-plus` | Vanilla Plus | Closest to stock: grey stone panels with a small amount of modern spacing and hover states. |
| 06 | `06-stone-classic` | Stone Classic | Hard-edged grey boxes, no rounding, minimal hierarchy. Functional, flat, plain. |
| 07 | `07-sandstone-basic` | Sandstone Basic | Beige low-contrast theme. Text and slots are legible but the palette washes out. |
| 08 | `08-grey-box` | Grey Box | Greybox mock-up: borders and labels only, no icons, no polish. Layout proof, nothing more. |
| 09 | `09-wireframe` | Wireframe | Dashed wireframe with slot numbers. Communicates structure, looks unfinished on purpose. |
| 10 | `10-plain-html` | Plain HTML | Deliberate worst case: no stylesheet at all, browser defaults only. Baseline to compare the rest against. |

Ranks 01-03 are the polished tier (blur, animation, SVG items, tooltips, responsive).
Ranks 04-07 are flat and functional. Ranks 08-10 degrade on purpose: greybox, wireframe, then unstyled HTML as the baseline.

## Notes

- Visuals are CSS and inline SVG written from scratch. No game textures, fonts or other assets are copied, so this is concept art rather than a reskin.
- Static mock-ups: buttons and slots are styled and hoverable but not wired to logic.
- Not affiliated with or endorsed by Mojang or Microsoft.
