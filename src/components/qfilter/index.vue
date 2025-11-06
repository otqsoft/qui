<!--
 * @Descripttion: 自定义过滤器
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-07-13
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div
            class="filtering-list"
            v-loading="loading"
            element-loading-text="加载中..."
            element-loading-background="rgba(255, 255, 255, 0.1)"
    >
        <div
                v-for="(val, key) in filtering"
                :key="key"
                :ref="
						(el) => {
							if (el) dlRefs[key] = el;
						}
					"
                class="filtering-list-flex"
        >
            <div class="filtering-list-title" :style="{width: titleWidth+'px'}">{{ val.title }}</div>
            <div class="filtering-list-item" :style="{ height: val.isMore ? 'auto' : '36px', 'margin-left':titleWidth+'px'  }">
                    <span class="span" :class="v.active ? 'dd-active' : ''" v-for="(v, k) in val.children" :key="k" @click="onSelItem(val, v)">{{
                        v.label
                    }}</span>
                <div class="dd-more" v-if="val.isShowMore" @click="val.isMore = !val.isMore">
                    <span>{{ val.isMore ? '收起' : '展开' }}</span>
                    <el-icon v-show="val.isMore"><ele-ArrowUp /></el-icon>
                    <el-icon v-show="!val.isMore"><ele-ArrowDown /></el-icon>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
	import { toRefs, defineComponent, reactive, onMounted, nextTick, ref } from 'vue';

    // 定义父组件传过来的值
    const props = {
    	// 过滤条件
        filters: { type: Array, default: () => [] },
        // 标题宽度
        titleWidth: { type: Number, default: 90},
    };

	export default defineComponent({
		name: 'q-filter',
        props: props,
		setup(props, { emit }) {

            const state = reactive({
                loading: false,
                dlRefs: [] as any,
                filtering: [] as any,
            });

            // 过滤当前选中的数据
            const onSelItem = (val: any, v: any) => {
                val.children.map((v: any) => (v.active = false));
                v.active = true;
                var result = {} as any;
                state.filtering.map((item: any) => {
                    item.children.map((chil: any) => {
                        if (chil.active) {
                        	if(chil.value || chil.value === ''){
                                result[item.prop] = chil.value;
                            }else{
                                result[item.prop] = chil.label;
                            }
                        }
                    });
                });

                emit('filter', result);
            };

            // 页面加载时
            onMounted(() => {
            	state.filtering = props.filters;
                initBtnToggle();
                window.onresize = () => {
                    initBtnToggle();
                };
            });

            // 初始化 `收起、展开` 按钮
            const initBtnToggle = () => {
                nextTick(() => {
                    const els = state.dlRefs;
                    els.map((v: any, k: number) => {
                    	v.lastChild.scrollHeight > 60 ? (state.filtering[k].isShowMore = true) : (state.filtering[k].isShowMore = false);
                    });
                });
            };

			return {
                onSelItem,
				...toRefs(state),
			};
		},
	});
</script>

<style scoped lang="scss">
    .filtering-list {
        overflow: hidden;
        border-bottom: none !important;
        padding: 0 15px 15px 15px;
        .filtering-list-flex {
            &:last-of-type {
                .filtering-list-item {
                    border-bottom: none !important;
                }
            }
            .filtering-list-title {
                float: left;
                font-weight: 700;
                position: relative;
                color: #909399;
                padding-right: 25px;
                padding-top: 12px;
                text-align: right;
                &:after {
                    content: '';
                    position: absolute;
                    border: 1px solid var(--el-border-color);
                    border-width: 0 1px 1px 0;
                    width: 4px;
                    height: 4px;
                    transform: rotate(-45deg) translateY(-50%);
                    right: 10px;
                    top: 70%;
                }
            }
            .filtering-list-item {
                border-bottom: 1px dotted var(--el-border-color);
                padding-bottom: 2px;
                margin-left: 90px;
                overflow: hidden;
                position: relative;
                .span {
                    color: var(--el-text-color);
                    font-size: 14px;
                    float: left;
                    padding: 3px 15px;
                    margin: 8px 0;
                    &:hover {
                        color: var(--el-color-primary);
                        cursor: pointer;
                    }
                }
                .dd-active {
                    background: var(--el-color-primary-light-3);
                    border-radius: 20px;
                    color: var(--el-color-white);
                    height: 75%;
                    &:hover {
                        color: var(--el-color-white);
                        cursor: pointer;
                    }
                }
                .dd-more {
                    font-size: 12px;
                    position: absolute;
                    right: 0;
                    top: 13px;
                    text-align: right;
                    color: var(--el-color-primary-light-4);
                    &:hover {
                        cursor: pointer;
                        color: var(--el-color-primary);
                    }
                }
            }
        }
    }
</style>