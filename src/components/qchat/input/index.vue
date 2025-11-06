<template>
    <div class="msg">
        <Tool @tool="toolbarBtnClick" @emote="sendEmote" @image="sendImage" @file="sendFile" />
        <div>
            <el-input
                    id="input"
                    class="msg-input"
                    v-model="message"
                    maxlength="255"
                    type="textarea"
                    rows="5"
                    @keydown.enter.native="inputKeydown($event)"
                    @input="inputChange"
            >
            </el-input>
            <el-button class="msg-send" type="primary" :disabled="buttonDiasbled" @click="onSendMessage">发送(Ctrl + Enter)</el-button>
            <slot name="footer"></slot>
        </div>
    </div>
</template>

<script lang="ts">
	import { defineComponent, ref } from 'vue';
    import Tool from './tool/index.vue';

	export default defineComponent({
		name: 'q-chat-input',
        components: {Tool},
		setup(props, { emit }) {
			const message = ref('');
			const buttonDiasbled = ref(true);

            const inputKeydown = (e: any) => {
                if (e.ctrlKey && e.keyCode == 13) {
                    onSendMessage()
                }else{
                    const { selectionStart, selectionEnd } = e.target;
                    const chars = message.value.split("");
                    chars.splice(selectionStart, selectionEnd - selectionStart, "");
                    message.value = chars.join("");
                }
            }

            const inputChange = () => {
                buttonDiasbled.value = message.value.trim() == ''
            }

            const onSendMessage = () => {
            	emit('sendmsg', message.value)
                message.value = ''
                const dom : any = document.querySelector('#input')
                dom?.focus()
            }

            const toolbarBtnClick = (name: string) => {
                emit('command', name)
            };

            const sendEmote = (code: string) => {
                const dom : any = document.querySelector('#input')
                // input 第0个字符到选中的字符
                var startPos = dom.selectionStart
                // 选中的字符到最后的字符
                var endPos = dom.selectionEnd
                if (startPos === undefined || endPos === undefined) return
                var txt = dom.value;
                // 将表情添加到选中的光标位置
                var result = txt.substring(0, startPos) + code + txt.substring(endPos)
				dom.value = result;

                // 重新定义光标位置
                dom.focus();
                dom.selectionStart = startPos + code.length;
                dom.selectionEnd = startPos + code.length;
                message.value = result
                inputChange()
            }

            const sendImage = (file: any) => {
            	emit('sendImage', file)
            }

            const sendFile = (file: any) => {
            	emit('sendFile', file)
            }

            return {
            	message,
                buttonDiasbled,
                onSendMessage,
                toolbarBtnClick,
                inputKeydown,
                inputChange,
                sendEmote,
                sendImage,
                sendFile,
            }
		}
	})
</script>

<style scoped lang="scss">
    .msg {
        height: 100%;
    }
    .msg-input {
        font-size: 16px;
        :deep(.el-input__wrapper) {
            border: none;
            box-shadow: none;
        }
    }
    .msg-send {
        position: relative;
        float: right;
        bottom: 40px;
        right: 10px;
        z-index: 1;
    }
</style>
