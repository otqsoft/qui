<template>
	<div class="emote-warp-row">
		<el-scrollbar>
			<el-row v-if="emojis.length > 0">
				<el-col :span="2" v-for="(v, k) in emojis" :key="k">
					<div class="emote-warp-item" @click="onSelectEmote(v.code)">
						<el-tooltip effect="dark" placement="top" :auto-close=500 :content="v.title">
							<img :src="'/images/emoji/'+v.file" :data="v.code">
						</el-tooltip>
					</div>
				</el-col>
			</el-row>
			<el-empty :image-size="100" v-if="emojis.length <= 0" :description="empty"></el-empty>
		</el-scrollbar>
	</div>
</template>

<script setup lang="ts" name="chat-input-emo-list">
	import emojis from '/@/components/qchat/input/emojis';

	const emit = defineEmits(['selectEmote']);

	const onSelectEmote = (code: string) => {
		emit('selectEmote', code)
	}

</script>

<style scoped lang="scss">
	.emote-warp-row {
		height: 290px;
		overflow: hidden;
		padding: 0!important;
		.el-scrollbar__bar.is-horizontal {
			display: none;
		}
		.emote-warp-item {
			display: flex;
			justify-content: center;
			align-items: center;
			border: 1px solid var(--el-border-color);
			border-radius: 0!important;
			margin-bottom: 0!important;
			height: 36px;
			i {
				font-size: 20px;
				color: var(--el-text-color-regular);
			}
			&:hover {
				cursor: pointer;
				background-color: var(--el-color-primary-light-6);
				border: 1px solid var(--el-color-primary-light-5);
				i {
					color: var(--el-color-primary);
				}
			}
		}
	}
</style>
