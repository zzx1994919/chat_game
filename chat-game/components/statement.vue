<template>
	<u-modal :show="show" :title="title" :content="content" :showCancelButton="true" @confirm="confirm" @cancel="cancel"
		@close="close"></u-modal>
</template>

<script>
	export default {
		name: "statement",
		data() {
			return {
				show: false,
				title: "提示",
				
				content: `本游戏规则如下：
				         提供一个男朋友做错了狡辩的理由，然后开始游戏
				         每次根据用户的回复，生成男友的回复，回复的内容包括心情和数值。
				         初始生气值为 20，每次交互会增加或者减少生气值，直到生气值达到 100，游戏通关，生气值为 0 则游戏失败。
						 `,
			};
		},
		methods: {
			open(position = 'center') {
				this.show = true;
			},
			confirm() {
				this.show = false;
			},
			cancel() {
				this.show = false;
			},
			close() {
				this.show = false;
			}
		}
	};
</script>

<style scoped>
	/* 可以根据需要添加自定义样式 */
</style>