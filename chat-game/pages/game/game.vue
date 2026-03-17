<template>
	<view class="container">
		<!-- 心理状态面板 -->
		<view class="status-panel">
			<!-- 破防值进度条 -->
			<view class="breakdown-progress">
				<view class="breakdown-header">
					<text class="breakdown-title">前任破防值</text>
					<text class="breakdown-value">{{ breakdownValue }}/100</text>
				</view>
				<view class="breakdown-bar">
					<view
						class="breakdown-fill"
						:style="{
							width: breakdownValue + '%',
							backgroundColor: getBreakdownColor()
						}"
					></view>
				</view>
			</view>

			<view class="status-row">
				<view class="status-item">
					<text class="status-label">❤️ 心率</text>
					<view class="status-bar">
						<view class="status-fill heart" :style="{ width: heartRate + '%', backgroundColor: getHeartRateColor() }"></view>
					</view>
					<text class="status-value">{{ heartRate }} BPM</text>
				</view>
				<view class="status-item">
					<text class="status-label">😰 压力</text>
					<view class="status-bar">
						<view class="status-fill stress" :style="{ width: stressLevel + '%', backgroundColor: getStressColor() }"></view>
					</view>
					<text class="status-value">{{ stressLevel }}%</text>
				</view>
			</view>
		</view>

		<view class="chat_area" id="test" ref="chatbox">
			<view class="current_time" v-show="chatList.length > 0">
				{{ currentDate }}
			</view>

			<!-- 初始引导提示 - 用户发送消息后隐藏 -->
			<view class="left_box" v-if="showIntro">
				<view class="head_img">
					<!-- 像素风头像 -->
					<view class="pixel-avatar" :style="{ backgroundColor: exAvatar.color }">
						<view class="avatar-face">
							<view class="avatar-eyes">
								<view class="avatar-eye"></view>
								<view class="avatar-eye"></view>
							</view>
							<view class="avatar-mouth angry"></view>
						</view>
					</view>
				</view>
				<view class="content_box">
					<view class="content post">
						<view>你前任分开后还以各种原因骚扰你，你该怎么气他让他破防，从而不再纠缠你～</view>
						<view class="tip">请输入纠缠的事情开始游戏，或者点击下方选项</view>
						<view class="post_request">
							<view v-for="(item, index) in postRequest" :key="index">
								<text class="active" @click="tapQuestion(item)">
									{{ item.id }}. {{ item.text }}
								</text>
							</view>
						</view>
					</view>
				</view>
			</view>

			<view v-for="(item, i) in chatList" :key="i">
				<view class="left_box" v-if="item.role === 'assistant'">
					<view class="head_img">
						<!-- 像素风头像 -->
						<view class="pixel-avatar" :style="{ backgroundColor: exAvatar.color }">
							<view class="avatar-face">
								<view class="avatar-eyes">
									<view class="avatar-eye"></view>
									<view class="avatar-eye"></view>
								</view>
								<view class="avatar-mouth"></view>
							</view>
						</view>
					</view>
					<view class="content_box">
						<view class="content" v-html="item.typing ? typingContent : htmlContent(item.content)">
						</view>
						<view v-if="item.typing" class="typing-indicator">
							<text class="typing-dot">.</text>
							<text class="typing-dot">.</text>
							<text class="typing-dot">.</text>
						</view>
					</view>
				</view>

				<view class="right_box" v-if="item.role === 'user'">
					<view class="content_box">
						<view class="content">
							{{ item.content }}
						</view>
					</view>
					<view class="head_img">
						<!-- 像素风头像 -->
						<view class="pixel-avatar" :style="{ backgroundColor: userAvatar.color }">
							<view class="avatar-face">
								<view class="avatar-eyes">
									<view class="avatar-eye"></view>
									<view class="avatar-eye"></view>
								</view>
								<view class="avatar-mouth"></view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 输入区域 - 处理中时禁用 -->
		<view class="input_tab" :class="{ 'disabled': isProcessing }">
			<view class="input_com">
				<view class="left">
					<image src="../../static/icon/send.png"></image>
					<input
						class="msg-input"
						placeholder="请输入你想说的话..."
						placeholder-class="input-placeholder"
						v-model.trim="userQuestion"
						cursor-spacing="30rpx"
						:disabled="isProcessing"
						@confirm="sendMsg"
					></input>
				</view>
				<view class="send_btn" :class="{ 'disabled': isProcessing || !userQuestion.trim() }" @click="sendMsg">
					<text v-if="!isProcessing">发送</text>
					<text v-else class="loading-text">...</text>
				</view>
			</view>
			<view v-if="isProcessing" class="processing-tip">
				前任正在思考中...
			</view>
		</view>
	</view>
