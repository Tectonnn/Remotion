import {Composition} from 'remotion';
import {SubmarineDescentVideo} from './components/SubmarineDescentVideo';

export const Root: React.FC = () => {
	return (
		<Composition
			id="SubmarineDescentVideo"
			component={SubmarineDescentVideo}
			durationInFrames={900}
			fps={30}
			width={1920}
			height={1080}
		/>
	);
};
