<template>
	<q-container :cardMode="getCardMode()" class="chat">
		<q-chat-room ref="roomRef" class="chat-message" :loading="loading" :loadingUrl="getLoadingUrl()">
		</q-chat-room>
		<q-chat-input class="chat-input"
					  @command="commandHandled"
					  @sendmsg="sendMessage"
					  @sendImage="sendImage"
					  @sendFile="sendFile"
		>
			<template #footer>
				<el-checkbox v-model="checkWX" label="发送到文心一言" style="padding-left: 5px"/>
			</template>
		</q-chat-input>
		<ChatRecords ref="recordsRef"/>
	</q-container>
</template>

<script setup lang="ts" name="chat-test">
	import { inject, reactive, onMounted, ref } from 'vue';
	import { getCardMode, getCurrentDatetime } from '/@/utils/common';
	import { STATE_OPEN, STATE_CLOSING, STATE_CLOSED } from 'vue3-websocket';
	import { ElMessage } from 'element-plus';
	import { uplaodFile } from '/@/api/ai';
	import ChatRecords from './msg-reocrds.vue';
	import { makeText } from '/@/components/qchat/input/emojis';
	import { sendMsg } from '/@/api/ai/wx';
	import { Local } from '/@/utils/storage';
	import sysConfig from '/@/config';

	const socket : any = inject('socket');

	const roomRef = ref();
	const recordsRef = ref();
	const checkWX = ref(false);
	const loading = ref(false);
	const records = ref([] as any);

	const sendMessage = (val: any) => {
		let msg = {
			id: new Date().getTime(),
			state: 'true',
			way: 'send',
			kind: '0',
			time: getCurrentDatetime(),
			text: makeText(formatMsg(val)),
			nickName: '乐乐',
			headUrl: sysConfig.API_URL + 'images/user.jpg',
		}
		roomRef.value?.addMsg(msg)
		saveRecord(msg)

		// 发送给文心一言
		if(checkWX.value){
			// sendWX(val)

			if(socket.value.readyState == STATE_OPEN){
				msg.kind = 'wx'
				socket.value.send(JSON.stringify(msg))
				loading.value = true

				setTimeout(() => {
					loading.value = false
				}, 5000)
			}else{
				ElMessage.error('WebSocket 未连接')
			}
		}else{
			if(socket.value.readyState == STATE_OPEN){
				socket.value.send(JSON.stringify(msg))
				loading.value = true

				setTimeout(() => {
					loading.value = false
				}, 5000)
			}else{
				ElMessage.error('WebSocket 未连接')
			}
		}
	}

	// 发送到文心一言
	const sendWX = (val: any) => {
		loading.value = true
		sendMsg(val).then(resp => {
			let msg = {
				id: new Date().getTime(),
				state: 'true',
				way: 'recv',
				kind: '0',
				time: getCurrentDatetime(),
				text: formatMsg(resp.data?.result),
				nickName: '小宝',
				headUrl: sysConfig.API_URL + 'images/head.jpg',
			}
			roomRef.value?.addMsg(msg)
			saveRecord(msg)
			loading.value = false
		})

		setTimeout(() => {
			loading.value = false
			ElMessage.error('数据接收超时')
		}, 10000)
	}

	const sendImage = (file: any) => {
		// 上传文件
		uplaodFile(file['raw'], 'images/chat/', file['name']).then((res) => {
			if(res.state === '0'){
				let msg = {
					id: new Date().getTime(),
					state: 'true',
					way: 'send',
					time: getCurrentDatetime(),
					kind: '1',
					nickName: '乐乐',
					headUrl: sysConfig.API_URL + 'images/user.jpg',
					imageUrl: res.url
				}
				socket.value.send(JSON.stringify(msg))
				roomRef.value?.addMsg(msg)
				saveRecord(msg)
				loading.value = true
			}else{
				ElMessage.error(res.msg);
				return;
			}
		})
	}

	const sendFile = (file: any) => {
		// 上传文件
		uplaodFile(file['raw'], 'images/chat/', file['name']).then((res) => {
			if(res.state === '0'){
				let msg = {
					id: new Date().getTime(),
					state: 'true',
					way: 'send',
					time: getCurrentDatetime(),
					kind: '4',
					nickName: '乐乐',
					headUrl: sysConfig.API_URL + 'images/user.jpg',
					fileName: file['name'],
					fileUrl: res.url
				}
				socket.value.send(JSON.stringify(msg))
				roomRef.value?.addMsg(msg)
				saveRecord(msg)
				loading.value = true
			}else{
				ElMessage.error(res.msg);
				return;
			}
		})
	}

	const formatMsg = (msg: string) => {
		return msg.replaceAll('\n', '<br/>');
	}

	socket.value.onmessage = (event: MessageEvent) => {
		let msg = JSON.parse(event.data) || {}

		msg.nickName = '小宝'
		msg.headUrl = sysConfig.API_URL + 'images/head.jpg'
		if(msg.text) msg.text = '[自动回复]：<br/> ' + formatMsg(msg.text)
		roomRef.value?.addMsg(msg)
		saveRecord(msg)
		loading.value = false
	}

	socket.value.onclose = (event: MessageEvent) => {
		ElMessage.error('WebSocket 关闭')
	}

	socket.value.onerror = (event: MessageEvent) => {
		console.log('WebSocket 错误', event)
		loading.value = false
	}

	const commandHandled = (name: string) => {
		switch (name) {
			case 'records':
				recordsRef.value?.open()
				break;
			case 'sound':
			case 'video':
				ElMessage.warning('暂未处理')
				break;
		}
	}

	const getLoadingUrl = () => {
		return sysConfig.API_URL + 'images/loading.gif'
	}

	const saveRecord = (msg: any) => {
		records.value.push(msg)
		Local.set('chat-his-list', records.value)
	}

	onMounted(() => {
		records.value = Local.get('chat-his-list') || []

		setTimeout(() => {
			let list = records.value.slice(-5)
			list.forEach((msg:any) => roomRef.value?.addMsg(msg))
		}, 500)
	})

</script>

<style scoped lang="scss">
	.chat {
		height: calc(100vh - 100px);
		&-message {
			height: calc(100vh - 200px);
			display: flex;
			flex-direction: column;
		}

		&-input {
			border-top: 1px solid var(--el-border-color-light);
			height: 180px;
		}
	}
</style>