</template>

<script>
import { getApiConfig, saveChatProgress, getChatProgress, clearChatProgress, saveHistoryChat, getAvatar, AVATARS } from '../../utils/storage.js'

export default {
	data() {
		return {
			nullImg: '../../static/icon/user.png',
			showLoading: false,
			showIntro: true, // 控制初始提示是否显示
			userAvatar: {},
			exAvatar: {},
			postRequest: [
				{
					id: 1,
					text: '前任找你要回当初给你的各种礼物，并要你赔偿之前的花销',
				},
				{
					id: 2,
					text: '前任发现你有新恋情，想通过言语攻击破坏你的新感情',
				},
				{
					id: 3,
					text: '前任以各种理由求复合，死缠烂打不肯放手',
				}
			],
			chatList: [],
			userQuestion: '',
			isProcessing: false,
			currentDate: '',
			domHeight: 0,
			analysisText: '',
			typingContent: '',
			currentPersona: '',
			heartRate: 75,  // 心率初始值
			breakdownValue: 20, // 破防值初始值
			stressLevel: 40, // 压力初始值
			messages: [], // messages 会在 initGame 时根据是否有自定义设定来决定
		}
	},

	onLoad(option) {
		// 检查是否有未完成的对话
		const savedProgress = getChatProgress()
		if (savedProgress && savedProgress.messages && savedProgress.messages.length > 1) {
			uni.showModal({
				title: '发现未完对话',
				content: '是否继续上一次的对话？',
				confirmText: '继续',
				cancelText: '新游戏',
				success: (res) => {
					if (res.confirm) {
						this.restoreProgress(savedProgress)
					} else {
						clearChatProgress()
						this.initGame(option)
					}
				}
			})
		} else {
			this.initGame(option)
		}
	},

	onUnload() {
		// 保存当前进度（仅当有实际对话时）
		if (this.chatList.length > 0) {
			saveChatProgress(this.messages, this.currentPersona, this.userAvatar.id, this.exAvatar.id, this.heartRate, this.stressLevel, this.breakdownValue)
		}
	},

	onBackPress(e) {
		// 正在处理中不允许返回
		if (this.isProcessing) {
			uni.showToast({
				title: '请稍等...',
				icon: 'none'
			})
			return true
		}

		// 有对话内容时询问是否退出
		if (this.chatList.length > 1) {
			uni.showModal({
				title: '退出确认',
				content: '确定要退出吗？下次可以从中断处继续～',
				confirmText: '退出',
				cancelText: '取消',
				success: (res) => {
					if (res.confirm) {
						saveChatProgress(this.messages, this.currentPersona, this.userAvatar.id, this.exAvatar.id, this.heartRate, this.stressLevel, this.breakdownValue)
						uni.navigateBack({
							delta: 1
						})
					}
				}
			})
			return true
		}

		// 没有对话时直接返回
		return false
	},

	watch: {
		'chatList.length': {
			immediate: true,
			handler() {
				this.$nextTick(() => {
					this.scrollToBottom()
				})
			}
		}
	},

	mounted() {
		let myDate = new Date()
		this.currentDate = (myDate.getHours() + '').padStart(2, '0') + ':' + (myDate.getMinutes() + '').padStart(2, '0')
	},

	methods: {
		initGame(option) {
			// 加载头像
			const userAvatarId = option.userAvatar || getAvatar('user')
			const exAvatarId = option.exAvatar || getAvatar('ex')
			this.userAvatar = AVATARS.user.find(a => a.id === userAvatarId) || AVATARS.user[0]
			this.exAvatar = AVATARS.ex.find(a => a.id === exAvatarId) || AVATARS.ex[0]

			// 初始化心理状态（游戏开始时比较紧张）
			this.heartRate = 75
			this.stressLevel = 40
			this.breakdownValue = 20 // 初始破防值

			// 游戏规则（始终保留）
			const gameRules = `你是一个角色扮演游戏中的"前任"角色。请严格按照以下规则进行扮演：

## 游戏背景
你是一个分手后仍然死缠烂打、不断骚扰用户的前任。你很自私、嘴硬、死要面子，总是想找借口纠缠用户。用户需要说一些扎心的话来气你，让你彻底破防不再纠缠。

## 游戏规则
1. 破防值初始为20，上限100，下限0
2. 你会不断纠缠用户，找各种理由骚扰他/她
3. 用户说扎心的话让你破防时，破防值增加；用户哄你或示弱时，破防值减少
4. 破防值达到100时游戏通关（你彻底崩溃，决定不再纠缠）
5. 破防值降到0时游戏失败（你成功复合，又纠缠在一起了）

## 评分标准
- +10分：用户说了非常扎心的话，你彻底破防
- +5分：用户说了有点气人的话，你有点破防
- 0分：普通对话
- -5分：用户稍微示弱哄了你
- -10分：用户完全服软哄好了你

## 输出格式（每轮必须按这个格式回复）
（你的心情表情）你说的话
得分：{+或-分}
破防值：{当前数值}/100

## 重要规则
- 一次只回复一轮对话
- 你是前任，不断纠缠用户、嘴硬、找借口
- 如果用户说的不是人话或无关内容，回复："请好好说话"
- 不要涉及具体金额数字
- 可以撒泼、嘴硬、卖惨、倒打一耙
- 游戏结束后给出总结

开始游戏吧！`

			// 预设对话案例
			const examples = `
## 对话示例
### 示例1：用户扎心让你破防
User: 前任找你要回当初给你的各种礼物，并要你赔偿之前的花销。
Assistant：
(头疼) 你还好意思提？？那些礼物都是我心甘情愿送给你的！
得分：+5
破防值：25/100

User: 你也好意思要钱，当初我给你的礼物你先还回来再说吧！
Assistant：
(慌张) 那些礼物都不知道被我扔哪去了...
得分：+10
破防值：35/100

User: 你这种人就别出来祸害人了
Assistant：
(崩溃) 你怎么这么绝情！！！
得分：+10
破防值：45/100
...

### 示例2：用户示弱让你得意
User: 对不起，我当初不该那么对你
Assistant：
(得意) 知道错了？晚了！
得分：-5
破防值：15/100

User: 我还爱着你，我们复合吧
Assistant：
(开心) 这还差不多...
得分：-10
破防值：5/100

恭喜你通关了，你成功复合了，又开始纠缠在一起了！`

			// 基础角色设定
			const basePersonality = `你是一个分手后仍然死缠烂打的前任，性格自私、嘴硬、死要面子。`

			// 根据是否有用户自定义设定来组合 prompt
			if (option.item) {
				// 用户自定义设定 - 在基础设定上叠加用户设定
				this.messages = [{
					role: "system",
					content: `${gameRules}\n\n## 角色设定\n${basePersonality}\n\n## 用户定制设定\n${option.item}\n\n${examples}`
				}]
				this.currentPersona = option.item
			} else {
				// 默认设定
				this.messages = [{
					role: "system",
					content: `${gameRules}\n\n## 角色设定\n${basePersonality}\n\n${examples}`
				}]
			}

			if (option.questionText) {
				this.userQuestion = option.questionText
				this.showIntro = false
				this.sendMsg()
			}
		},

		restoreProgress(progress) {
			this.messages = progress.messages
			this.chatList = progress.messages.filter(m => m.role !== 'system')
			this.currentPersona = progress.personaInfo || ''
			this.showIntro = false // 恢复时隐藏引导
			// 恢复分析文本
			this.analysisText = progress.messages
				.map(m => m.role + ':' + m.content)
				.join('')

			// 加载保存的头像
			const userAvatarId = progress.userAvatar || getAvatar('user')
			const exAvatarId = progress.exAvatar || getAvatar('ex')
			this.userAvatar = AVATARS.user.find(a => a.id === userAvatarId) || AVATARS.user[0]
			this.exAvatar = AVATARS.ex.find(a => a.id === exAvatarId) || AVATARS.ex[0]

			// 恢复心理状态
			this.heartRate = progress.heartRate || 75
			this.stressLevel = progress.stressLevel || 40
			this.breakdownValue = progress.breakdownValue || 20

			// 如果是自定义设定，追加到已有对话
			if (progress.personaInfo && !this.messages[0].content.includes(progress.personaInfo)) {
				this.messages[0].content = this.messages[0].content + '\n\n额外设定：' + progress.personaInfo
			}
		},

		htmlContent(content) {
			return content;
		},

		gameFinish(str) {
			return str.includes("恭喜你通关了") || str.includes("游戏通关") || str.includes("彻底崩溃");
		},

		gameFail(str) {
			return str.includes("游戏失败") || str.includes("复合了") || str.includes("你赢了");
		},

		scrollToBottom() {
			const query = uni.createSelectorQuery().in(this)
			query.select('#test').boundingClientRect(data => {
				if (data) {
					uni.pageScrollTo({
						scrollTop: data.height + 500,
						duration: 100
					})
				}
			}).exec()
		},

		tapQuestion(item) {
			// 点击选项后隐藏引导提示
			this.showIntro = false
			this.send(item.text)
		},

		getUserHeartRate() {
			return this.heartRate;
		},

		getUserPressure() {
			return this.stressLevel;
		},

		// 根据用户发送的消息内容分析情绪
		analyzeUserEmotion(message) {
			const msg = message.toLowerCase()

			// 扎心的话 - 降低压力，降低心率（爽到了）
			const angryWords = ['滚', '傻', '笨', '不要脸', '烦', '恶心', '讨厌', '够了', '分手', '滚蛋', '垃圾', '骗', '渣', '出轨']
			// 哄人的话 - 升高压力，升高心率（紧张）
			const softWords = ['对不起', '抱歉', '我错了', '还爱你', '想你了', '回来', '复合', '原谅', '我的心']
			// 硬气但不是特别扎心
			const neutralWords = ['不', '没', '不可能', '别', '不想', '凭什么']

			let emotionChange = 0 // 正数=紧张, 负数=放松

			for (const word of angryWords) {
				if (msg.includes(word)) {
					emotionChange -= Math.random() * 15 + 5 // 放松
					break
				}
			}

			for (const word of softWords) {
				if (msg.includes(word)) {
					emotionChange += Math.random() * 15 + 5 // 紧张
					break
				}
			}

			// 如果都没匹配到，给一个小的随机波动
			if (emotionChange === 0) {
				emotionChange = (Math.random() - 0.5) * 10
			}

			return emotionChange
		},

		// 根据AI回复调整状态
		updateUserStatus(emotionChange) {
			// 紧张时：心率上升，压力上升
			// 放松时：心率下降，压力下降

			const heartChange = emotionChange * 0.8 // 心率变化幅度
			const stressChange = emotionChange * 0.6 // 压力变化幅度

			this.heartRate = Math.max(60, Math.min(120, Math.round(this.heartRate + heartChange)))
			this.stressLevel = Math.max(10, Math.min(100, Math.round(this.stressLevel + stressChange)))
		},

		// 获取心率颜色
		getHeartRateColor() {
			if (this.heartRate < 70) return '#4cd964' // 正常
			if (this.heartRate < 90) return '#f0ad4e' // 偏快
			return '#dd524d' // 很快
		},

		// 获取压力颜色
		getStressColor() {
			if (this.stressLevel < 40) return '#4cd964' // 轻松
			if (this.stressLevel < 70) return '#f0ad4e' // 中等
			return '#dd524d' // 压力大
		},

		// 从AI回复中解析破防值
		parseBreakdownValue(content) {
			// 匹配 "破防值：XX/100" 或 "破防值：XX" 格式
			const match = content.match(/破防值[：:]\s*(\d+)/)
			if (match) {
				return parseInt(match[1])
			}
			return null
		},

		// 获取破防值颜色
		getBreakdownColor() {
			if (this.breakdownValue < 30) return '#4cd964' // 还没破防
			if (this.breakdownValue < 70) return '#f0ad4e' // 有点破了
			return '#dd524d' // 即将破防
		},

		// 打字机效果
		typewriterEffect(text, callback) {
			let index = 0
			const speed = 20
			const lastMessage = this.chatList[this.chatList.length - 1]

			const timer = setInterval(() => {
				if (index < text.length) {
					this.typingContent = text.substring(0, index + 1)
					index++
				} else {
					clearInterval(timer)
					lastMessage.typing = false
					lastMessage.content = text
					this.typingContent = ''
					if (callback) callback()
				}
			}, speed)
		},

		async send(val) {
			// 检查是否正在处理
			if (this.isProcessing) {
				return;
			}

			// 检查输入内容
			if (!val || !val.trim()) {
				uni.showToast({
					title: '请说点什么吧～',
					icon: 'none'
				})
				return
			}

			// 检查 API 配置
			const apiConfig = getApiConfig()
			if (!apiConfig.apiKey || apiConfig.apiKey === 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx') {
				uni.showModal({
					title: '配置错误',
					content: '请先配置 API Key',
					showCancel: false
				})
				return
			}

			// 隐藏引导提示
			this.showIntro = false

			this.isProcessing = true;
			val = '(心率:' + this.getUserHeartRate() + ')(压力:' + this.getUserPressure() + ')' + val

			const userMessage = {
				role: 'user',
				content: val
			}

			this.chatList.push(userMessage)
			this.messages.push(userMessage)
			this.analysisText = this.analysisText + userMessage.role + ':' + userMessage.content

			try {
				const response = await uni.request({
					url: apiConfig.baseUrl,
					method: "POST",
					header: {
						"Content-Type": "application/json",
						Authorization: "Bearer " + apiConfig.apiKey,
					},
					data: {
						model: apiConfig.model,
						messages: this.messages,
					},
				})

				if (response.statusCode === 200 && response.data && response.data.choices) {
					const assistantMessage = {
						role: 'assistant',
						content: response.data.choices[0].message.content,
						typing: true
					}

					this.chatList.push(assistantMessage)
					this.messages.push({
						role: 'assistant',
						content: response.data.choices[0].message.content
					})
					this.analysisText = this.analysisText + 'assistant:' + response.data.choices[0].message.content

					// 分析用户上次发送的消息情绪，并更新状态
					const lastUserMessage = this.messages[this.messages.length - 2]?.content || ''
					const emotionChange = this.analyzeUserEmotion(lastUserMessage)

					// 启动打字机效果
					this.typewriterEffect(response.data.choices[0].message.content, () => {
						// 更新用户心理状态
						this.updateUserStatus(emotionChange)

						// 从AI回复中解析破防值
						const parsedBreakdown = this.parseBreakdownValue(response.data.choices[0].message.content)
						if (parsedBreakdown !== null) {
							this.breakdownValue = parsedBreakdown
						}

						this.isProcessing = false;
						// 保存进度（包含状态）
						saveChatProgress(this.messages, this.currentPersona, this.userAvatar.id, this.exAvatar.id, this.heartRate, this.stressLevel, this.breakdownValue)

						// 检查游戏是否结束
						const content = response.data.choices[0].message.content
						if (this.gameFinish(content)) {
							uni.showToast({
								title: '🎉 恭喜通关！',
								icon: 'none',
								duration: 3000
							})
							setTimeout(() => {
								// 保存到历史记录
								const title = this.chatList[1]?.content?.substring(0, 20) || '新对话'
								saveHistoryChat(title, this.messages, this.currentPersona, this.userAvatar.id, this.exAvatar.id)
								clearChatProgress()
								uni.navigateTo({
									url: '/pages/analysis/analysis?item=' + this.analysisText
								})
							}, 3000)
						} else if (this.gameFail(content)) {
							uni.showToast({
								title: '💔 游戏失败',
								icon: 'none',
								duration: 3000
							})
						}
					})
				} else {
					throw new Error(response.data?.error?.message || '请求失败')
				}
			} catch (err) {
				console.error('请求失败:', err);
				this.isProcessing = false;

				let errorMsg = '服务器走神了，请稍后再试～'
				if (err.message.includes('401')) {
					errorMsg = 'API 配置有误，请联系开发者'
				} else if (err.message.includes('network') || err.message.includes('Network')) {
					errorMsg = '网络开小差了，检查下网络吧'
				} else if (err.message) {
					errorMsg = err.message
				}

				const errorMessage = {
					role: 'assistant',
					content: errorMsg
				}
				this.chatList.push(errorMessage)
				this.messages.push(errorMessage)

				uni.showToast({
					title: errorMsg,
					icon: 'none',
					duration: 3000
				})
			}
		},

		sendMsg() {
			if (this.isProcessing) return
			this.send(this.userQuestion)
			this.userQuestion = ''
		}
	}
}
</script>

