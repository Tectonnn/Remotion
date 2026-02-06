import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';

interface SubmarineProps {
	frame: number;
	currentDepth: number;
}

export const Submarine: React.FC<SubmarineProps> = ({frame, currentDepth}) => {
	const {width, height} = useVideoConfig();

	// Submarine bobs gently
	const bobY = Math.sin(frame * 0.04) * 8;
	const bobX = Math.sin(frame * 0.025) * 5;
	const tilt = Math.sin(frame * 0.03) * 2;

	// Submarine positioned center of screen
	const subX = width / 2 + bobX;
	const subY = height / 2 + bobY;

	// Headlight glow increases in darkness
	const headlightOpacity = Math.min(1, currentDepth / 1500);
	const headlightSize = 200 + currentDepth / 20;

	return (
		<AbsoluteFill>
			{/* Headlight cone */}
			{headlightOpacity > 0.05 && (
				<div
					style={{
						position: 'absolute',
						left: subX + 30,
						top: subY - headlightSize / 2 + 30,
						width: headlightSize * 1.5,
						height: headlightSize,
						background: `radial-gradient(ellipse at left center, rgba(255, 255, 200, ${headlightOpacity * 0.15}) 0%, transparent 70%)`,
						transform: `rotate(${tilt + 5}deg)`,
						transformOrigin: 'left center',
						filter: 'blur(10px)',
					}}
				/>
			)}

			{/* Submarine body */}
			<div
				style={{
					position: 'absolute',
					left: subX - 75,
					top: subY - 25,
					transform: `rotate(${tilt}deg)`,
					transformOrigin: 'center',
				}}
			>
				<svg width="150" height="80" viewBox="0 0 150 80">
					{/* Main hull */}
					<ellipse
						cx="75"
						cy="45"
						rx="65"
						ry="25"
						fill="#d4a017"
						stroke="#b8860b"
						strokeWidth="2"
					/>

					{/* Conning tower */}
					<rect
						x="55"
						y="15"
						width="30"
						height="20"
						rx="5"
						fill="#c4920f"
						stroke="#b8860b"
						strokeWidth="1.5"
					/>

					{/* Periscope */}
					<rect x="68" y="5" width="4" height="12" fill="#a0780a" rx="1" />

					{/* Windows */}
					<circle cx="45" cy="45" r="7" fill="#87ceeb" stroke="#5f9ea0" strokeWidth="1.5">
						<animate
							attributeName="opacity"
							values="0.8;1;0.8"
							dur="2s"
							repeatCount="indefinite"
						/>
					</circle>
					<circle cx="65" cy="45" r="7" fill="#87ceeb" stroke="#5f9ea0" strokeWidth="1.5">
						<animate
							attributeName="opacity"
							values="0.9;0.7;0.9"
							dur="2.5s"
							repeatCount="indefinite"
						/>
					</circle>
					<circle cx="85" cy="45" r="7" fill="#87ceeb" stroke="#5f9ea0" strokeWidth="1.5">
						<animate
							attributeName="opacity"
							values="0.7;1;0.7"
							dur="1.8s"
							repeatCount="indefinite"
						/>
					</circle>

					{/* Propeller */}
					<g transform="translate(140, 45)">
						<rect x="-3" y="-2" width="6" height="4" fill="#8B7355" />
						<ellipse
							cx="3"
							cy="0"
							rx="3"
							ry="10"
							fill="#a0780a"
							opacity="0.7"
						>
							<animateTransform
								attributeName="transform"
								type="rotate"
								from="0 3 0"
								to="360 3 0"
								dur="0.3s"
								repeatCount="indefinite"
							/>
						</ellipse>
					</g>

					{/* Front light */}
					<circle cx="12" cy="42" r="4" fill={`rgba(255, 255, 200, ${0.5 + headlightOpacity * 0.5})`}>
						<animate
							attributeName="r"
							values="4;5;4"
							dur="1.5s"
							repeatCount="indefinite"
						/>
					</circle>

					{/* Hull details - rivets */}
					{[30, 50, 70, 90, 110].map((x) => (
						<circle
							key={x}
							cx={x}
							cy="60"
							r="1.5"
							fill="#8B7355"
						/>
					))}

					{/* Bottom fin */}
					<polygon points="60,68 90,68 80,78" fill="#b8860b" />
				</svg>
			</div>

			{/* Bubbles from submarine */}
			{Array.from({length: 6}, (_, i) => {
				const bubbleAge = (frame * 1.5 + i * 15) % 90;
				const bubbleY = subY - 10 - bubbleAge * 2;
				const bubbleX =
					subX - 10 + Math.sin(bubbleAge * 0.1 + i) * 15 + i * 5;
				const bubbleSize = 3 + Math.sin(i * 2) * 2;
				const bubbleOpacity = Math.max(0, 1 - bubbleAge / 90);

				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: bubbleX,
							top: bubbleY,
							width: bubbleSize,
							height: bubbleSize,
							borderRadius: '50%',
							background: `rgba(180, 220, 255, ${bubbleOpacity * 0.6})`,
							border: `1px solid rgba(200, 230, 255, ${bubbleOpacity * 0.4})`,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};
