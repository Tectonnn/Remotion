import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

export const SceneHydrothermalVent: React.FC<{localFrame: number}> = ({localFrame}) => {
	// Flickering vent glow
	const ventGlow = 0.7 + Math.sin(localFrame * 0.18) * 0.15 + Math.sin(localFrame * 0.31) * 0.1;
	const spotX = 960 + Math.sin(localFrame * 0.04) * 20;

	// Mineral smoke puffs rising from vents
	const puffs = Array.from({length: 8}, (_, i) => {
		const t = (localFrame * 1.2 + i * 18) % 120;
		const x = 700 + seededRand(i) * 500 + Math.sin(t * 0.06 + i) * 20;
		const y = 700 - t * 3.5;
		const size = 20 + t * 1.2;
		const alpha = interpolate(t, [0, 40, 100, 120], [0, 0.18, 0.08, 0]);
		return {x, y, size, alpha};
	});

	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#05060a'}}>
			{/* Deep dark background */}
			<div style={{position: 'absolute', inset: 0, background: '#05060a'}} />

			{/* ROV spotlight from above */}
			<div style={{
				position: 'absolute',
				left: spotX - 200,
				top: -80,
				width: 400,
				height: 900,
				background: `radial-gradient(ellipse at 50% 0%, rgba(255,255,200,0.22) 0%, rgba(255,255,180,0.06) 45%, transparent 75%)`,
				filter: 'blur(6px)',
			}} />

			{/* Rock formations */}
			<svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} viewBox="0 0 1920 1080">
				{/* Main vent chimney structures */}
				<path d="M550,1080 L600,700 Q620,650 640,600 Q650,560 630,520 Q610,480 650,440 Q680,410 660,370 L700,1080 Z" fill="#1a1510"/>
				<path d="M700,1080 L680,750 Q700,720 720,700 Q740,680 730,650 Q720,620 740,600 Q760,580 750,550 L800,1080 Z" fill="#161210"/>
				<path d="M1100,1080 L1120,680 Q1140,640 1130,580 Q1120,540 1150,500 Q1170,470 1160,430 L1220,1080 Z" fill="#1a1510"/>
				<path d="M1280,1080 L1300,750 Q1310,710 1290,670 Q1270,640 1300,610 Q1320,590 1310,550 Q1300,520 1330,490 L1380,1080 Z" fill="#161210"/>
				{/* Ground */}
				<path d="M0,900 Q200,860 400,880 Q600,900 800,870 Q1000,840 1200,860 Q1400,880 1600,855 Q1750,840 1920,860 L1920,1080 L0,1080 Z" fill="#0d0c0a"/>
				{/* Rock texture highlights */}
				<path d="M550,900 L600,700 Q618,665 628,630" fill="none" stroke="rgba(80,60,40,0.5)" strokeWidth="3"/>
				<path d="M1100,850 L1120,680 Q1138,644 1130,600" fill="none" stroke="rgba(80,60,40,0.4)" strokeWidth="2"/>
			</svg>

			{/* Vent opening glows */}
			{[{x: 645, y: 440}, {x: 1150, y: 435}].map((v, i) => (
				<div key={i} style={{
					position: 'absolute',
					left: v.x - 30,
					top: v.y - 20,
					width: 60,
					height: 40,
					background: `radial-gradient(ellipse, rgba(200,100,20,${ventGlow * 0.6}) 0%, rgba(150,60,10,${ventGlow * 0.3}) 50%, transparent 80%)`,
					filter: 'blur(6px)',
					borderRadius: '50%',
				}} />
			))}

			{/* Mineral smoke rising */}
			{puffs.map((p, i) => (
				<div key={i} style={{
					position: 'absolute',
					left: p.x - p.size / 2,
					top: p.y - p.size / 2,
					width: p.size,
					height: p.size,
					borderRadius: '50%',
					background: `rgba(40,35,30,${p.alpha})`,
					filter: 'blur(8px)',
				}} />
			))}

			{/* Bright mineral deposit highlights */}
			{Array.from({length: 5}, (_, i) => (
				<div key={i} style={{
					position: 'absolute',
					left: 500 + seededRand(i * 3) * 900,
					top: 400 + seededRand(i * 7) * 400,
					width: 3 + seededRand(i * 11) * 6,
					height: 3 + seededRand(i * 11) * 6,
					background: 'rgba(220,200,150,0.7)',
					borderRadius: '50%',
					filter: 'blur(1px)',
				}} />
			))}
		</AbsoluteFill>
	);
};