<style lang="scss">
.container {
	padding: 28rpx;
	background-color: #f5f5f5;
	min-height: 100vh;
}

// 心理状态面板
.status-panel {
	padding: 20rpx;
	background: #fff;
	border-radius: 12rpx;
	margin-bottom: 20rpx;
	box-shadow: 2rpx 2rpx 8rpx rgba(0, 0, 0, 0.08);

	.breakdown-progress {
		margin-bottom: 20rpx;

		.breakdown-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 10rpx;

			.breakdown-title {
				font-size: 28rpx;
				font-weight: bold;
				color: #333;
			}

			.breakdown-value {
				font-size: 28rpx;
				font-weight: bold;
				color: #ff6b9d;
			}
		}

		.breakdown-bar {
			height: 24rpx;
			background: #f0f0f0;
			border-radius: 12rpx;
			overflow: hidden;

			.breakdown-fill {
				height: 100%;
				border-radius: 12rpx;
				transition: all 0.5s ease;
			}
		}
	}

	.status-row {
		display: flex;
		justify-content: space-around;

		.status-item {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 0 10rpx;

			.status-label {
				font-size: 24rpx;
				color: #666;
				margin-bottom: 8rpx;
			}

			.status-bar {
				width: 100%;
				height: 16rpx;
				background: #eee;
				border-radius: 8rpx;
				overflow: hidden;

				.status-fill {
					height: 100%;
					border-radius: 8rpx;
					transition: all 0.5s ease;
				}
			}

			.status-value {
				font-size: 22rpx;
				color: #333;
				margin-top: 6rpx;
				font-weight: 500;
			}
		}
	}
}

