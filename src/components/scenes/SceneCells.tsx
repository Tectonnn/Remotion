import React from 'react';
import {AbsoluteFill, interpolate, spring, useVideoConfig} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

interface Cell {
	cx: number;
	cy: number;
	r: number;
	driftX: number;
	driftY: number;
	phase: number;
}

const CELLS: Cell[] = [
	{cx: 480, cy: 400, r: 130, driftX: 0.4, driftY: 0.3, phase: 0},
	{cx: 780, cy: 580, r: 110, driftX: -0.3, driftY: 0.4, phase: 1.5},
	{cx: 1100, cy: 350, r: 150, driftX: 0.5, driftY: -0.3, phase: 0.8},
	{cx: 1400, cy: 550, r: 120, driftX: -0.4, driftY: 0.35, phase: 2.1},
	{cx: 650, cy: 750, r: 100, driftX: 0.3, driftY: 0.5, phase: 3.0},
	{cx: 1250, cy: 750, r: 115, driftX: -0.35, driftY: -0.4, phase: 1.2},
	{cx: 300, cy: 650, r: 90, driftX: 0.4, driftY: -0.3, phase: 2.4},
	{cx: 1650, cy: 380, r: 105, driftX: -0.45, driftY: 0.4, phase: 0.5},
];

export const SceneCells: React.FC<{localFrame: number}> = ({localFrame}) => {
	const {fps} = useVideoConfig();

	// Cells fade in
	const fadeIn = interpolate(localFrame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});

	// Bokeh background particles
	const bgParticles = Array.from({length: 40}, (_, i) => ({
		x: seededRand(i * 3) * 1920,
		y: seededRand(i * 7) * 1080,
		r: 4 + seededRand(i * 11) * 18,
		alpha: 0.04 + seededRand(i * 13) * 0.08,
		pulse: Math.sin(localFrame * 0.03 + seededRand(i * 17) * 6) * 0.5 + 0.5,
	}));

	// Floating micro-particles
	const microParticles = Array.from({length: 60}, (_, i) => {
		const speed = 0.2 + seededRand(i * 7) * 0.6;
		const drift = seededRand(i * 5) * 0.4 - 0.2;
		const y = ((seededRand(i * 17) * 1200 + localFrame * speed * 0.6) % 1200) - 60;
		const x = seededRand(i * 3) * 1920 + Math.sin(localFrame * 0.02 + i) * 20;
		return {x, y, r: 1 + seededRand(i * 11) * 2.5, alpha: 0.15 + seededRand(i * 13) * 0.35};
	});

	return (
		<AbsoluteFill style={{background: '#000000', overflow: 'hidden', opacity: fadeIn}}>
			{/* Subtle radial gradient background */}
			<div style={{
				position: 'absolute', inset: 0,
				background: 'radial-gradient(ellipse at 50% 50%, #020510 0%, #000000 70%)',
			}} />

			{/* SVG cells and particles */}
			<svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} viewBox="0 0 1920 1080">
				<defs>
					<radialGradient id="cellGlow" cx="40%" cy="35%" r="60%">
						<stop offset="0%" stopColor="rgba(60,140,255,0.18)" />
						<stop offset="50%" stopColor="rgba(20,80,200,0.10)" />
						<stop offset="100%" stopColor="rgba(0,30,120,0.03)" />
					</radialGradient>
					<radialGradient id="nucleusGrad" cx="35%" cy="35%" r="65%">
						<stop offset="0%" stopColor="rgba(100,180,255,0.5)" />
						<stop offset="100%" stopColor="rgba(30,80,200,0.2)" />
					</radialGradient>
					<filter id="cellBlur">
						<feGaussianBlur stdDeviation="1.5" />
					</filter>
					<filter id="bokehBlur">
						<feGaussianBlur stdDeviation="6" />
					</filter>
				</defs>

				{/* Bokeh background circles */}
				{bgParticles.map((p, i) => (
					<circle key={i} cx={p.x} cy={p.y} r={p.r * (0.85 + p.pulse * 0.3)}
						fill={`rgba(30,80,200,${p.alpha * fadeIn})`}
						filter="url(#bokehBlur)"
					/>
				))}

				{/* Cell bodies */}
				{CELLS.map((cell, i) => {
					const t = localFrame;
					const cx = cell.cx + Math.sin(t * 0.018 * cell.driftX + cell.phase) * 35;
					const cy = cell.cy + Math.cos(t * 0.022 * cell.driftY + cell.phase) * 28;
					const pulseFactor = 1 + Math.sin(t * 0.04 + cell.phase) * 0.03;
					const r = cell.r * pulseFactor;

					// Fade in staggered
					const cellFade = interpolate(localFrame, [i * 4, i * 4 + 20], [0, 1], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					});

					return (
						<g key={i} opacity={cellFade}>
							{/* Outer glow */}
							<circle cx={cx} cy={cy} r={r * 1.35}
								fill="none"
								stroke={`rgba(40,100,220,${0.08 + Math.sin(t * 0.05 + cell.phase) * 0.03})`}
								strokeWidth={r * 0.4}
								filter="url(#bokehBlur)"
							/>

							{/* Cell membrane */}
							<circle cx={cx} cy={cy} r={r}
								fill="url(#cellGlow)"
								stroke={`rgba(80,160,255,${0.55 + Math.sin(t * 0.06 + cell.phase) * 0.12})`}
								strokeWidth={2.5}
							/>

							{/* Inner membrane texture */}
							<circle cx={cx} cy={cy} r={r * 0.88}
								fill="none"
								stroke={`rgba(60,140,240,0.18)`}
								strokeWidth={1}
							/>

							{/* Cytoplasm structures */}
							{Array.from({length: 4}, (_, j) => {
								const angle = (j / 4) * Math.PI * 2 + cell.phase + t * 0.005;
								const ox = cx + Math.cos(angle) * r * 0.4;
								const oy = cy + Math.sin(angle) * r * 0.4;
								return (
									<ellipse key={j} cx={ox} cy={oy}
										rx={r * 0.12} ry={r * 0.08}
										fill={`rgba(50,120,220,0.22)`}
									/>
								);
							})}

							{/* Nucleus */}
							<circle cx={cx - r * 0.12} cy={cy - r * 0.1} r={r * 0.38}
								fill="url(#nucleusGrad)"
								stroke={`rgba(100,180,255,0.45)`}
								strokeWidth={1.5}
							/>

							{/* Nucleolus */}
							<circle cx={cx - r * 0.18} cy={cy - r * 0.15} r={r * 0.12}
								fill={`rgba(130,200,255,0.4)`}
							/>

							{/* Highlight */}
							<ellipse cx={cx - r * 0.3} cy={cy - r * 0.28}
								rx={r * 0.18} ry={r * 0.1}
								fill="rgba(200,230,255,0.12)"
								transform={`rotate(-30, ${cx}, ${cy})`}
							/>
						</g>
					);
				})}

				{/* Floating micro particles */}
				{microParticles.map((p, i) => (
					<circle key={i} cx={p.x} cy={p.y} r={p.r}
						fill={`rgba(120,180,255,${p.alpha * fadeIn})`}
					/>
				))}
			</svg>

			{/* Depth-of-field blur vignette at edges */}
			<div style={{
				position: 'absolute', inset: 0,
				background: 'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,5,0.65) 100%)',
				pointerEvents: 'none',
			}} />
		</AbsoluteFill>
	);
};
