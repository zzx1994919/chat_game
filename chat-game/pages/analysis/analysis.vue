<template>
	<div class="content">
		<h1 class="title">你的情绪报告(仅供参考)</h1>
		<div class="report-box">{{ reportContent }}</div>
	</div>
</template>

<script setup>
	import {
		ref
	} from 'vue';

	import {
		onLoad
	} from '@dcloudio/uni-app';

	let analysis_ai = [{
		role: "system",
		content: `你是一个心理学分析大师。
					现在你要根据的对话内容，分析'role'为'user'的用户的心理状况，并出具一份专业的心理报告。
					记住：1.报告内容不用太多，尽量简短一点。2.不要带有ai的味道。3.只生成报告，不要带其他内容。4.不要加具体的时间`
	}];

	const reportContent = ref('正在初始化中。。。。');


	onLoad(async (options) => {
		const encodedData = options.item; // 获取传递的参数
		let messages = {

			role: 'user',

			content: encodedData

		}
		analysis_ai.push(messages)
		await uni.request({

			url: "https://api.siliconflow.cn/v1/chat/completions", // DeepSeek API 地址

			method: "POST",

			header: {

				"Content-Type": "application/json",

				Authorization: "my_api", // 替换为你的 API Key

			},

			data: {

				model: "Pro/deepseek-ai/DeepSeek-V3.1", // 使用模型

				messages: analysis_ai,

				// stream: true // 启用流式输出

			},

			success: (res) => {
				console.log("分析报告为：" + res.data.choices[0].message.content)
				reportContent.value = res.data.choices[0].message.content;
			},

			fail: (err) => {

				console.error('请求失败:', err);


				that.showLoading = false

			}

		});
	});
</script>

<style>
	.content {
		display: flex;
		justify-content: flex-start;
		/* 居左对齐 */
		align-items: flex-start;
		height: 100vh;
		flex-direction: column;
		padding: 20px;
		background-color: #FFFFFF;
		/* 白色背景 */
	}

	.title {
		font-size: 24px;
		margin-bottom: 20px;
		color: #FFA500;
		/* 橙色字体 */
	}

	.report-box {
		width: 100%;
		min-height: 100px;
		/* 最小高度 */
		max-height: 400px;
		/* 最大高度 */
		border: 2px solid #FF8C00;
		/* 较深的橙色边框 */
		padding: 10px;
		box-sizing: border-box;
		margin-bottom: 20px;
		background-color: #FFFACD;
		/* 浅橙色背景 */
		white-space: pre-wrap;
		/* 保留空白符和换行符 */
		color: #333333;
		/* 深灰色字体 */
		border-radius: 8px;
		/* 圆角边框 */
		overflow-y: auto;
		/* 垂直滚动条 */
	}

	button {
		width: auto;
		/* 自动宽度 */
		padding: 10px 20px;
		background-color: #FF7F50;
		/* 深橙色按钮 */
		color: white;
		border: none;
		border-radius: 5px;
		font-size: 16px;
		cursor: pointer;
	}

	button:hover {
		background-color: #FF6347;
		/* 更深的橙色按钮悬停效果 */
	}
</style>