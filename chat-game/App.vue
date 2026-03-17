<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 全局像素风格样式 */
	page {
		background-color: #1a1a2e;
		color: #ffffff;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
	}

	/* 像素风按钮 */
	.pixel-btn {
		padding: 20rpx 40rpx;
		font-size: 28rpx;
		font-weight: bold;
		border-radius: 8rpx;
		text-align: center;
		background: linear-gradient(180deg, #ff6b9d 0%, #e94560 100%);
		color: #fff;
		box-shadow: 6rpx 6rpx 0px rgba(0, 0, 0, 0.3);
		border: none;

		&:active {
			transform: translate(4rpx, 4rpx);
			box-shadow: 2rpx 2rpx 0px rgba(0, 0, 0, 0.3);
		}

		&[disabled] {
			background: #666;
			box-shadow: none;
			cursor: not-allowed;
		}
	}

	/* 像素风输入框 */
	.pixel-input {
		border: 4rpx solid #ff6b9d;
		border-radius: 8rpx;
		background: rgba(255, 255, 255, 0.1);
		color: #fff;
		padding: 16rpx;
		font-size: 28rpx;

		&::placeholder {
			color: rgba(255, 255, 255, 0.4);
		}
	}

	/* 像素风卡片 */
	.pixel-card {
		background: rgba(255, 255, 255, 0.05);
		border: 4rpx solid rgba(255, 255, 255, 0.1);
		border-radius: 8rpx;
		padding: 20rpx;
		box-shadow: 6rpx 6rpx 0px rgba(0, 0, 0, 0.2);
	}

	/* 滚动条样式 */
	::-webkit-scrollbar {
		width: 12rpx;
		height: 12rpx;
	}

	::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
	}

	::-webkit-scrollbar-thumb {
		background: #ff6b9d;
		border-radius: 6rpx;
	}

	/* 通用标题样式 */
	.pixel-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #ff6b9d;
		text-shadow: 4rpx 4rpx 0px rgba(0, 0, 0, 0.3);
		letter-spacing: 4rpx;
	}
</style>
