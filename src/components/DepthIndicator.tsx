import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';

interface DepthIndicatorProps {
	currentDepth: number;
	maxDepth: number;
}

export const DepthIndicator: React.FC<DepthIndicatorProps> = ({
	currentDepth,
	maxDepth,
}) => {
	const frame = useCurrentFrame();

	const depthDisplay = Math.round(currentDepth);
	const progressPercent = (currentDepth / maxDepth) * 100;

	// Pressure calculation (roughly 1 atm per 10m)
	const pressure = (1 + currentDepth / 10).toFixed(1);

	// Temperature decreases with depth (surface ~20°C, deep ~1-4°C)
	const temperature = interpolate(
		currentDepth,
		[0, 1000, 4000, 11000],
		[20, 4, 2, 1],
		{extrapolateRight: 'clamp'}
	);

	// Subtle pulse animation
	const pulse = Math.sin(frame * 0.05) * 0.1 + 0.9;

	return (
		<>
			{/* Main depth display - top right */}
			<div
				style={{
					position: 'absolute',
					top: 40,
					right: 40,
					fontFamily: "'Courier New', monospace",
					color: '#00ff88',
					textShadow: '0 0 10px rgba(0, 255, 136, 0.5)',
					opacity: pulse,
				}}
			>
				<div style={{fontSize: 18, letterSpacing: 3, marginBottom: 8}}>
					DEPTH
				</div>
				<div style={{fontSize: 48, fontWeight: 'bold', letterSpacing: 2}}>
					{depthDisplay.toLocaleString()}m
				</div>
			</div>

			{/* Stats panel - bottom left */}
			<div
				style={{
					position: 'absolute',
					bottom: 40,
					left: 40,
					fontFamily: "'Courier New', monospace",
					color: '#00ff88',
					textShadow: '0 0 8px rgba(0, 255, 136, 0.4)',
					fontSize: 14,
					lineHeight: 1.8,
				}}
			>
				<div>PRESSURE: {pressure} atm</div>
				<div>TEMP: {temperature.toFixed(1)}°C</div>
				<div>HULL: NOMINAL</div>
			</div>

			{/* Depth progress bar - left side */}
			<div
				style={{
					position: 'absolute',
					left: 40,
					top: 40,
					bottom: 140,
					width: 6,
					backgroundColor: 'rgba(0, 255, 136, 0.15)',
					borderRadius: 3,
				}}
			>
				<div
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						width: '100%',
						height: `${progressPercent}%`,
						backgroundColor: '#00ff88',
						borderRadius: 3,
						boxShadow: '0 0 8px rgba(0, 255, 136, 0.5)',
					}}
				/>
				{/* Depth markers */}
				{[0, 200, 1000, 4000, 6000, 11000].map((depth) => {
					const markerPos = (depth / maxDepth) * 100;
					return (
						<div
							key={depth}
							style={{
								position: 'absolute',
								top: `${markerPos}%`,
								left: 12,
								fontSize: 10,
								color: 'rgba(0, 255, 136, 0.6)',
								fontFamily: "'Courier New', monospace",
								whiteSpace: 'nowrap',
							}}
						>
							{depth === 0 ? 'Surface' : `${(depth / 1000).toFixed(0)}km`}
						</div>
					);
				})}
			</div>
		</>
	);
};
