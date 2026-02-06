import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';

interface Zone {
	name: string;
	startDepth: number;
	endDepth: number;
	color1: string;
	color2: string;
}

interface OceanBackgroundProps {
	currentDepth: number;
	zones: Zone[];
	zoneProgress: number;
	currentZone: Zone;
}

export const OceanBackground: React.FC<OceanBackgroundProps> = ({
	zoneProgress,
	currentZone,
}) => {
	const bgColor = interpolateColors(
		zoneProgress,
		[0, 1],
		[currentZone.color1, currentZone.color2]
	);

	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(180deg, ${bgColor} 0%, ${darkenColor(bgColor, 0.3)} 100%)`,
			}}
		/>
	);
};

function darkenColor(hex: string, amount: number): string {
	const r = Math.max(0, parseInt(hex.slice(1, 3), 16) * (1 - amount));
	const g = Math.max(0, parseInt(hex.slice(3, 5), 16) * (1 - amount));
	const b = Math.max(0, parseInt(hex.slice(5, 7), 16) * (1 - amount));
	return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}
