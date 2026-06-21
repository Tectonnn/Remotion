import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

export const ScenePorthole: React.FC<{localFrame: number}> = ({localFrame}) => {
	const armSway = Math.sin(localFrame * 0.05) * 4;
	const particles = Array.from({length: 25}, (_, i) => {
		const speed = 0.6 + seededRand(i * 7) * 1.5;
		const y = ((seededRand(i * 17) * 1080 + localFrame * speed * 1.5) % 1100) - 20;
		return {
			x: seededRand(i * 3) * 1920,
			y,
			size: 1.5 + seededRand(i * 11) * 2.5,
			alpha: 0.2 + seededRand(i * 13) * 0.4,
		};
	});

	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#040d14'}}>
			{/* Hazy blue-green underwater background */}
			<div style={{
				position: 'absolute', inset: 0,
				background: 'radial-gradient(ellipse at 60% 50%, #0d3a4a 0%, #071f2a 50%, #030d14 100%)',
			}} />

			{/* Hazy depth effect */}
			<div style={{
				position: 'absolute', inset: 0,
				background: 'radial-gradient(ellipse at 65% 45%, rgba(0,120,100,0.18) 0%, transparent 60%)',
				filter: 'blur(30px)',
			}} />

			{/* Particles */}
			{particles.map((p, i) => (
				<div key={i} style={{
					position: 'absolute',
					left: p.x,
					top: p.y,
					width: p.size, height: p.size,
					borderRadius: '50%',
					background: `rgba(180,210,220,${p.alpha})`,
				}} />
			))}

			{/* Robotic arm in foreground */}
			<svg style={{position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100%'}} viewBox="0 0 1920 1080">
				{/* Camera/sensor mount on arm */}
				<g transform={`translate(${armSway}, 0)`}>
					{/* Arm body segments */}
					<rect x="100" y="700" width="60" height="380" rx="10" fill="#1e2428" stroke="#333" strokeWidth="2" />
					<rect x="130" y="620" width="240" height="50" rx="8" fill="#1e2428" stroke="#333" strokeWidth="2" />
					<rect x="350" y="580" width="50" height="130" rx="8" fill="#1e2428" stroke="#333" strokeWidth="2" />
					{/* Arm joint circles */}
					<circle cx="130" cy="700" r="30" fill="#2a2e32" stroke="#444" strokeWidth="2" />
					<circle cx="370" cy="640" r="24" fill="#2a2e32" stroke="#444" strokeWidth="2" />
					{/* Camera housing on arm end */}
					<rect x="390" y="560" width="100" height="80" rx="10" fill="#1a1e22" stroke="#444" strokeWidth="2" />
					<circle cx="430" cy="600" r="28" fill="#111418" stroke="#555" strokeWidth="2" />
					<circle cx="430" cy="600" r="18" fill="#0a1018" />
					<circle cx="424" cy="594" r="5" fill="rgba(255,255,255,0.25)" />
					{/* Lights on arm */}
					<rect x="405" y="555" width="20" height="8" rx="3" fill="rgb(255,255,160)" />
					<rect x="440" y="555" width="20" height="8" rx="3" fill="rgb(255,255,160)" />
				</g>

				{/* Porthole rim frame at edges */}
				<rect x="0" y="0" width="120" height="1080" fill="#0a0c0e" />
				<rect x="1800" y="0" width="120" height="1080" fill="#0a0c0e" />
				{/* Porthole frame top/bottom structural bars */}
				<rect x="0" y="0" width="1920" height="60" fill="#0a0c0e" />
				<rect x="0" y="1020" width="1920" height="60" fill="#0a0c0e" />
				{/* Frame bolts */}
				{[200, 400, 600, 800, 1000, 1200, 1400, 1600, 1800].map((x) => (
					<React.Fragment key={x}>
						<circle cx={x} cy={35} r={8} fill="#1e2428" stroke="#333" strokeWidth="1.5" />
						<circle cx={x} cy={1045} r={8} fill="#1e2428" stroke="#333" strokeWidth="1.5" />
					</React.Fragment>
				))}
			</svg>

			{/* Vignette around edges */}
			<div style={{
				position: 'absolute', inset: 0,
				background: 'radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,0.7) 100%)',
				pointerEvents: 'none',
			}} />
		</AbsoluteFill>
	);
};
