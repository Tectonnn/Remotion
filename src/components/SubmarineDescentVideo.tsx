import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {OceanBackground} from './OceanBackground';
import {Submarine} from './Submarine';
import {MarineLife} from './MarineLife';
import {Particles} from './Particles';
import {DepthIndicator} from './DepthIndicator';
import {ZoneLabel} from './ZoneLabel';
import {LightRays} from './LightRays';

// Ocean depth zones (in meters)
const ZONES = [
	{name: 'Sunlight Zone', startDepth: 0, endDepth: 200, color1: '#0077be', color2: '#004e7c'},
	{name: 'Twilight Zone', startDepth: 200, endDepth: 1000, color1: '#004e7c', color2: '#0a1628'},
	{name: 'Midnight Zone', startDepth: 1000, endDepth: 4000, color1: '#0a1628', color2: '#050a12'},
	{name: 'Abyssal Zone', startDepth: 4000, endDepth: 6000, color1: '#050a12', color2: '#020408'},
	{name: 'Hadal Zone', startDepth: 6000, endDepth: 11000, color1: '#020408', color2: '#000000'},
];

const MAX_DEPTH = 11000;

export const SubmarineDescentVideo: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	// Depth progresses from 0 to MAX_DEPTH over the entire video
	const progress = frame / durationInFrames;
	const currentDepth = progress * MAX_DEPTH;

	// Find current zone
	const currentZone =
		ZONES.find(
			(z) => currentDepth >= z.startDepth && currentDepth < z.endDepth
		) ?? ZONES[ZONES.length - 1];

	// Determine zone transition progress (0 to 1 within each zone)
	const zoneProgress =
		(currentDepth - currentZone.startDepth) /
		(currentZone.endDepth - currentZone.startDepth);

	// Light intensity decreases with depth
	const lightIntensity = Math.max(0, 1 - currentDepth / 2000);

	return (
		<AbsoluteFill>
			<OceanBackground
				currentDepth={currentDepth}
				zones={ZONES}
				zoneProgress={zoneProgress}
				currentZone={currentZone}
			/>
			{lightIntensity > 0.05 && <LightRays intensity={lightIntensity} />}
			<Particles currentDepth={currentDepth} maxDepth={MAX_DEPTH} />
			<MarineLife currentDepth={currentDepth} />
			<Submarine frame={frame} currentDepth={currentDepth} />
			<DepthIndicator currentDepth={currentDepth} maxDepth={MAX_DEPTH} />
			<ZoneLabel zoneName={currentZone.name} zoneProgress={zoneProgress} />
		</AbsoluteFill>
	);
};
