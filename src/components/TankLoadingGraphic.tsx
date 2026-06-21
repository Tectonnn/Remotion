import React from 'react';
import {
	AbsoluteFill,
	useCurrentFrame,
	useVideoConfig,
	interpolate,
	Easing,
} from 'remotion';

const ANIM_DURATION_FRAMES = 24; // 0.8s at 30fps

export const TankLoadingGraphic: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const totalFrames = ANIM_DURATION_FRAMES;

	// Text board slides in from the right
	const boardX = interpolate(frame, [0, totalFrames * 0.6], [400, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});

	const boardOpacity = interpolate(frame, [0, 6], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Arrow draws in after board appears (starts at 40% through animation)
	const arrowProgress = interpolate(
		frame,
		[totalFrames * 0.35, totalFrames],
		[0, 1],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
			easing: Easing.out(Easing.quad),
		}
	);

	// Arrow path: starts at bottom-left of the text board, curves down-left
	// Board is positioned at right side, arrow extends to bottom-left
	const arrowPoints = getArrowPoints(arrowProgress);

	return (
		<AbsoluteFill
			style={{
				backgroundColor: 'transparent',
				display: 'flex',
				alignItems: 'flex-end',
				justifyContent: 'flex-end',
				padding: 60,
			}}
		>
			{/* SVG for arrow */}
			<svg
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width: '100%',
					height: '100%',
					overflow: 'visible',
					pointerEvents: 'none',
				}}
				viewBox="0 0 1920 1080"
			>
				{arrowProgress > 0 && (
					<>
						{/* Arrow shaft as animated path */}
						<path
							d={arrowPoints.path}
							fill="none"
							stroke="white"
							strokeWidth={5}
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						{/* Arrowhead — only show when near end */}
						{arrowProgress > 0.85 && (
							<polygon
								points={arrowPoints.head}
								fill="white"
								opacity={interpolate(arrowProgress, [0.85, 1], [0, 1], {
									extrapolateLeft: 'clamp',
									extrapolateRight: 'clamp',
								})}
							/>
						)}
					</>
				)}
			</svg>

			{/* Text board */}
			<div
				style={{
					transform: `translateX(${boardX}px)`,
					opacity: boardOpacity,
					backgroundColor: '#111111',
					padding: '18px 32px',
					borderRadius: 4,
					display: 'flex',
					alignItems: 'center',
					gap: 0,
					position: 'relative',
				}}
			>
				<span
					style={{
						fontFamily: '"Impact", "Arial Black", sans-serif',
						fontSize: 72,
						fontWeight: 900,
						color: 'white',
						letterSpacing: 4,
						textTransform: 'uppercase',
						textShadow: '2px 2px 0px #000',
						WebkitTextStroke: '1px #fff',
					}}
				>
					TANK LOADING
				</span>
			</div>
		</AbsoluteFill>
	);
};

// Generates a curved arrow path from board attachment point curving down-left
// Board is at approx (1200, 940) in 1920x1080 — arrow tip goes to (780, 820)
function getArrowPoints(progress: number) {
	// Control points for a curved arrow
	const startX = 1195;
	const startY = 955;
	const cp1X = 1050;
	const cp1Y = 1010;
	const cp2X = 870;
	const cp2Y = 950;
	const endX = 760;
	const endY = 870;

	// Sample points along the bezier at `progress`
	const pts = sampleBezier(startX, startY, cp1X, cp1Y, cp2X, cp2Y, endX, endY, progress);

	// Build SVG path from sampled points
	const pathD = pts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ');

	// Arrowhead at the tip
	const last = pts[pts.length - 1];
	const prev = pts[pts.length - 2] ?? pts[0];
	const angle = Math.atan2(last.y - prev.y, last.x - prev.x);
	const headLen = 22;
	const spread = 0.45;
	const hx1 = last.x - headLen * Math.cos(angle - spread);
	const hy1 = last.y - headLen * Math.sin(angle - spread);
	const hx2 = last.x - headLen * Math.cos(angle + spread);
	const hy2 = last.y - headLen * Math.sin(angle + spread);
	const head = `${last.x},${last.y} ${hx1},${hy1} ${hx2},${hy2}`;

	return {path: pathD, head};
}

function sampleBezier(
	x0: number, y0: number,
	cx1: number, cy1: number,
	cx2: number, cy2: number,
	x1: number, y1: number,
	progress: number,
	steps = 40
) {
	const points: {x: number; y: number}[] = [];
	const count = Math.max(2, Math.round(steps * progress));
	for (let i = 0; i <= count; i++) {
		const t = (i / steps) * progress;
		const mt = 1 - t;
		const x = mt * mt * mt * x0 + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * x1;
		const y = mt * mt * mt * y0 + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * y1;
		points.push({x, y});
	}
	return points;
}
