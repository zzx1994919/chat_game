<template>
	<view class="container">
		<view class="pixel-bg">
			<view class="stars">
				<text v-for="i in 20" :key="i" class="star" :style="{ left: Math.random() * 100 + '%', top: Math.random() * 60 + '%', animationDelay: Math.random() * 2 + 's' }">*</text>
			</view>
		</view>

		<view class="title-area">
			<view class="pixel-title">
				<text class="pixel-text">破防吧！前任</text>
			</view>
			<view class="subtitle">
				<text>气死前任指南</text>
			</view>
		</view>

		<view class="character-area">
			<view class="pixel-character">
				<view class="face">
					<view class="eyes">
						<view class="eye left"></view>
						<view class="eye right"></view>
					</view>
					<view class="mouth"></view>
				</view>
			</view>
		</view>

		<view class="menu-area">
			<view class="btn-group">
				<view class="pixel-btn primary" @click="goToGame">
					<text>开始游戏</text>
				</view>
				<view class="pixel-btn secondary" @click="goToSet">
					<text>定制性格</text>
				</view>
				<view class="pixel-btn tertiary" @click="goToHistory">
					<text>历史记录</text>
				</view>
			</view>
		</view>

		<view class="tips-area">
			<view class="tips-title">游戏说明</view>
			<view class="tips-content">
				<text>1. 选择或自定义前任性格</text>
				<text>2. 输入前任纠缠你的事情</text>
				<text>3. 用话语气炸他直到破防</text>
				<text>4. 破防值达到100即可通关</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			Math: Math
		}
	},
	methods: {
		goToGame() {
			uni.navigateTo({
				url: '/pages/game/game'
			});
		},
		goToSet() {
			uni.navigateTo({
				url: '/pages/set/set'
			});
		},
		goToHistory() {
			uni.navigateTo({
				url: '/pages/history/history'
			});
		}
	}
}
</script>

<style lang="scss">
/* 全局像素风格 */
$pixel-color: #ff6b9d;
$pixel-bg: #1a1a2e;
$pixel-accent: #16213e;
$pixel-highlight: #e94560;

.container {
	min-height: 100vh;
	background-color: $pixel-bg;
	position: relative;
	overflow: hidden;
	padding: 40rpx;
}

.pixel-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: 0;

	.stars {
		.star {
			position: absolute;
			color: #fff;
			font-size: 24rpx;
			animation: twinkle 2s infinite;
		}
	}
}

@keyframes twinkle {
	0%, 100% { opacity: 0.3; }
	50% { opacity: 1; }
}

.title-area {
	position: relative;
	z-index: 1;
	text-align: center;
	margin-top: 60rpx;

	.pixel-title {
		background: linear-gradient(180deg, $pixel-color 0%, $pixel-highlight 100%);
		padding: 20rpx 40rpx;
		border-radius: 8rpx;
		box-shadow:
			8rpx 8rpx 0px rgba(0, 0, 0, 0.3),
			-4rpx -4rpx 0px rgba(255, 255, 255, 0.1) inset;
		display: inline-block;
		margin-bottom: 16rpx;

		.pixel-text {
			font-size: 56rpx;
			font-weight: bold;
			color: #ffffff;
			text-shadow: 4rpx 4rpx 0px rgba(0, 0, 0, 0.3);
			letter-spacing: 8rpx;
		}
	}

	.subtitle {
		text {
			color: #888;
			font-size: 28rpx;
			letter-spacing: 4rpx;
		}
	}
}

.character-area {
	position: relative;
	z-index: 1;
	display: flex;
	justify-content: center;
	margin: 60rpx 0;

	.pixel-character {
		width: 200rpx;
		height: 200rpx;
		background: linear-gradient(180deg, #ffcc00 0%, #ff9500 100%);
		border-radius: 16rpx;
		box-shadow:
			8rpx 8rpx 0px rgba(0, 0, 0, 0.3),
			-4rpx -4rpx 0px rgba(255, 255, 255, 0.2) inset;
		display: flex;
		align-items: center;
		justify-content: center;
		animation: bounce 2s infinite;

		.face {
			.eyes {
				display: flex;
				gap: 40rpx;
				justify-content: center;

				.eye {
					width: 24rpx;
					height: 24rpx;
					background: #000;
					border-radius: 4rpx;

					&.left {
						animation: blink 3s infinite;
					}
					&.right {
						animation: blink 3s infinite 0.5s;
					}
				}
			}

			.mouth {
				width: 60rpx;
				height: 20rpx;
				background: #000;
				border-radius: 0 0 20rpx 20rpx;
				margin-top: 24rpx;
				animation: talk 0.5s infinite alternate;
			}
		}
	}
}

@keyframes bounce {
	0%, 100% { transform: translateY(0); }
	50% { transform: translateY(-20rpx); }
}

@keyframes blink {
	0%, 90%, 100% { transform: scaleY(1); }
	95% { transform: scaleY(0.1); }
}

@keyframes talk {
	from { height: 10rpx; }
	to { height: 30rpx; }
}

.menu-area {
	position: relative;
	z-index: 1;
	margin-top: 40rpx;

	.btn-group {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 30rpx;
	}
}

.pixel-btn {
	padding: 24rpx 60rpx;
	font-size: 32rpx;
	font-weight: bold;
	border-radius: 8rpx;
	text-align: center;
	cursor: pointer;
	position: relative;
	transition: transform 0.1s;

	&:active {
		transform: translate(4rpx, 4rpx);
	}

	&.primary {
		background: linear-gradient(180deg, $pixel-color 0%, $pixel-highlight 100%);
		color: #fff;
		box-shadow:
			8rpx 8rpx 0px rgba(0, 0, 0, 0.3),
			-4rpx -4rpx 0px rgba(255, 255, 255, 0.2) inset;
	}

	&.secondary {
		background: linear-gradient(180deg, #4ecca3 0%, #3db892 100%);
		color: #fff;
		box-shadow:
			8rpx 8rpx 0px rgba(0, 0, 0, 0.3),
			-4rpx -4rpx 0px rgba(255, 255, 255, 0.2) inset;
	}

	&.tertiary {
		background: linear-gradient(180deg, #a8a8a8 0%, #888888 100%);
		color: #fff;
		box-shadow:
			8rpx 8rpx 0px rgba(0, 0, 0, 0.3),
			-4rpx -4rpx 0px rgba(255, 255, 255, 0.2) inset;
	}
}

.tips-area {
	position: relative;
	z-index: 1;
	margin-top: 80rpx;
	background: rgba(255, 255, 255, 0.05);
	padding: 30rpx;
	border-radius: 8rpx;
	border: 4rpx solid rgba(255, 255, 255, 0.1);

	.tips-title {
		color: $pixel-color;
		font-size: 28rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		text-align: center;
	}

	.tips-content {
		display: flex;
		flex-direction: column;
		gap: 12rpx;

		text {
			color: #aaa;
			font-size: 24rpx;
			line-height: 1.6;
		}
	}
}
</style>
