// @ts-check
// How the globe looks, one copy for the two tools that draw it: World Capitals (app.js, which World Countries and
// World Flags run on) and States & Provinces (state-atlas/js/map.js). The sea and its light, the thin atmosphere,
// the grid, the shading toward the rim, the land's colours, the lakes and rivers. Change it here and every globe
// changes with it.

export const GLOBE = {
	seaLit: '#1c1d21', // the sea where the light falls, top left
	seaDark: '#0e0f11',
	flatSea: '#131417', // the sea on the flat map (World Capitals' only)
	glow: '190, 196, 208', // the thin atmosphere round the globe
	grat: 'rgba(255, 255, 255, 0.05)', // the grid
	gratWidth: 0.6,
	shade: '4, 8, 12', // darkening toward the rim, so it reads as a ball
	lake: '#1a2a36',
	lakeEdge: '#2b4557',
	river: '#2f566e',
	land: '#4b4d52', // a country (or province) you can learn
	other: '#2d2f33', // the rest of the world
	territory: '#3b3d42',
	border: 'rgba(8, 8, 10, 0.92)',
	hover: 'rgba(255, 250, 238, 0.32)',
	target: '#f4f4f6', // the one being looked at or asked about
	ring: '#e9e9ec',
	okTint: '#12bde0', // answered right
	closeTint: '#f2d13d', // right but misspelled
	badTint: '#e5484d', // missed
	// Images mode: the dark outline round a picture, so it stands off the land; its light ring; and the dashed square
	// where the selected region's picture will go
	pinEdge: 'rgba(8, 15, 21, 0.85)',
	pinRing: 'rgba(233, 233, 236, 0.9)',
	pinEmpty: 'rgba(10, 15, 20, 0.55)',
};

const TAU = Math.PI * 2;

/** The sea's fill for a globe of radius R centred on cx, cy: lit from the top left. (Fill the sphere's path with it.) */
export function seaFill(ctx, cx, cy, R) {
	const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.05, cx, cy, R);
	g.addColorStop(0, GLOBE.seaLit);
	g.addColorStop(1, GLOBE.seaDark);
	return g;
}

/** The thin atmosphere just outside the globe's edge */
export function drawGlow(ctx, cx, cy, R) {
	const g = ctx.createRadialGradient(cx, cy, R * 0.985, cx, cy, R * 1.07);
	g.addColorStop(0, `rgba(${GLOBE.glow}, 0.28)`);
	g.addColorStop(1, `rgba(${GLOBE.glow}, 0)`);
	ctx.beginPath();
	ctx.arc(cx, cy, R * 1.07, 0, TAU);
	ctx.arc(cx, cy, R * 0.985, 0, TAU, true);
	ctx.fillStyle = g;
	ctx.fill();
}

/** Darkening toward the rim, over everything on the globe, so it reads as a ball */
export function drawShade(ctx, cx, cy, R) {
	const g = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.35, cx, cy, R);
	g.addColorStop(0, `rgba(${GLOBE.shade}, 0)`);
	g.addColorStop(1, `rgba(${GLOBE.shade}, 0.5)`);
	ctx.beginPath();
	ctx.arc(cx, cy, R, 0, TAU);
	ctx.fillStyle = g;
	ctx.fill();
}
