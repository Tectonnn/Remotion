import React from 'react';
import {Composition} from 'remotion';
import {SubmarineDescentVideo} from './components/SubmarineDescentVideo';
import {OceanExplorationVideo} from './components/OceanExplorationVideo';
import {TankLoadingGraphic} from './components/TankLoadingGraphic';

export const Root: React.FC = () => {
	return (
		<>
			<Composition
				id="SubmarineDescentVideo"
				component={SubmarineDescentVideo}
				durationInFrames={900}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="OceanExplorationVideo"
				component={OceanExplorationVideo}
				durationInFrames={900}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="TankLoadingGraphic"
				component={TankLoadingGraphic}
				durationInFrames={60}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
