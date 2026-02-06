import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';

interface MarineLifeProps {
	currentDepth: number;
}

interface Creature {
	type: string;
	depthMin: number;
	depthMax: number;
	emoji: string;
	size: number;
	speed: number;
	y: number;
	startX: number;
	direction: number;
	frameOffset: number;
}

function seededRandom(seed: number): number {
	const x = Math.sin(seed * 127.1) * 43758.5453;
	return x - Math.floor(x);
}

const CREATURE_TEMPLATES = [
	// Sunlight zone (0-200m)
	{type: 'fish', depthMin: 0, depthMax: 300, emoji: '🐟', size: 30},
	{type: 'turtle', depthMin: 0, depthMax: 250, emoji: '🐢', size: 40},
	{type: 'dolphin', depthMin: 0, depthMax: 200, emoji: '🐬', size: 45},
	{type: 'jellyfish', depthMin: 50, depthMax: 800, emoji: '🪼', size: 35},
	// Twilight zone (200-1000m)
	{type: 'squid', depthMin: 200, depthMax: 1200, emoji: '🦑', size: 38},
	{type: 'shark', depthMin: 100, depthMax: 1500, emoji: '🦈', size: 50},
	{type: 'octopus', depthMin: 300, depthMax: 2000, emoji: '🐙', size: 40},
	// Midnight zone (1000-4000m)
	{type: 'anglerfish', depthMin: 1000, depthMax: 4500, emoji: '🐡', size: 30},
	// Abyssal zone (4000-6000m)
	{type: 'crab', depthMin: 3500, depthMax: 7000, emoji: '🦀', size: 25},
	// Hadal zone (6000-11000m)
	{type: 'shrimp', depthMin: 6000, depthMax: 11000, emoji: '🦐', size: 22},
];

export const MarineLife: React.FC<MarineLifeProps> = ({currentDepth}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();

	// Generate creatures
	const creatures: Creature[] = useMemo(() => {
		const result: Creature[] = [];
		CREATURE_TEMPLATES.forEach((template, ti) => {
			const count = template.size > 35 ? 3 : 5;
			for (let i = 0; i < count; i++) {
				const seed = ti * 100 + i;
				result.push({
					...template,
					speed: 0.5 + seededRandom(seed * 3) * 2,
					y: seededRandom(seed * 7) * height * 0.8 + height * 0.1,
					startX: seededRandom(seed * 11) * width,
					direction: seededRandom(seed * 13) > 0.5 ? 1 : -1,
					frameOffset: seededRandom(seed * 17) * 500,
				});
			}
		});
		return result;
	}, [width, height]);

	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			{creatures.map((creature, i) => {
				// Only show creatures within their depth range
				if (
					currentDepth < creature.depthMin - 100 ||
					currentDepth > creature.depthMax + 100
				) {
					return null;
				}

				// Fade in/out at zone boundaries
				const opacity = interpolate(
					currentDepth,
					[
						creature.depthMin - 100,
						creature.depthMin,
						creature.depthMax,
						creature.depthMax + 100,
					],
					[0, 1, 1, 0],
					{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
				);

				// Swimming motion
				const swimFrame = frame + creature.frameOffset;
				const xPos =
					((creature.startX +
						swimFrame * creature.speed * creature.direction) %
						(width + 200)) -
					100;
				const yBob = Math.sin(swimFrame * 0.03) * 15;

				// Make creatures slightly glow in deep water
				const glowFilter =
					currentDepth > 1500
						? `drop-shadow(0 0 ${4 + Math.sin(swimFrame * 0.05) * 3}px rgba(100, 200, 255, 0.6))`
						: 'none';

				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: xPos,
							top: creature.y + yBob,
							fontSize: creature.size,
							opacity: opacity * 0.9,
							transform: `scaleX(${creature.direction})`,
							filter: glowFilter,
							transition: 'filter 0.5s',
						}}
					>
						{creature.emoji}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};
