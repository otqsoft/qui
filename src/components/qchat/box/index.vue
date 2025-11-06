<!--
 * @Descripttion: 聊天消息框
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-11-22
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div :class="align == 'left' ? 'box-left':'box-right'">
        <el-image v-if="align == 'left'" class="message-head" :src="headUrl" :preview-src-list="[headUrl]" />
        <div class="message-context">
            <div v-if="status == '0'">
                <div >
                    <div v-if="align == 'left'" style="display: flex; justify-content: start; align-items: center">
                        <span class="message-context-title-left">{{ nickName }}</span>
                        <span class="message-context-time-left">{{ msgTime }}</span>
                    </div>
                    <div v-if="align == 'right'" style="display: flex; justify-content: end; align-items: center">
                        <span class="message-context-time-right">{{ msgTime }}</span>
                        <span class="message-context-title-right">{{ nickName }}</span>
                    </div>
                </div>
                <div v-if="msgKind == 1" :class="align == 'left' ? 'message-context-image-left':'message-context-image-right'">
                    <!-- 图片  -->
                    <el-image
                            :src="imageUrl"
                            :preview-src-list="[imageUrl]"
                            fit="cover"
                    />
                </div>
                <div v-else-if="msgKind == 2" class="message-context-sound">
                    <!-- 声音  -->
                </div>
                <div v-else-if="msgKind == 3" class="message-context-video">
                    <!-- 视频  -->
                </div>
                <div v-else-if="msgKind == 4" :class="align == 'left' ? 'message-context-text-left':'message-context-text-right'" >
                    <div class="message-context-file">
                        <div class="message-context-file-text">
                            <span>{{ fileName }}</span>
                            <el-icon class="message-context-file-icon" @click="onDownload"><ele-Download/></el-icon>
                        </div>

                        <span class="message-context-file-tips">点击按钮下载</span>
                    </div>
                </div>
                <div v-else :class="align == 'left' ? 'message-context-text-left':'message-context-text-right'" v-html="msg"></div>
            </div>
            <div v-else-if="status == '1'">
                <span class="message-context-sending">发送中</span>
            </div>
            <div v-else class="message-context-error">
                <span>{{ status }}</span>
                <el-icon class="message-context-error-icon"><ele-WarningFilled /></el-icon>
            </div>
        </div>
        <el-image v-if="align == 'right'" class="message-head" :src="headUrl" :preview-src-list="[headUrl]" />
    </div>
</template>

<script lang="ts">
	import { defineComponent } from 'vue';

	const props = {
		msgID: {
			// 消息ID
            type: String,
            default: '0',
        },
        msgKind: {
            // 消息类型 '0'文本消息 '1'图片  '2'声音 '3'视频 '4'file
            type: String,
            default: '0',
        },
        msgTime: {
            // 消息时间
            type: String,
            default: '',
        },
        msg: {
            // 消息内容
            type: String,
            default: '',
        },
		headSize: {
			// 头像大小
            type: Number,
            default: 50,
		},
        headUrl: {
            // 头像地址
            type: String,
            default: '',
        },
        nickName: {
            // 昵称
            type: String,
            default: '',
        },
        align: {
			// 对齐方式legt|right
            type: String,
            default: 'left',
        },
        imageUrl: {
            // 图片URL
            type: String,
            default: '',
        },
        soundUrl: {
            // 声音URL
            type: String,
            default: '',
        },
        videodUrl: {
            // 视频URL
            type: String,
            default: '',
        },
        fileUrl: {
            // 文件URL
            type: String,
            default: '',
        },
        fileName: {
            // 文件名称
            type: String,
            default: '',
        },
        status: {
            // 状态 0完成 1发送中 其它为失败信息
            type: String,
            default: '0',
        }
	};

	export default defineComponent({
		name: 'q-chat-box',
		props: props,
		setup(props, { emit }) {

			const onHeadClick = () => {
				emit('onHeadClick', props.headUrl)
            }

            const onDownload = () => {
                const aLink = document.createElement('a');
                aLink.setAttribute('href', props.fileUrl);
                aLink.setAttribute('download', props.fileName);
                aLink.click();
                aLink.remove();
            }

            return {
                onHeadClick,
                onDownload,
            }
		},
	});