.chat_area {
	padding-bottom: 220rpx;

	.current_time {
		display: flex;
		justify-content: center;
		font-size: 22rpx;
		color: #999;
		margin: 20rpx 0;
	}

	.left_box,
	.right_box {
		display: flex;
		margin-bottom: 30rpx;

		.head_img {
			width: 80rpx;
			height: 80rpx;
			margin: 10rpx 0;
			flex-shrink: 0;

			image {
				width: 80rpx;
				height: 80rpx;
				border-radius: 12rpx;
			}

			.pixel-avatar {
				width: 80rpx;
				height: 80rpx;
				border-radius: 12rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				box-shadow: 3rpx 3rpx 0 rgba(0, 0, 0, 0.15);

				.avatar-face {
					.avatar-eyes {
						display: flex;
						gap: 16rpx;
						justify-content: center;

						.avatar-eye {
							width: 10rpx;
							height: 10rpx;
							background: #000;
							border-radius: 2rpx;
						}
					}

					.avatar-mouth {
						width: 24rpx;
						height: 10rpx;
						background: #000;
						border-radius: 0 0 12rpx 12rpx;
						margin: 6rpx auto 0;

						&.angry {
							border-radius: 12rpx 12rpx 0 0;
							height: 12rpx;
						}
					}
				}
			}
		}

		.content_box {
			margin: 10rpx 20rpx;
			color: #333;
			background-color: #ffffff;
			padding: 20rpx;
			border-radius: 16rpx;
			max-width: 480rpx;
			position: relative;
			box-shadow: 2rpx 2rpx 8rpx rgba(0, 0, 0, 0.08);

			.post {
				color: #333;
				line-height: 1.6;

				.tip {
					color: #ff6b9d;
					font-size: 24rpx;
					margin: 12rpx 0;
					padding: 8rpx 0;
					border-top: 1rpx dashed #eee;
				}
			}

			.content {
				text-align: justify;
				font-size: 30rpx;
				white-space: normal;
				word-wrap: break-word;
				line-height: 1.6;
				color: #333;

				.post_request {
					color: #ff6b9d;
					display: flex;
					flex-direction: column;
					margin-top: 16rpx;

					.active {
						padding: 14rpx 0;
						color: #ff6b9d;
						font-weight: 500;
						border-bottom: 1rpx dashed #ffe6ee;
					}

					.active:active {
						background-color: #fff5f8;
					}
				}
			}
		}
	}

	.right_box {
		flex-direction: row-reverse;

		.content_box {
			background-color: #ff6b9d;
			color: #ffffff;

			.content {
				color: #ffffff;
			}
		}

		.head_img {
			margin-left: 20rpx;
		}
	}

	.typing-indicator {
		display: flex;
		padding: 10rpx 0;

		.typing-dot {
			animation: typing 1.4s infinite;
			font-size: 36rpx;
			line-height: 1;
			margin: 0 4rpx;
			color: #999;

			&:nth-child(2) {
				animation-delay: 0.2s;
			}
			&:nth-child(3) {
				animation-delay: 0.4s;
			}
		}
	}

	@keyframes typing {
		0%, 60%, 100% {
			opacity: 0.3;
		}
		30% {
			opacity: 1;
		}
	}
}

