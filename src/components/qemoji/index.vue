<!--
 * @Descripttion: 表情选择框
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-11-28
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <el-popover
            placement="top-start"
            :width="460"
            trigger="click"
    >
        <template #reference>
            <div class="emoji-button">🙂</div>
        </template>
        <div class="emoji">
            <div class="tab-name" v-if="activeTab === 'recent'">
                <p sytle="margin:0 5px;">最近使用</p>
                <a class="delete-recent" @click="deleteRecent">删除所有选项</a>
            </div>
            <p class="tab-title" v-else>{{ activeTab }}</p>
            <div class="emoji-container">
                <template v-if="activeTab === 'recent'">
                    <div
                            class="emoji-container-item"
                            v-for="(emoji, index) in recentData['recent']"
                            :key="index"
                            @click="clickEmoji(emoji)"
                            :title="emoji.name"
                            v-html="emoji.emoji"
                    ></div>
                </template>

                <template v-else>
                    <div
                            class="emoji-container-item"
                            v-for="(emoji, index) in renderData[activeTab]"
                            :key="index"
                            @click="clickEmoji(emoji)"
                            :title="emoji.name"
                            v-html="emoji.emoji"
                    ></div>
                </template>
            </div>
            <div class="tab-container">
                <!-- 最近使用过的的选项 -->
                <div class="tab-item" v-if="needLocal" @click="changeTab('recent')" :class="{ active: activeTab === 'recent' }">💗</div>
                <div class="tab-item" v-for="tab in groupName" :title="tab" :key="tab" @click="changeTab(tab)" :class="{ active: tab === activeTab }">
                    {{ customIcon && customIcon[tab] ? customIcon[tab] : renderData[tab][0].emoji }}
                </div>
            </div>
        </div>
    </el-popover>
</template>

<script lang="ts">
	import { defineComponent, onMounted, ref } from 'vue';
	import EmojiData, { optionsName } from './emoji-data';
	import { filterData, getItem, setItem, removeItem, saveToLocal } from './emojiFilter';

	const props = {
        optionsName: {
        	type: Object,
            default: () => optionsName,
        },
        unicodeVersion: {
            type: Number,
            default: 13,
        },
        disableGroup: {
            type: Object,
            default: () => [],
        },
        customTab: {
            type: Object,
            default: () => {},
        },
        customIcon: {
            type: Object,
            default: () => [],
        },
        needLocal: {
        	type: Boolean,
            default: true,
        },
        defaultSelect: {
            type: String,
            default: '',
        }
    }
	export default defineComponent({
        name: 'q-emoji',
        props: props,
        setup(props, { emit }) {

            const renderData = filterData(EmojiData, props.optionsName, props.unicodeVersion, props.disableGroup, props.customTab)
            const recentData = ref<any>(getItem('emoji-recent') || null)
            const groupName = ref<any>([]);
            const activeTab = ref('Smileys & Emotion')

            const clickEmoji = (emoji: any) => {
                // 增加一个最近使用的选项 来自本地存储
                if (props.needLocal && activeTab.value !== 'recent') {
                    saveToLocal(recentData, emoji)
                }
                emit('clickEmoji', emoji.emoji)
            }

            const deleteRecent = () => {
                recentData.value['recent'] = []
                removeItem('emoji-recent')
            }

            const changeTab = (tab: string) => {
                activeTab.value = tab
            }

        	onMounted(() => {
                for (let key in renderData) {
                    groupName.value.push(key)
                }
                // 初始化最近使用的数据
                if (recentData.value === null && props.needLocal) {
                    recentData.value = {
                        recent: []
                    }
                    setItem('emoji-recent', recentData.value)
                }
                if (props.defaultSelect && (groupName.value.includes(props.defaultSelect) || (props.defaultSelect === 'recent' && props.needLocal))) {
                    activeTab.value = props.defaultSelect
                } else {
                    activeTab.value = groupName.value[0]
                }
            })

        	return {
                groupName,
                activeTab,
                recentData,
                renderData,
                clickEmoji,
                deleteRecent,
                changeTab,
            }
        }
    })
</script>

<style scoped lang="scss">
    .emoji-button {
        cursor: pointer;
        width: 24px;
        height: 24px;
    }
    .emoji {
        width: 100%;
        height: 100%;
        transition: all ease 0.3s;
        color: var(--el-text-color-primary);
        background-color: var(--el-bg-color);
        overflow: hidden;
        .tab-title {
            font-size: 14px;
            height: 25px;
            margin: 5px 10px;
            color: var(--el-color-primary);
        }
        .tab-name {
            font-size: 14px;
            height: 25px;
            margin: 5px 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            .delete-recent {
                color: var(--el-color-primary);
                cursor: pointer;
            }
        }
        .emoji-container {
            display: grid;
            grid-template-columns: repeat(auto-fill, 42px);
            justify-content: space-between;
            align-items: center;
            max-height: 250px;
            overflow-y: auto;
            &-item {
                padding: 6px;
                font-size: 18px;
                line-height: 18px;
                text-align: center;
                cursor: pointer;
                border: none;
                &:hover {
                    background-color: var(--el-color-primary-light-8);
                    border-radius: 4px;
                }
            }
        }
        .tab-container {
            width: 100%;
            height: 32px;
            margin-top: 10px;
            overflow: auto;
            display: flex;
            background-color: var(--next-bg-main-color);
            .tab-item {
                padding: 10px;
                font-size: 16px;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                &.active {
                    background-color: var(--el-color-primary-light-8);
                    border-bottom: 2px solid var(--el-color-primary);
                }
            }
        }
    }
</style>
