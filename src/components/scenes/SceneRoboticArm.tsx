import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

export const SceneRoboticArm: React.FC<{localFrame: number}> = ({localFrame}) => {
	const armReach = interpolate(localFrame, [0, 50, 80, 90], [0, -30, -20, -25]);
	const clawOpen = Math.sin(localFrame * 0.08) * 5;

	const particles = Array.from({length: 20}, (_, i) => {
		const speed = 0.4 + seededRand(i * 7) * 1;
		const y = ((seededRand(i * 17) * 1080 + localFrame * speed) % 1100) - 20;
		return {
			x: seededRand(i * 3) * 1920,
			y,
			size: 1.5 + seededRand(i * 11) * 2,
			alpha: 0.1 + seededRand(i * 13) * 0.2,
		};
	});

	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<div style={{position: 'absolute', inset: 0, background: '#04060a'}} />

			{/* ROV light from upper right */}
			<div style={{
				position: 'absolute', right: 200, top: 50,
				width: 600, height: 700,
				background: 'radial-gradient(ellipse at 80% 5%, rgba(255,255,190,0.18) 0%, rgba(200,200,150,0.05) 45%, transparent 75%)',
				filter: 'blur(10px)',
			}} />

			{/* Seafloor */}
			<svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} viewBox="0 0 1920 1080">
				<defs>
					<radialGradient id="sfGrad" cx="50%" cy="0%" r="80%">
						<stop offset="0%" stopColor="#1c1a14" />
						<stop offset="100%" stopColor="#0a0908" />
					</radialGradient>
				</defs>
				{/* Ground */}
				<path d="M0,800 Q300,770 600,785 Q900,800 1200,775 Q1500,750 1920,780 L1920,1080 L0,1080 Z" fill="url(#sfGrad)"/>
				{/* Sediment pebbles */}
				{Array.from({length: 25}, (_, i) => (
					<ellipse key={i}
						cx={seededRand(i * 3) * 1920}
						cy={820 + seededRand(i * 7) * 180}
						rx={5 + seededRand(i * 11) * 25}
						ry={3 + seededRand(i * 13) * 10}
						fill={`rgba(${25 + Math.floor(seededRand(i * 17) * 20)},${22 + Math.floor(seededRand(i * 19) * 15)},${16},0.7)`}
					/>
				))}

				{/* Robotic arm structure */}
				<g transform={`translate(0, ${armReach})`}>
					{/* Arm mounting bracket */}
					<rect x="920" y="180" width="80" height="40" rx="6" fill="#1c2028" stroke="#2a3038" strokeWidth="2"/>
					{/* Upper arm segment */}
					<rect x="944" y="215" width="32" height="260" rx="10" fill="#1c2028" stroke="#2a3038" strokeWidth="2"/>
					{/* Elbow joint */}
					<circle cx="960" cy="480" r="28" fill="#242a32" stroke="#334" strokeWidth="2"/>
					{/* Forearm segment */}
					<rect x="944" y="504" width="32" height="200" rx="8" fill="#1c2028" stroke="#2a3038" strokeWidth="2"/>
					{/* Wrist joint */}
					<circle cx="960" cy="710" r="22" fill="#242a32" stroke="#334" strokeWidth="2"/>
					{/* Suction sampler housing */}
					<rect x="930" y="730" width="60" height="50" rx="8" fill="#161c22" stroke="#2a3038" strokeWidth="2"/>
					{/* Suction cup */}
					<ellipse cx="960" cy="790" rx="35" ry="12" fill="#0e1318" stroke="#222" strokeWidth="2"/>
					<ellipse cx="960" cy="790" rx="25" ry="8" fill="#080c10" />
					{/* Suction cup inner detail */}
					<ellipse cx="960" cy="790" rx="12" ry="4" fill="#0a0e12" stroke="#1a2028" strokeWidth="1"/>

					{/* Arm extension cables */}
					<line x1="953" y1="220" x2="953" y2="730" stroke="#2a3038" strokeWidth="2" strokeDasharray="6,4"/>
					<line x1="967" y1="220" x2="967" y2="730" stroke="#2a3038" strokeWidth="2" strokeDasharray="6,4"/>

					{/* Sample container nearby on seafloor */}
					<rect x="1080" y="755" width="70" height="45" rx="5" fill="#1e2a20" stroke="#2a3830" strokeWidth="1.5"/>
					<rect x="1085" y="750" width="60" height="10" rx="3" fill="#2a3a28" stroke="#384a35" strokeWidth="1"/>

					{/* Lights on sampler */}
					<rect x="935" y="733" width="12" height="6" rx="2" fill="rgb(255,255,160)" />
					<ellipse cx="941" cy="736" rx="8" ry="4" fill="rgba(255,255,100,0.3)" />
				</g>
			</svg>

			{/* Marine snow */}
			{particles.map((p, i) => (
				<div key={i} style={{
					position: 'absolute', left: p.x, top: p.y,
					width: p.size, height: p.size,
					borderRadius: '50%',
					background: `rgba(180,195,210,${p.alpha})`,
				}} />
			))}

			{/* Caledonian Oceanic logo - bottom left */}
			<div style={{
				position: 'absolute',
				bottom: 32,
				left: 40,
				display: 'flex',
				alignItems: 'center',
				gap: 12,
			}}>
				<div style={{
					width: 48, height: 48,
					border: '2px solid rgba(255,255,255,0.55)',
					borderRadius: 4,
					display: 'flex', alignItems: 'center', justifyContent: 'center',
				}}>
					{/* Simplified ship/wave icon */}
					<svg width="32" height="32" viewBox="0 0 32 32">
						<path d="M4,20 Q8,14 16,16 Q24,18 28,14 L28,22 Q24,26 16,24 Q8,22 4,26 Z" fill="rgba(255,255,255,0.7)" />
					</svg>
				</div>
				<div style={{color: 'rgba(255,255,255,0.85)', fontFamily: 'Georgia, serif', fontSize: 16, letterSpacing: 1.5, lineHeight: 1.5}}>
					CALEDONIAN OCEANIC
				</div>
			</div>
		</AbsoluteFill>
	);
};
