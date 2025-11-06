<!--
 * @Descripttion: 聊天室
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-11-22
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div>
        <span class="msg-title">{{ title }}</span>
        <el-scrollbar ref="barRef">
            <div ref="innerRef" class="msg-room">
                <q-chat-box
                        v-for="message in msgList"
                        :align="message.way == 'send' ? 'right':'left'"
                        :msg="message.text"
                        :msgKind="message.kind"
                        :msgTime="message.time"
                        :headUrl="message.headUrl"
                        :nickName="message.nickName"
                        :imageUrl="message.imageUrl"
                        :soundUrl="message.soundUrl"
                        :videoUrl="message.videoUrl"
                        :fileName="message.fileName"
                        :fileUrl="message.fileUrl"
                >
                </q-chat-box>
            </div>
        </el-scrollbar>
        <img v-if="loading && loadingUrl != ''" class="loading" :src="loadingUrl"/>
        <slot name="footer"></slot>
    </div>
</template>

<script lang="ts">
	import { defineComponent, getCurrentInstance, nextTick, ref } from 'vue';

    interface MessageInfo {
        id: string | number;    // 消息id
        kind: string | number;  // 消息类型 '0'文本消息 '1'图片  '2'声音 '3'视频 '4'file
        time: string,           // 时间
        way: string;            // 发送和接收标志 send|recv
        text: string;           // 消息内容
        account: string,        // 账号
        nickName: string,       // 昵称
        fileName: string,       // 文件名称
        fileUrl: string,        // 文件URL地址
        headUrl: string,        // 头像URL地址
        imageUrl: string,       // 图片URL地址
        soundUrl: string,       // 声音文件URL地址
        videoUrl: string,       // 视频文件URL地址
    }

	const props = {
		title: {
            type: String,
            default: '消息',
		},
        loading: {
			type: Boolean,
            default: false,
        },
        loadingUrl: {
            type: String,
            default: '',
        }
	};

	export default defineComponent({
		name: 'q-chat-room',
		props: props,

		setup(props, { emit }) {

            const { proxy } = <any>getCurrentInstance();
            const msgList = ref<Array<MessageInfo>>([]);

            const loadMsg = (msgs: MessageInfo[]) => {
            	clear()
                msgList.value?.push(...msgs)
            }

            const clear = () => {
                msgList.value = []
            }

            const addMsg = (msg: MessageInfo) => {
            	let flag = findMsg(msg.id)
                if(!flag) msgList.value?.push(msg)
                setScrollToBottom()
            }

            const delMsg = (id: string|number) => {
                msgList.value = msgList.value?.filter(item => item.id != id)
                setScrollToBottom()
            }

            const findMsg = (id: string|number) => {
                let list : any = msgList.value?.filter(item => item.id == id)
                return list?.length > 0
            }

            const setScrollToBottom = async() => {
                await nextTick(() => {
                    let max = proxy.$refs.innerRef.scrollHeight
                    proxy.$refs.barRef.setScrollTop(max)
                });
            };

            return {
                msgList,
				addMsg,
                delMsg,
                loadMsg,
                clear,
            }
		},
	});
</script>


<style scoped lang="scss">
    .msg-title {
        height: 32px;
        font-size: 16px;
        font-weight: bold;
        padding-left: 10px;
        align-items: center;
        border-bottom: 1px solid var(--el-border-color-light);
    }
    .msg-room {
        padding: 10px;
        min-height: 200px;
    }

    .loading {
        position: relative;
        float: bottom;
        height: 16px;
        width: 80px;
        left: 5px;
        bottom: 5px;
    }
</style>