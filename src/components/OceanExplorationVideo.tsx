import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {SceneOceanSurface} from './scenes/SceneOceanSurface';
import {SceneShipDeck} from './scenes/SceneShipDeck';
import {SceneROVDescent} from './scenes/SceneROVDescent';
import {SceneHydrothermalVent} from './scenes/SceneHydrothermalVent';
import {ScenePorthole} from './scenes/ScenePorthole';
import {SceneBlackSmoker} from './scenes/SceneBlackSmoker';
import {ScenePillowLava} from './scenes/ScenePillowLava';
import {SceneRoboticArm} from './scenes/SceneRoboticArm';
import {SceneCells} from './scenes/SceneCells';

// Scene cuts at these frame numbers (30fps, 30 seconds = 900 frames)
// 0  Ocean Surface    0-90    (3s)
// 1  Ship Deck        90-180  (3s)
// 2  ROV Descent      180-330 (5s)
// 3  Hydrothermal     330-420 (3s)
// 4  Porthole POV     420-510 (3s)
// 5  Black Smoker     510-570 (2s)
// 6  Pillow Lava      570-720 (5s)
// 7  Robotic Arm      720-810 (3s)
// 8  Cells            810-900 (3s)

const SCENES = [
	{start: 0,   end: 90},
	{start: 90,  end: 180},
	{start: 180, end: 330},
	{start: 330, end: 420},
	{start: 420, end: 510},
	{start: 510, end: 570},
	{start: 570, end: 720},
	{start: 720, end: 810},
	{start: 810, end: 900},
];

const FADE_FRAMES = 8; // frames for cut flash-to-black

function getSceneOpacity(frame: number, start: number, end: number): number {
	const fadeIn = interpolate(frame, [start, start + FADE_FRAMES], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const fadeOut = interpolate(frame, [end - FADE_FRAMES, end], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return Math.min(fadeIn, fadeOut);
}

const SceneLayer: React.FC<{
	frame: number;
	sceneIndex: number;
	children: React.ReactNode;
}> = ({frame, sceneIndex, children}) => {
	const {start, end} = SCENES[sceneIndex];
	if (frame < start - FADE_FRAMES || frame > end + FADE_FRAMES) return null;
	const opacity = getSceneOpacity(frame, start, end);
	return (
		<AbsoluteFill style={{opacity}}>
			{children}
		</AbsoluteFill>
	);
};

export const OceanExplorationVideo: React.FC = () => {
	const frame = useCurrentFrame();

	const localFrame = (sceneIdx: number) => frame - SCENES[sceneIdx].start;

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{/* Scene 0: Ocean Surface */}
			<SceneLayer frame={frame} sceneIndex={0}>
				<SceneOceanSurface localFrame={localFrame(0)} />
			</SceneLayer>

			{/* Scene 1: Ship Deck with ROV */}
			<SceneLayer frame={frame} sceneIndex={1}>
				<SceneShipDeck localFrame={localFrame(1)} />
			</SceneLayer>

			{/* Scene 2: ROV Underwater Descent */}
			<SceneLayer frame={frame} sceneIndex={2}>
				<SceneROVDescent localFrame={localFrame(2)} />
			</SceneLayer>

			{/* Scene 3: Hydrothermal Vent close-up */}
			<SceneLayer frame={frame} sceneIndex={3}>
				<SceneHydrothermalVent localFrame={localFrame(3)} />
			</SceneLayer>

			{/* Scene 4: Porthole / Submersible POV */}
			<SceneLayer frame={frame} sceneIndex={4}>
				<ScenePorthole localFrame={localFrame(4)} />
			</SceneLayer>

			{/* Scene 5: Black Smoker vent */}
			<SceneLayer frame={frame} sceneIndex={5}>
				<SceneBlackSmoker localFrame={localFrame(5)} />
			</SceneLayer>

			{/* Scene 6: Pillow Lava formations */}
			<SceneLayer frame={frame} sceneIndex={6}>
				<ScenePillowLava localFrame={localFrame(6)} />
			</SceneLayer>

			{/* Scene 7: Robotic Arm sampling */}
			<SceneLayer frame={frame} sceneIndex={7}>
				<SceneRoboticArm localFrame={localFrame(7)} />
			</SceneLayer>

			{/* Scene 8: Cell biology motion graphic */}
			<SceneLayer frame={frame} sceneIndex={8}>
				<SceneCells localFrame={localFrame(8)} />
			</SceneLayer>
		</AbsoluteFill>
	);
};
