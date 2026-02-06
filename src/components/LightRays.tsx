import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

interface LightRaysProps {
	intensity: number;
}

export const LightRays: React.FC<LightRaysProps> = ({intensity}) => {
	const frame = useCurrentFrame();

	const rays = Array.from({length: 5}, (_, i) => {
		const x = 200 + i * 350;
		const sway = Math.sin(frame * 0.015 + i * 1.2) * 30;
		const width = 80 + i * 20;
		const opacity = intensity * (0.06 + Math.sin(frame * 0.02 + i) * 0.02);

		return (
			<div
				key={i}
				style={{
					position: 'absolute',
					top: 0,
					left: x + sway,
					width,
					height: '100%',
					background: `linear-gradient(180deg, rgba(255,255,255,${opacity}) 0%, transparent 80%)`,
					filter: 'blur(20px)',
					transform: `skewX(${-5 + i * 3}deg)`,
				}}
			/>
		);
	});

	return (
		<AbsoluteFill style={{overflow: 'hidden', opacity: intensity}}>
			{rays}
		</AbsoluteFill>
	);
};
