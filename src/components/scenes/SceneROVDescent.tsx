import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

function seededRand(s: number) {
	const x = Math.sin(s * 9301 + 49297) * 233280;
	return x - Math.floor(x);
}

export const SceneROVDescent: React.FC<{localFrame: number}> = ({localFrame}) => {
	// ROV drifts subtly as it descends
	const rovBobX = Math.sin(localFrame * 0.04) * 12;
	const rovBobY = Math.sin(localFrame * 0.06) * 8;

	// Light cone sways
	const lightSway = Math.sin(localFrame * 0.03) * 6;

	// Particles float upward (marine snow)
	const particles = Array.from({length: 50}, (_, i) => {
		const baseX = seededRand(i * 3) * 1920;
		const speed = 0.8 + seededRand(i * 7) * 2;
		const size = 1.5 + seededRand(i * 11) * 3;
		const y = ((seededRand(i * 17) * 1080 + localFrame * speed * 2) % 1120) - 40;
		const drift = Math.sin(localFrame * 0.02 + i) * 15;
		const alpha = 0.2 + seededRand(i * 13) * 0.5;
		return {baseX: baseX + drift, y, size, alpha};
	});

	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			{/* Deep ocean gradient */}
			<div style={{
				position: 'absolute', inset: 0,
				background: 'linear-gradient(180deg, #062a45 0%, #031628 50%, #010a14 100%)',
			}} />

			{/* ROV spotlight cones */}
			{[-1, 1].map((side) => (
				<div key={side} style={{
					position: 'absolute',
					left: 960 + rovBobX + lightSway + side * 35 - 80,
					top: 420 + rovBobY + 60,
					width: 160,
					height: 500,
					background: `radial-gradient(ellipse at ${side > 0 ? '30%' : '70%'} 0%, rgba(255,255,180,0.18) 0%, rgba(255,255,150,0.06) 40%, transparent 75%)`,
					transform: `skewX(${side * 12}deg)`,
					filter: 'blur(4px)',
				}} />
			))}

			{/* Rock formation bottom */}
			<svg style={{position: 'absolute', bottom: 0, left: 0, width: '100%'}} viewBox="0 0 1920 300" preserveAspectRatio="none">
				<path d="M0,300 L0,200 Q80,140 160,180 Q240,220 320,150 Q400,80 480,130 Q560,180 640,100 Q720,20 800,70 Q880,120 960,80 Q1040,40 1120,90 Q1200,140 1280,110 Q1360,80 1440,120 Q1520,160 1600,130 Q1680,100 1760,140 Q1840,180 1920,160 L1920,300 Z" fill="#0a0a08" />
				<path d="M0,300 L0,240 Q100,200 200,230 Q300,260 400,220 Q500,180 600,200 Q700,220 800,190 Q900,160 1000,180 Q1100,200 1200,175 Q1300,150 1400,170 Q1500,190 1600,165 Q1700,140 1800,160 L1920,170 L1920,300 Z" fill="#080807" opacity="0.7" />
			</svg>

			{/* Marine snow particles */}
			{particles.map((p, i) => (
				<div key={i} style={{
					position: 'absolute',
					left: p.baseX,
					top: p.y,
					width: p.size,
					height: p.size,
					borderRadius: '50%',
					background: `rgba(200,220,240,${p.alpha})`,
				}} />
			))}

			{/* ROV body */}
			<div style={{
				position: 'absolute',
				left: 910 + rovBobX,
				top: 360 + rovBobY,
			}}>
				<svg width="180" height="100" viewBox="0 0 180 100">
					{/* Main frame */}
					<rect x="10" y="20" width="160" height="65" rx="8" fill="#d8d8d4" stroke="#aaa" strokeWidth="2"/>
					{/* Frame grid details */}
					<line x1="50" y1="20" x2="50" y2="85" stroke="#bbb" strokeWidth="1.5" />
					<line x1="90" y1="20" x2="90" y2="85" stroke="#bbb" strokeWidth="1.5" />
					<line x1="130" y1="20" x2="130" y2="85" stroke="#bbb" strokeWidth="1.5" />
					<line x1="10" y1="52" x2="170" y2="52" stroke="#bbb" strokeWidth="1.5" />
					{/* Camera dome */}
					<ellipse cx="30" cy="85" rx="18" ry="14" fill="#222" stroke="#555" strokeWidth="1.5"/>
					<ellipse cx="30" cy="85" rx="10" ry="8" fill="#2a3a50" />
					<ellipse cx="27" cy="82" rx="3" ry="3" fill="rgba(255,255,255,0.3)" />
					{/* Thrusters */}
					<rect x="-8" y="35" width="16" height="28" rx="4" fill="#888"/>
					<rect x="172" y="35" width="16" height="28" rx="4" fill="#888"/>
					<rect x="60" y="-8" width="60" height="16" rx="4" fill="#888"/>
					{/* Lights */}
					<rect x="120" y="74" width="16" height="10" rx="3" fill="rgb(255,255,160)" />
					<ellipse cx="128" cy="79" rx="10" ry="6" fill="rgba(255,255,100,0.3)" />
					<rect x="42" y="74" width="16" height="10" rx="3" fill="rgb(255,255,160)" />
					<ellipse cx="50" cy="79" rx="10" ry="6" fill="rgba(255,255,100,0.3)" />
					{/* Cable top */}
					<line x1="90" y1="0" x2="90" y2="-80" stroke="#777" strokeWidth="4" />
				</svg>
			</div>

			{/* NOAA Logo bottom-left */}
			<div style={{
				position: 'absolute',
				bottom: 32,
				left: 40,
				display: 'flex',
				alignItems: 'center',
				gap: 10,
			}}>
				{/* NOAA emblem simplified */}
				<div style={{
					width: 44, height: 44, borderRadius: '50%',
					background: 'radial-gradient(circle, #1a6dac 0%, #0a3d6c 100%)',
					border: '2px solid rgba(255,255,255,0.6)',
					display: 'flex', alignItems: 'center', justifyContent: 'center',
				}}>
					<span style={{color: 'white', fontSize: 10, fontWeight: 'bold', fontFamily: 'sans-serif'}}>NOAA</span>
				</div>
				<div style={{color: 'rgba(255,255,255,0.85)', fontFamily: 'sans-serif', fontSize: 13, letterSpacing: 1}}>
					National Oceanic and<br/>Atmospheric Administration
				</div>
			</div>
		</AbsoluteFill>
	);
};
