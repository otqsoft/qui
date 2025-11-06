<template>
    <el-container class="back">
        <el-main class="back-message">
            <el-scrollbar class="back-message-item" ref="barRef">
                <div ref="innerRef">
                    <q-chat-box
                            v-for="message in state.messages"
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
                </div>
            </el-scrollbar>
        </el-main>
        <el-footer height="120px">
            <q-emoji @clickEmoji="clickEmoji"></q-emoji>

            <el-form class="back-option" ref="formRef" :inline="true" :model="state.params" :rules="state.rules">
                <el-form-item label="消息" prop="message">
                    <el-input v-model="state.params.message" clearable
                              placeholder="输入消息内容"
                              type="textarea"
                              :rows="2"
                              style="width: 400px"
                              @keydown.enter.native.prevent="inputKeydown($event)"
                    >
                    </el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="sendMessage">
                        <el-icon><ele-Check/></el-icon>
                        发送
                    </el-button>
                </el-form-item>
            </el-form>
        </el-footer>

    </el-container>
</template>

<script setup lang="ts" name="websocket-test">
	import { ref, onMounted, reactive, inject, nextTick } from 'vue';
	import { STATE_OPEN, STATE_CLOSING, STATE_CLOSED } from 'vue3-websocket';
    import { ElMessage } from 'element-plus';
    import { getCurrentDatetime } from '/@/utils/common';
    import { TestChatList } from '/@/views/demo/chat/data';
    import sysConfig from '/@/config';

    const socket : any = inject('socket');

    const barRef = ref();
    const formRef = ref();
    const innerRef = ref();
    interface MessageInfo {
        id: string | number;
        time: string,
        way: string;
        text: string;
        imageUrl: any,
    }
    interface MessageState {
    	messages: MessageInfo[],
        params: any,
        rules: any,
    }
    const state = reactive<MessageState>({
        messages: [],
        params: {
            message: '',
        },
        rules: {
            message: [
            {
                required: true,
                message: '消息内容不能为空',
                trigger: 'blur'
            }
           ],
        }
    });

    const sendMessage = () => {
    	formRef.value.validate((valid: boolean) => {
            if(valid){
                if(socket.value.readyState == STATE_OPEN){
                    let msg = {
                    	id: new Date().getTime(),
                        state: 'true',
                        way: 'send',
                        time: getCurrentDatetime(),
                        text: state.params.message + '<emo>',
                        nickName: '乐乐',
                        headUrl: sysConfig.API_URL + 'images/user.jpg'
                    }
                    socket.value.send(JSON.stringify(msg))
                    state.messages.push(JSON.parse(JSON.stringify(msg)))
                    setScrollToBottom()
                    state.params.message = ''
                }else{
                    ElMessage.error('WebSocket 未连接')
                }
            }
        })
    }

    const inputKeydown = (e: any) => {
        if (e.ctrlKey) {
            const { selectionStart, selectionEnd } = e.target;
            const chars = state.params.message.split("");
            chars.splice(selectionStart, selectionEnd - selectionStart, "\n");
            state.params.message = chars.join("");
        } else {
            sendMessage()
        }
    }

    const clickEmoji = (emoji: any) => {
        state.params.message += emoji
    }

    socket.value.onmessage = (event: MessageEvent) => {
        let msg = JSON.parse(event.data) || {}
        msg.nickName = '小宝'
        msg.headUrl = sysConfig.API_URL + 'images/head.jpg'
        msg.text = '[自动回复]： ' + msg.text
        state.messages.push(msg)
        setScrollToBottom()
    }

    socket.value.onclose = (event: MessageEvent) => {
        ElMessage.error('WebSocket 关闭')
    }

    socket.value.onerror = (event: MessageEvent) => {
        console.error('WebSocket 错误', event)
    }

	const setScrollToBottom = async() => {
        await nextTick(() => {
            let max = innerRef.value!.scrollHeight
            barRef.value!.setScrollTop(max)
        });
    };

    onMounted(() => {
        state.messages.push(...TestChatList)
        setScrollToBottom()
    })

</script>

<style lang="scss" scoped>
    .back {
        height: calc(100vh - 160px);
        &-message {
            padding: 15px;
            height: calc(100% - 80px);
            display: flex;
            flex-direction: column;

            &-tool {
                height: 32px;
                padding-top: 5px;
                border-top: 1px solid var(--el-border-color);
            }
        }

        &-option {
            height: 80px;
        }
    }
</style>