.input_tab {
	background-color: #ffffff;
	width: 100%;
	position: fixed;
	bottom: 0;
	left: 0;
	display: flex;
	flex-direction: column;
	border-top: 2rpx solid #eee;
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);

	&.disabled {
		opacity: 0.7;
		pointer-events: none;
	}

	.input_com {
		display: flex;
		justify-content: space-between;
		padding: 20rpx;
		margin: 20rpx;
		background-color: #f8f8f8;
		border-radius: 40rpx;

		.left {
			flex: 1;
			display: flex;
			align-items: center;

			image {
				width: 44rpx;
				height: 44rpx;
				margin: 0 16rpx;
				flex-shrink: 0;
			}

			.msg-input {
				flex: 1;
				font-size: 30rpx;
				color: #333;
				background: transparent;
				padding: 10rpx 0;
			}

			.input-placeholder {
				color: #999;
			}
		}

		.send_btn {
			padding: 16rpx 32rpx;
			margin-left: 20rpx;
			color: #ffffff;
			border-radius: 32rpx;
			background-color: #ff6b9d;
			font-weight: 500;
			font-size: 28rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			flex-shrink: 0;

			&.disabled {
				background-color: #ccc;
			}

			.loading-text {
				animation: pulse 0.5s infinite alternate;
			}
		}
	}

	.processing-tip {
		text-align: center;
		padding-bottom: 16rpx;
		font-size: 24rpx;
		color: #ff6b9d;
	}
}

@keyframes pulse {
	from { opacity: 0.5; }
	to { opacity: 1; }
}
</style>
