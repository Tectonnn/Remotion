import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

export const SceneBlackSmoker: React.FC<{localFrame: number}> = ({localFrame}) => {
	// Multiple smoke puff particles
	const smokePuffs = Array.from({length: 20}, (_, i) => {
		const t = (localFrame * 1.8 + i * 8) % 100;
		const baseX = 900 + seededRand(i) * 120 - 60;
		const x = baseX + Math.sin(t * 0.08 + i * 0.7) * 25 + t * seededRand(i * 5) * 0.8;
		const y = 560 - t * 5.5;
		const size = 18 + t * 1.8 + seededRand(i * 3) * 20;
		const alpha = interpolate(t, [0, 20, 80, 100], [0, 0.7, 0.3, 0]);
		return {x, y, size, alpha};
	});

	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#040507'}}>
			<div style={{position: 'absolute', inset: 0, background: '#040507'}} />

			{/* ROV spotlight from side */}
			<div style={{
				position: 'absolute',
				right: -100, top: 100,
				width: 800, height: 700,
				background: 'radial-gradient(ellipse at 100% 30%, rgba(255,255,180,0.14) 0%, rgba(200,200,140,0.04) 50%, transparent 75%)',
				filter: 'blur(10px)',
			}} />

			{/* Crevice rock structure */}
			<svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} viewBox="0 0 1920 1080">
				{/* Left rock face */}
				<path d="M0,1080 L0,300 Q80,280 120,350 Q160,420 140,500 Q120,580 180,640 Q240,700 200,780 Q160,860 220,920 Q280,980 260,1080 Z" fill="#0c0b08"/>
				<path d="M0,1080 L0,400 Q60,380 80,450 Q100,520 70,600 Q40,680 100,740 Q160,800 140,900 Q120,1000 180,1080 Z" fill="#080806"/>
				{/* Right rock face */}
				<path d="M1920,1080 L1920,250 Q1860,230 1820,310 Q1780,390 1800,470 Q1820,550 1760,620 Q1700,690 1740,770 Q1780,850 1720,930 Q1660,1010 1700,1080 Z" fill="#0c0b08"/>
				{/* Vent opening in center */}
				<path d="M750,1080 Q780,900 820,780 Q850,700 870,640 Q890,580 910,560 Q930,540 950,560 Q970,580 990,640 Q1010,700 1040,780 Q1070,860 1100,980 L1100,1080 Z" fill="#060505"/>
				{/* Ground */}
				<path d="M0,950 Q300,920 600,940 Q900,960 1100,940 Q1300,920 1600,945 Q1800,960 1920,940 L1920,1080 L0,1080 Z" fill="#080706"/>
				{/* Rock crack lines */}
				<path d="M820,780 Q840,740 870,700" fill="none" stroke="rgba(60,50,35,0.4)" strokeWidth="2"/>
				<path d="M1040,780 Q1020,740 990,700" fill="none" stroke="rgba(60,50,35,0.4)" strokeWidth="2"/>
				{/* Vent glow */}
				<ellipse cx="960" cy="570" rx="50" ry="25" fill="rgba(80,50,10,0.4)" filter="url(#ventBlur)"/>
			</svg>

			{/* Smoke puffs */}
			{smokePuffs.map((p, i) => (
				<div key={i} style={{
					position: 'absolute',
					left: p.x - p.size / 2,
					top: p.y - p.size / 2,
					width: p.size,
					height: p.size,
					borderRadius: '50%',
					background: `rgba(22, 18, 12, ${p.alpha})`,
					filter: 'blur(6px)',
					mixBlendMode: 'screen',
				}} />
			))}

			{/* Bright mineral flecks */}
			{Array.from({length: 6}, (_, i) => {
				const t = (localFrame * 2 + i * 12) % 80;
				const x = 880 + seededRand(i * 3) * 160 - 80 + Math.sin(t * 0.1) * 30;
				const y = 540 - t * 4;
				const alpha = interpolate(t, [0, 10, 60, 80], [0, 0.9, 0.5, 0]);
				return (
					<div key={i} style={{
						position: 'absolute',
						left: x, top: y,
						width: 3, height: 3,
						background: `rgba(200, 160, 80, ${alpha})`,
						borderRadius: '50%',
						filter: 'blur(0.5px)',
					}} />
				);
			})}
		</AbsoluteFill>
	);
};
