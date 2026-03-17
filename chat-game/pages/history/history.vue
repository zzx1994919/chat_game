<template>
	<view class="container">
		<view class="header">
			<text class="title">历史记录</text>
		</view>

		<view v-if="historyList.length > 0" class="history-list">
			<view v-for="(item, index) in historyList" :key="item.id" class="history-item">
				<view class="item-content" @click="continueChat(index)">
					<view class="item-header">
						<text class="item-title">{{ item.title || '新对话' }}</text>
						<text class="item-date">{{ formatDate(item.savedAt) }}</text>
					</view>
					<view class="item-preview">
						<text>{{ item.messages.length }} 条对话</text>
					</view>
				</view>
				<view class="item-actions">
					<text class="action-btn delete" @click.stop="deleteHistory(item.id)">删除</text>
				</view>
			</view>
		</view>

		<view v-else class="empty-tip">
			<view class="empty-icon">📭</view>
			<text>暂无历史记录</text>
		</view>
	</view>
</template>

<script>
import { getHistoryChat, deleteHistoryChat, saveChatProgress, clearChatProgress } from '../../utils/storage.js'

export default {
	data() {
		return {
			historyList: []
		}
	},

	onShow() {
		this.loadHistory()
	},

	methods: {
		loadHistory() {
			this.historyList = getHistoryChat()
		},

		formatDate(timestamp) {
			if (!timestamp) return ''
			const date = new Date(timestamp)
			const month = (date.getMonth() + 1).toString().padStart(2, '0')
			const day = date.getDate().toString().padStart(2, '0')
			const hour = date.getHours().toString().padStart(2, '0')
			const minute = date.getMinutes().toString().padStart(2, '0')
			return `${month}-${day} ${hour}:${minute}`
		},

		continueChat(index) {
			const history = this.historyList[index]
			if (history) {
				// 保存当前进度以便继续
				saveChatProgress(history.messages, history.personaInfo)
				uni.showModal({
					title: '继续对话',
					content: '是否继续这个对话？',
					confirmText: '继续',
					success: (res) => {
						if (res.confirm) {
							uni.navigateTo({
								url: '/pages/game/game'
							})
						}
					}
				})
			}
		},

		deleteHistory(id) {
			uni.showModal({
				title: '确认删除',
				content: '确定要删除这条历史记录吗？',
				success: (res) => {
					if (res.confirm) {
						deleteHistoryChat(id)
						this.historyList = getHistoryChat()
						uni.showToast({
							title: '已删除',
							icon: 'success'
						})
					}
				}
			})
		}
	}
}
</script>

<style lang="scss">
$pixel-color: #ff6b9d;
$pixel-bg: #1a1a2e;
$pixel-highlight: #e94560;

.container {
	min-height: 100vh;
	background-color: $pixel-bg;
	padding: 20rpx;
	padding-bottom: 60rpx;
}

.header {
  text-align: center;
  padding: 30rpx 0;

  .title {
    font-size: 40rpx;
    font-weight: bold;
    color: $pixel-color;
    text-shadow: 4rpx 4rpx 0px rgba(0, 0, 0, 0.3);
    letter-spacing: 4rpx;
  }
}

.history-list {
	.history-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: rgba(255, 255, 255, 0.05);
		border: 4rpx solid rgba(255, 255, 255, 0.1);
		border-radius: 8rpx;
		padding: 20rpx;
		margin-bottom: 16rpx;

		.item-content {
			flex: 1;

			.item-header {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 8rpx;

				.item-title {
					color: #fff;
					font-size: 28rpx;
					font-weight: bold;
				}

				.item-date {
					color: rgba(255, 255, 255, 0.5);
					font-size: 22rpx;
				}
			}

			.item-preview {
				text {
					color: rgba(255, 255, 255, 0.5);
					font-size: 24rpx;
				}
			}
		}

		.item-actions {
			margin-left: 20rpx;

			.action-btn {
				padding: 12rpx 20rpx;
				border-radius: 4rpx;
				font-size: 24rpx;
				font-weight: bold;

				&.delete {
					background: #e74c3c;
					color: #fff;
					box-shadow: 4rpx 4rpx 0px rgba(0, 0, 0, 0.3);
				}

				&:active {
					transform: translate(2rpx, 2rpx);
					box-shadow: 2rpx 2rpx 0px rgba(0, 0, 0, 0.3);
				}
			}
		}
	}
}

.empty-tip {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 100rpx 0;

	.empty-icon {
		font-size: 100rpx;
		margin-bottom: 30rpx;
	}

	text {
		color: rgba(255, 255, 255, 0.5);
		font-size: 28rpx;
	}
}
</style>
