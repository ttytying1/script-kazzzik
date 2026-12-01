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
| 01 | `01-vanilla-stone` | Vanilla Stone | The real Minecraft look: dirt-tiled panorama, chunky 3px bevels, pixel textures and hard drop-shadowed text. Nothing rounded, nothing blurred. |
| 02 | `02-deepslate-dark` | Deepslate Dark | Same pixel-authentic construction in a dark deepslate palette, the way a dark-mode resource pack would do it. |
| 03 | `03-nether-pixel` | Nether Pixel | Netherrack and basalt pixel textures with ember accents. Busier than the top two, same construction. |
| 04 | `04-obsidian-glass` | Obsidian Glass | Modern reinterpretation: frosted glass, animated panorama, live tooltips. Polished, but reads as an app rather than Minecraft. |
| 05 | `05-redstone-neon` | Redstone Neon | Neon glass variant with glowing redstone accents. Same drift away from the game's visual language. |
| 06 | `06-emerald-flat` | Emerald Flat | Clean flat design, solid colours, no texture or animation. Readable but unremarkable. |
| 07 | `07-sandstone-basic` | Sandstone Basic | Beige low-contrast theme. Text and slots are legible but the palette washes out. |
| 08 | `08-grey-box` | Grey Box | Greybox mock-up: borders and labels only, no icons, no polish. Layout proof, nothing more. |
| 09 | `09-wireframe` | Wireframe | Dashed wireframe with slot numbers. Communicates structure, looks unfinished on purpose. |
| 10 | `10-plain-html` | Plain HTML | Deliberate worst case: no stylesheet at all, browser defaults only. Baseline to compare the rest against. |

Ranks 01-03 are the pixel-authentic tier: tiled 16x16 block textures, 3px raised/sunken bevels, hard drop-shadowed text, no rounded corners and no blur.
Ranks 04-05 are polished but modern -- glass and neon -- which reads as a slick app rather than as Minecraft, so they sit below the authentic sets.
Ranks 06-07 are flat and functional. Ranks 08-10 degrade on purpose: greybox, wireframe, then unstyled HTML as the baseline.

## Notes

- Every texture is a 16x16 pixel grid generated in Python and inlined as an SVG data URI, then tiled and scaled with `image-rendering: pixelated`. No game textures, fonts or other assets are copied, so this is concept art rather than a reskin.
- Static mock-ups: buttons and slots are styled and hoverable but not wired to logic.
- Not affiliated with or endorsed by Mojang or Microsoft.
