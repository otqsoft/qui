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
            <el-form class="back-option" ref="formRef" :inline="true" :model="state.params" :rules="state.rules">
                <el-form-item label="消息" prop="message">
                    <el-input v-model="state.params.message" clearable
                              placeholder="输入消息内容"
                              type="textarea"
                              :rows="2"
                              style="width: 400px"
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

<script setup lang="ts" name="wx-test">
	import { ref, onMounted, reactive, inject, nextTick } from 'vue';
    import { ElMessage } from 'element-plus';
    import { getCurrentDatetime } from '/@/utils/common';
    import { getAccessToken, sendMsg } from '/@/api/ai/wx';
		import sysConfig from '/@/config';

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

    const _token = ref();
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
        })
    }

	const setScrollToBottom = async() => {
        await nextTick(() => {
            let max = innerRef.value!.scrollHeight
            barRef.value!.setScrollTop(max)
        });
    };

    onMounted(async() => {
        _token.value = await getAccessToken();
        console.log("wx", _token.value);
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