import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

interface ZoneLabelProps {
	zoneName: string;
	zoneProgress: number;
}

export const ZoneLabel: React.FC<ZoneLabelProps> = ({
	zoneName,
	zoneProgress,
}) => {
	const frame = useCurrentFrame();

	// Label fades in at zone entry and fades out partway through
	const opacity = interpolate(
		zoneProgress,
		[0, 0.05, 0.15, 0.3],
		[0, 1, 1, 0],
		{extrapolateRight: 'clamp'}
	);

	// Slight slide-up animation on entry
	const translateY = interpolate(zoneProgress, [0, 0.1], [20, 0], {
		extrapolateRight: 'clamp',
	});

	// Subtle scan line effect
	const scanLineY = (frame * 2) % 200;

	if (opacity < 0.01) return null;

	return (
		<div
			style={{
				position: 'absolute',
				top: '45%',
				left: 0,
				right: 0,
				textAlign: 'center',
				opacity,
				transform: `translateY(${translateY}px)`,
			}}
		>
			{/* Zone name */}
			<div
				style={{
					fontSize: 56,
					fontFamily: "'Courier New', monospace",
					fontWeight: 'bold',
					color: '#ffffff',
					textTransform: 'uppercase',
					letterSpacing: 12,
					textShadow:
						'0 0 20px rgba(0, 150, 255, 0.6), 0 0 40px rgba(0, 100, 200, 0.3)',
					position: 'relative',
					overflow: 'hidden',
					display: 'inline-block',
					padding: '10px 30px',
				}}
			>
				{zoneName}
				{/* Scan line overlay */}
				<div
					style={{
						position: 'absolute',
						top: scanLineY - 200,
						left: 0,
						right: 0,
						height: 2,
						background:
							'linear-gradient(90deg, transparent 0%, rgba(0,200,255,0.3) 50%, transparent 100%)',
					}}
				/>
			</div>

			{/* Decorative line below */}
			<div
				style={{
					margin: '15px auto',
					width: 200,
					height: 1,
					background:
						'linear-gradient(90deg, transparent 0%, rgba(0,255,136,0.5) 50%, transparent 100%)',
				}}
			/>
		</div>
	);
};
