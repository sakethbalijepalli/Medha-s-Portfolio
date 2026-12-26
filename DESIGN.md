# Design: Silk and brass

The third option, beside "Stage light" (branch `redesign`) and "Daylight" (live). Same pages, facts and behavior. The objects Medha dances with are real-time 3D: her pleated silk, ankle bells and brass plate.

## Colors (site.css, scoped to .site)
- sea #8fd6c4, from her sea-green sari: page openings, booking. violet #3d1280, from her purple silk: the plate, her story. alta #b0122e, the red dye on a dancer's hands and feet: name band, video, main button. zari #f0a985, copper thread: borders and the review. ink #220a3f: text and footer. White: dates and photos.
- White text goes on alta, violet and ink, never on sea or zari.

## Type
Rozha One (display) and Mukta (text), both self-hosted, both by Indian foundries.

## 3D (three/)
- `silk.ts` the costume fan, designed. `plate.ts` and `bells.ts` are modeled by hand from the photo _GMD5036.jpg. The underside of the plate and the back of the cuffs are not visible in it, so they are assumed.
- `components/Scene.tsx` shows a still first and swaps in the live scene once ready. The 3D code loads only when a scene is near the screen. Reduced motion, data saver or no WebGL keeps the still.
- After changing a model, open `three/stills.html?o=silk` (or `brass`, `hem`) with `npm run dev` and save new stills to `public/images/3d/`: silk 1680x1030, brass 1600x900, brass-phone 1000x800, hem 1160x160 at 1.5x and turned upside down. All transparent.

## Rules
- Medha herself is only ever shown in real photographs, never as a 3D model.
- Motion settles within about four seconds and only starts again when someone scrolls, drags or presses a button.
- One live scene per screen. Sound only plays when someone asks for it.
- No small labels above headings, no gradient text, no card grids.
- Facts live in data/. Quotes must match their linked article exactly.