</script>


<style scoped lang="scss">
    .box-left {
        display: flex;
        justify-content: flex-start;
        padding-bottom: 10px;
    }
    .box-right {
        display: flex;
        justify-content: flex-end;
        margin-right: 10px;
        padding-bottom: 10px;
    }

    .message {
        &-head {
            margin-top: 10px;
            cursor: pointer;
            min-width: 48px;
            min-height: 48px;
            max-width: 48px;
            max-height: 48px;
            border-radius: 50%;
        }
        &-context {
            padding: 0 !important;

            &-sending {
                position: relative;
                padding: 15px 5px;
                margin-right: 10px;
                float: right;
                color: var(--el-text-color-secondary);
            }

            &-error {
                position: relative;
                padding: 15px 5px;
                margin-right: 10px;
                float: right;
                color: var(--el-color-danger);
                &-icon {
                    font-size: 16px;
                    margin: 5px;
                }
            }

            &-title-left {
                color: var(--el-text-color-secondary);
                display: flex;
                justify-content: flex-start;
                padding-left: 10px;
                padding-bottom: 2px;
            }

            &-title-right {
                color: var(--el-text-color-secondary);
                display: flex;
                justify-content: flex-end;
                padding-right: 10px;
                padding-bottom: 2px;
            }

            &-time-left {
                color: var(--el-text-color-secondary);
                font-size: 9px;
                padding: 4px;
            }

            &-time-right {
                color: var(--el-text-color-secondary);
                font-size: 9px;
                padding: 4px;
            }

            &-text-left {
                position: relative;
                padding: 10px;
                margin-left: 10px;
                border-radius: 5px;
                background-color: var(--el-color-primary-light-9);
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                word-wrap: break-word;
                max-width: calc(100vw - 200px);
            }
            &-text-left::before {
                content: '';
                position: absolute;
                top: 20px;
                left: -10px;
                width: 0;
                height: 0;
                border-top: 10px solid transparent;
                border-right: 10px solid var(--el-color-primary-light-9);
                border-bottom: 10px solid transparent;
                transform: translateY(-50%);
            }

            &-text-right {
                position: relative;
                padding: 10px;
                margin-right: 10px;
                border-radius: 5px;
                background-color: var(--el-color-primary-light-9);
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                word-wrap: break-word;
                float: right;
                max-width: calc(100vw - 200px);
            }
            &-text-right::before {
                content: '';
                position: absolute;
                top: 20px;
                right: -10px;
                width: 0;
                height: 0;
                border-top: 10px solid transparent;
                border-left: 10px solid var(--el-color-primary-light-9);
                border-bottom: 10px solid transparent;
                transform: translateY(-50%);
            }

            &-image-left {
                width: 100px;
                height: auto;
                padding: 0 10px;
            }
            &-image-right {
                @extend .message-context-image-left;
                float: right;
            }
            &-sound {

            }
            &-video {

            }
            &-file {
                display: flex;
                flex-direction: column;
                &-text {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 5px;
                }
                &-icon {
                    width: 32px;
                    height: 32px;
                    margin-left: 15px;
                    color: var(--el-color-white);
                    font-size: 18px;
                    background: var(--el-color-primary-light-2);
                    border-radius: 50%;
                    float: right;
                    &:hover {
                        background: var(--el-color-primary);
                    }
                }
                &-tips {
                    padding-top: 2px;
                    padding-left: 5px;
                    font-size: 9px;
                    color: var(--el-text-color-secondary);
                    border-top: 1px dashed var(--el-color-primary-light-5);
                }
            }
        }
    }
</style>