## Personal Hub & Portfolio

A portfolio site and collection of interactive tools built with React, TypeScript, and a Node/Express backend.

Includes a Warhammer 40K army builder, Pokemon TCG tracker, todo app, rate limiter demo, and more.

**Disclaimer:** All Warhammer 40K images and related content belong to Games Workshop. This project is non-commercial and built for fun.

## Getting started

Start the API backend:

```bash
npm run server:dev
```

Then start the frontend:

```bash
npm run dev
```

The app should now be running at `http://localhost:5173`.

## Mekfarmers secret codes

Mekfarmers (`/mekfarmers`) has a **Secret codes** box at the bottom of the Stats board tab. Typing a code there turns on an extra feature for that browser, and it stays on until you press **Remove** next to it. Codes ignore case and spaces. A higher level's code replaces the lower one.

### Backpack on another computer

For players on separate computers, whose saves aren't connected. The code gives the computer a stand-in for a supply backpack that another player carries. It works like having your own backpack, for free: its spare energy and ammo show in the Farm tab's "Fill up the mek" card, with **Refuel from it**, **Rearm from it** and **Fill all from it**.

The two computers keep it in step by hand:
- The backpack's owner uses **Give from your backpack** on their computer to tick off what was taken.
- When the owner uses or restocks it over there, the other player presses **− 1** or **+ 1** on its bars.

| Code | Backpack size |
|---|---|
| `PACKMULELV1` | 4 energy, 6 ammo (a plain supply backpack) |
| `PACKMULELV2` | 6 energy, 8 ammo (upgraded once) |
| `PACKMULELV3` | 8 energy, 10 ammo (upgraded twice) |
| `PACKMULELV4` | 10 energy, 14 ammo (fully upgraded) |

The codes live in `SECRET_CODES` in `src/utils/mekfarmers.ts`.
