import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

interface ParticlesProps {
	currentDepth: number;
	maxDepth: number;
}

interface Particle {
	x: number;
	speed: number;
	size: number;
	opacity: number;
	offset: number;
	drift: number;
}

// Seeded random for deterministic particles
function seededRandom(seed: number): number {
	const x = Math.sin(seed * 127.1) * 43758.5453;
	return x - Math.floor(x);
}

export const Particles: React.FC<ParticlesProps> = ({
	currentDepth,
	maxDepth,
}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();

	// Generate fixed set of particles
	const particles: Particle[] = useMemo(() => {
		return Array.from({length: 60}, (_, i) => ({
			x: seededRandom(i * 3) * width,
			speed: 0.5 + seededRandom(i * 7) * 2,
			size: 1 + seededRandom(i * 11) * 3,
			opacity: 0.2 + seededRandom(i * 13) * 0.5,
			offset: seededRandom(i * 17) * height,
			drift: seededRandom(i * 23) * 2 - 1,
		}));
	}, [width, height]);

	// Marine snow density increases with depth
	const densityFactor = 0.3 + (currentDepth / maxDepth) * 0.7;

	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			{particles.map((p, i) => {
				if (i / particles.length > densityFactor) return null;

				// Particles float upward (as submarine descends)
				const y = ((p.offset + frame * p.speed * 3) % (height + 20)) - 10;
				const x = p.x + Math.sin(frame * 0.02 + p.offset) * p.drift * 20;

				// Particles get slightly brighter near submarine headlight in deep water
				const brightnessBoost =
					currentDepth > 1000
						? Math.max(
								0,
								1 -
									Math.hypot(x - width / 2, y - height / 2) /
										400
							) * 0.3
						: 0;

				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x,
							top: y,
							width: p.size,
							height: p.size,
							borderRadius: '50%',
							backgroundColor: `rgba(200, 220, 240, ${p.opacity + brightnessBoost})`,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};
