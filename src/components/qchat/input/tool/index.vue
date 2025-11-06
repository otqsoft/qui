<template>
	<div class="toolbar">
		<ul>
			<el-popover
					trigger="click"
					placement="top-start"
					width="460"
			>
				<template #default>
					<EmoteList @selectEmote="selectEmote"></EmoteList>
				</template>
				<template #reference>
					<div>
						<el-tooltip effect="light" placement="bottom" content="插入表情">
							<li @click="toolbarBtnClick('emote')" >
								<component :is="Emote" style="font-size: 16px"/>
							</li>
						</el-tooltip>
					</div>
				</template>
			</el-popover>

			<div style="padding-top: 6px">
				<q-emoji @clickEmoji="selectEmote"></q-emoji>
			</div>

			<el-upload
				v-model:file-list="selectImageList"
				:limit="1"
				accept=".jpg, .jpeg, .png"
				:auto-upload="false"
				:show-file-list="false"
				:on-change="selectPictrue"
				style="height: 25px"
			>
				<el-tooltip effect="light" placement="bottom" content="发送图片">
					<li @click="toolbarBtnClick('image')" >
						<component :is="Picture" style="font-size: 16px"/>
					</li>
				</el-tooltip>
			</el-upload>

			<el-upload
					v-model:file-list="selectFileList"
					:limit="1"
					:auto-upload="false"
					:show-file-list="false"
					:on-change="selectFile"
					style="height: 25px"
			>
				<el-tooltip effect="light" placement="bottom" content="发送文件">
					<li @click="toolbarBtnClick('image')" >
						<component :is="FolderOpened" style="font-size: 16px"/>
					</li>
				</el-tooltip>
			</el-upload>

			<div v-for="item in toolList">
				<el-tooltip v-if="item.kind == 'button'" effect="light" placement="bottom" :content="item.tips">
					<li @click="toolbarBtnClick(item)" >
						<component :is="item.icon" style="font-size: 16px"/>
					</li>
				</el-tooltip>
				<el-divider v-else direction="vertical" style="margin-top: 10px"/>
			</div>
		</ul>
	</div>
</template>

<script setup lang="ts" name="chat-input-tool">
	import { ref } from 'vue';
	import { Plus, FolderOpened, Picture, VideoCamera, Microphone, ChatDotRound } from '@element-plus/icons-vue';
	import { Emote } from '/@/assets/icons';
	import EmoteList from './emo-list.vue';
	import emojis from '/@/components/qchat/input/emojis';
	import { UploadFiles, UploadFile } from 'element-plus';

	const props = defineProps({

	});
	const selectImageList = ref([]);
	const selectFileList = ref([]);
	const emit = defineEmits(['tool', 'image', 'file', 'emote']);
	const toolList = [
		// {kind: 'button', name: 'image',		tips: "发送图片", 	icon: Picture },
		// {kind: 'button', name: 'file',		tips: "发送文件", 	icon: FolderOpened },
		{kind: 'divider' },
		{kind: 'button', name: 'sound',		tips: "发送语音",	icon: Microphone },
		{kind: 'button', name: 'video',		tips: "发送视频",	icon: VideoCamera },
		{kind: 'divider' },
		{kind: 'button', name: 'records',	tips: "聊天记录", 	icon: ChatDotRound },
	]

	const selectEmote = (code: string) => {
		emit('emote', code);
	}

	const toolbarBtnClick = (item: any) => {
		emit('tool', item.name);
	};

	const selectPictrue = (uploadFile: UploadFile, uploadFiles: UploadFiles) => {
		emit('image', uploadFile)
		selectImageList.value = []
	};

	const selectFile = (uploadFile: UploadFile, uploadFiles: UploadFiles) => {
		emit('file', uploadFile)
		selectFileList.value = []
	};

</script>

<style scoped lang="scss">
	.toolbar{
		display: flex;
		justify-content: flex-start;
		align-items: center;
		width: 100%;
		height: 32px;
		ul {
			display: flex;
			list-style-type: none;
			justify-content: space-between;
		}
		li {
			background: none;
			padding: 6px!important;
			margin: 2px;
			cursor: pointer;
			border-radius: 4px;
			height: 30px;
			width: 30px;
		}
		li:hover{
			background-color: var(--el-color-primary-light-9);
			color: var(--el-text-color-primary);
		}
	}
</style>
