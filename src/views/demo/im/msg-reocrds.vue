<template>
	<q-dialog v-model="dialogVisible" draggable title="聊天记录" :show-fullscreen="true">
		<q-chat-box
				v-for="message in messageList"
				:nickName="message.nickName"
				:align="message.way == 'send' ? 'right':'left'"
				:msgKind="message.msgKind"
				:msgTime="message.time"
				:msg="message.text"
				:headUrl="message.headUrl"
				:imageUrl="message.imageUrl"
				:fileName="message.fileName"
				:fileUrl="message.fileUrl"
				:status="message.status"
		>
		</q-chat-box>
		<template #footer>
			<el-button @click="dialogVisible = false">关 闭</el-button>
		</template>
	</q-dialog>
</template>

<script setup lang="ts" name="chat-records">
	import { ref, onMounted } from 'vue';
	import { TestChatList } from './data';
	import { Local } from '/@/utils/storage';

	const dialogVisible = ref(false);
	const messageList = ref([] as any);

	const open = () => {
		messageList.value = Local.get('chat-his-list') || TestChatList
		dialogVisible.value = true;
	}

	onMounted(() => {
	})

	defineExpose({
		open,
	})
</script>

<style scoped lang="scss">
</style>
