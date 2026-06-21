import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

export const SceneShipDeck: React.FC<{localFrame: number}> = ({localFrame}) => {
	// ROV descends from crane
	const rovY = interpolate(localFrame, [0, 80], [-60, 340], {extrapolateRight: 'clamp'});
	const cableLen = interpolate(localFrame, [0, 80], [60, 400], {extrapolateRight: 'clamp'});

	return (
		<AbsoluteFill style={{background: '#2a2d30', overflow: 'hidden'}}>
			{/* Sky */}
			<div style={{
				position: 'absolute', top: 0, left: 0, right: 0, height: '35%',
				background: 'linear-gradient(180deg, #8ab4cc 0%, #6595a8 100%)',
			}} />

			{/* Ocean in background */}
			<div style={{
				position: 'absolute', top: '35%', left: 0, right: 0, height: '15%',
				background: 'linear-gradient(180deg, #2a6a8c 0%, #1a4f6e 100%)',
			}} />

			{/* Ship deck floor */}
			<div style={{
				position: 'absolute', top: '50%', left: 0, right: 0, bottom: 0,
				background: 'linear-gradient(180deg, #4a4e52 0%, #3a3d40 100%)',
			}} />

			{/* Deck planks */}
			{Array.from({length: 6}, (_, i) => (
				<div key={i} style={{
					position: 'absolute',
					top: `${54 + i * 8}%`, left: 0, right: 0,
					height: 2,
					background: 'rgba(80,84,88,0.6)',
				}} />
			))}

			{/* Ship hull / side railing */}
			<div style={{
				position: 'absolute', top: '46%', left: 0, right: 0,
				height: 6,
				background: '#e8e0d0',
			}} />

			{/* Crane vertical mast */}
			<div style={{
				position: 'absolute',
				left: 700, top: '5%',
				width: 24, height: '50%',
				background: '#555',
				borderRadius: 4,
			}} />

			{/* Crane horizontal arm */}
			<div style={{
				position: 'absolute',
				left: 710, top: '10%',
				width: 320, height: 16,
				background: '#555',
				borderRadius: 4,
				transformOrigin: 'left center',
				transform: 'rotate(-8deg)',
			}} />

			{/* Cable */}
			<div style={{
				position: 'absolute',
				left: 1008, top: '14%',
				width: 3, height: cableLen,
				background: '#888',
			}} />

			{/* ROV box */}
			<div style={{
				position: 'absolute',
				left: 950, top: `calc(14% + ${rovY}px)`,
				width: 120, height: 80,
				background: '#ddd',
				border: '3px solid #aaa',
				borderRadius: 6,
				boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
				display: 'flex', alignItems: 'center', justifyContent: 'center',
				flexDirection: 'column',
				gap: 4,
			}}>
				{/* ROV thrusters */}
				{[-1, 1].map((side) => (
					<div key={side} style={{
						position: 'absolute',
						right: side > 0 ? -14 : undefined,
						left: side < 0 ? -14 : undefined,
						top: '50%',
						transform: 'translateY(-50%)',
						width: 14, height: 30,
						background: '#999',
						borderRadius: 3,
					}} />
				))}
				<div style={{width: 80, height: 6, background: '#aaa', borderRadius: 3}} />
				<div style={{width: 80, height: 6, background: '#aaa', borderRadius: 3}} />
				{/* ROV lights */}
				<div style={{
					position: 'absolute', bottom: 6, left: 8,
					width: 12, height: 8,
					background: '#ffff88',
					borderRadius: 2,
					boxShadow: '0 0 8px 3px rgba(255,255,100,0.5)',
				}} />
				<div style={{
					position: 'absolute', bottom: 6, right: 8,
					width: 12, height: 8,
					background: '#ffff88',
					borderRadius: 2,
					boxShadow: '0 0 8px 3px rgba(255,255,100,0.5)',
				}} />
			</div>

			{/* Crew silhouettes */}
			{[320, 430, 520].map((x, i) => (
				<g key={i}>
					<div style={{
						position: 'absolute',
						left: x, top: '48%',
						width: 36, height: 90,
						background: '#333',
						borderRadius: '18px 18px 4px 4px',
					}}>
						{/* Hard hat */}
						<div style={{
							position: 'absolute', top: -22, left: '50%',
							transform: 'translateX(-50%)',
							width: 40, height: 22,
							background: i === 0 ? '#e8a000' : i === 1 ? '#e8e000' : '#e84000',
							borderRadius: '20px 20px 0 0',
						}} />
						{/* Life vest */}
						<div style={{
							position: 'absolute', top: 14, left: -4,
							width: 44, height: 30,
							background: '#e06020',
							borderRadius: 4,
						}} />
					</div>
				</g>
			))}
		</AbsoluteFill>
	);
};
