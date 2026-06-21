import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

export const SceneOceanSurface: React.FC<{localFrame: number}> = ({localFrame}) => {
	// Slow parallax drift of water surface
	const drift = interpolate(localFrame, [0, 90], [0, -18]);

	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#003a5c'}}>
			{/* Sky gradient above horizon */}
			<div style={{
				position: 'absolute', top: 0, left: 0, right: 0, height: '45%',
				background: 'linear-gradient(180deg, #6cb8d4 0%, #3a8faf 60%, #1a6080 100%)',
			}} />

			{/* Ocean body */}
			<div style={{
				position: 'absolute', top: '45%', left: 0, right: 0, bottom: 0,
				background: 'linear-gradient(180deg, #1a6080 0%, #0a3d5c 40%, #021d30 100%)',
			}} />

			{/* Horizon blur line */}
			<div style={{
				position: 'absolute', top: 'calc(45% - 4px)', left: 0, right: 0,
				height: 8,
				background: 'rgba(140, 210, 240, 0.35)',
				filter: 'blur(4px)',
			}} />

			{/* Animated water ripples — horizontal bands */}
			{Array.from({length: 12}, (_, i) => {
				const y = 45 + i * 5;
				const wave = Math.sin(localFrame * 0.07 + i * 0.9) * 5;
				const alpha = interpolate(i, [0, 11], [0.18, 0.06]);
				return (
					<div key={i} style={{
						position: 'absolute',
						top: `calc(${y}% + ${wave}px + ${drift}px)`,
						left: 0, right: 0,
						height: 3,
						background: `rgba(100, 180, 220, ${alpha})`,
						borderRadius: 2,
						filter: 'blur(1px)',
					}} />
				);
			})}

			{/* Light caustic patches */}
			{Array.from({length: 8}, (_, i) => {
				const cx = seededRand(i) * 1920;
				const cy = 50 + seededRand(i * 3) * 30;
				const r = 60 + seededRand(i * 7) * 120;
				const pulse = Math.sin(localFrame * 0.05 + i * 1.5) * 0.5 + 0.5;
				return (
					<div key={i} style={{
						position: 'absolute',
						left: cx - r,
						top: `${cy}%`,
						width: r * 2,
						height: r * 0.6,
						borderRadius: '50%',
						background: `rgba(150, 210, 240, ${0.04 + pulse * 0.05})`,
						filter: 'blur(20px)',
					}} />
				);
			})}

			{/* Sun glare */}
			<div style={{
				position: 'absolute',
				top: '10%', left: '60%',
				width: 200, height: 200,
				borderRadius: '50%',
				background: 'radial-gradient(circle, rgba(255,255,220,0.55) 0%, rgba(255,240,180,0.15) 50%, transparent 70%)',
				filter: 'blur(8px)',
			}} />
		</AbsoluteFill>
	);
};
