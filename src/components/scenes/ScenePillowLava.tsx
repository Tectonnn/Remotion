import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

const PILLOW_LAVA = [
	{cx: 280, cy: 780, rx: 200, ry: 130},
	{cx: 560, cy: 840, rx: 170, ry: 110},
	{cx: 820, cy: 760, rx: 220, ry: 145},
	{cx: 1080, cy: 800, rx: 185, ry: 120},
	{cx: 1340, cy: 780, rx: 200, ry: 135},
	{cx: 1620, cy: 820, rx: 175, ry: 115},
	{cx: 1880, cy: 770, rx: 195, ry: 130},
	{cx: 430, cy: 920, rx: 150, ry: 100},
	{cx: 700, cy: 960, rx: 160, ry: 105},
	{cx: 960, cy: 940, rx: 170, ry: 110},
	{cx: 1220, cy: 930, rx: 155, ry: 102},
	{cx: 1490, cy: 950, rx: 165, ry: 108},
	{cx: 1750, cy: 920, rx: 150, ry: 98},
];

export const ScenePillowLava: React.FC<{localFrame: number}> = ({localFrame}) => {
	// ROV light sweeps slowly
	const lightX = 960 + Math.sin(localFrame * 0.015) * 280;
	const lightY = 400 + Math.sin(localFrame * 0.022) * 80;

	const particles = Array.from({length: 30}, (_, i) => {
		const speed = 0.5 + seededRand(i * 7) * 1.2;
		const y = ((seededRand(i * 17) * 1080 + localFrame * speed) % 1100) - 20;
		return {
			x: seededRand(i * 3) * 1920,
			y,
			size: 1.5 + seededRand(i * 11) * 2,
			alpha: 0.12 + seededRand(i * 13) * 0.25,
		};
	});

	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			{/* Very dark seafloor background */}
			<div style={{position: 'absolute', inset: 0, background: '#060608'}} />

			{/* ROV spotlight */}
			<div style={{
				position: 'absolute',
				left: lightX - 250,
				top: lightY - 100,
				width: 500,
				height: 600,
				background: `radial-gradient(ellipse at 50% 10%, rgba(255,255,190,0.2) 0%, rgba(220,220,160,0.06) 45%, transparent 75%)`,
				filter: 'blur(8px)',
			}} />

			{/* Pillow lava formations */}
			<svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} viewBox="0 0 1920 1080">
				<defs>
					<radialGradient id="pillow1" cx="40%" cy="35%" r="60%">
						<stop offset="0%" stopColor="#2a2520" />
						<stop offset="60%" stopColor="#161410" />
						<stop offset="100%" stopColor="#0c0b09" />
					</radialGradient>
					<radialGradient id="pillow2" cx="35%" cy="30%" r="65%">
						<stop offset="0%" stopColor="#221e1a" />
						<stop offset="70%" stopColor="#131210" />
						<stop offset="100%" stopColor="#0a0908" />
					</radialGradient>
				</defs>

				{/* Ground base */}
				<rect x="0" y="700" width="1920" height="380" fill="#050506" />

				{/* Pillow lava blobs */}
				{PILLOW_LAVA.map((p, i) => (
					<g key={i}>
						<ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry}
							fill={i % 2 === 0 ? 'url(#pillow1)' : 'url(#pillow2)'}
						/>
						{/* Crack pattern */}
						{Array.from({length: 4}, (_, j) => {
							const angle = (j / 4) * Math.PI;
							const x1 = p.cx + Math.cos(angle) * p.rx * 0.15;
							const y1 = p.cy + Math.sin(angle) * p.ry * 0.15;
							const x2 = p.cx + Math.cos(angle) * p.rx * 0.7;
							const y2 = p.cy + Math.sin(angle) * p.ry * 0.65;
							return (
								<line key={j} x1={x1} y1={y1} x2={x2} y2={y2}
									stroke="rgba(8,7,5,0.8)" strokeWidth={1.5}
								/>
							);
						})}
						{/* Highlight from ROV light */}
						<ellipse
							cx={p.cx - p.rx * 0.25}
							cy={p.cy - p.ry * 0.25}
							rx={p.rx * 0.35}
							ry={p.ry * 0.3}
							fill={`rgba(80,70,55,${0.15 + Math.max(0, 1 - Math.hypot(lightX - p.cx, lightY - p.cy) / 600) * 0.25})`}
						/>
					</g>
				))}

				{/* Seafloor sediment texture */}
				{Array.from({length: 20}, (_, i) => (
					<ellipse key={i}
						cx={seededRand(i * 3) * 1920}
						cy={900 + seededRand(i * 7) * 150}
						rx={8 + seededRand(i * 11) * 20}
						ry={3 + seededRand(i * 13) * 7}
						fill="rgba(30,28,22,0.5)"
					/>
				))}
			</svg>

			{/* Marine snow */}
			{particles.map((p, i) => (
				<div key={i} style={{
					position: 'absolute',
					left: p.x, top: p.y,
					width: p.size, height: p.size,
					borderRadius: '50%',
					background: `rgba(190,200,210,${p.alpha})`,
				}} />
			))}
		</AbsoluteFill>
	);
};
