<!--
 * @Descripttion: 三角角标组件
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-09-05
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div ref="triangleRef" :style="position === 'left' ? styleLeft : styleRight">
        <span v-if="text !== ''" :style="styleText">{{ text }}</span>
    </div>
</template>

<script lang="ts">
	import { defineComponent, reactive, toRefs, watch, getCurrentInstance, onMounted } from 'vue';

	const props = {
		// 显示位置 left:左上角 right:右上角
        position: {
            type: String,
            default: () => "left",
        },
        // 角标大小 default,large
        size: {
            type: String,
            default: () => 'default',
        },
        // 角标背景颜色
        bgcolor: {
            type: String,
            default: () => 'var(--el-color-primary)',
        },
        // 角标上的文本
        text: {
        	type: String,
            default: ''
        },
        // 角标字体颜色
        color: {
            type: String,
            default: () => '#FFF',
        },
	};

	export default defineComponent({
		name: 'q-triangle',
		props: props,

		setup(props) {
			const { proxy } = <any>getCurrentInstance();
            const state = reactive({
                styleLeft : {
                    'width': '0',
                    'height': '0',
                    'border-top': (props.size === 'default' ? 32 : 48) + 'px solid ' + props.bgcolor,
					'border-right' : (props.size === 'default' ? 32 : 48) + 'px solid transparent',
                },
                styleRight : {
                    'width': '0',
                    'height': '0',
                    'border-top': (props.size === 'default' ? 32 : 48) + 'px solid ' + props.bgcolor,
                    'border-left' : (props.size === 'default' ? 32 : 48) + 'px solid transparent'
                },
                styleText : {
                    'display': 'inline-block',
                    'position': 'relative',
                    'top': (props.size === 'default' ? (props.position === 'left' ? -32:-32) : (props.position === 'left' ? -50:-36)) + 'px',
                    'left': (props.size === 'default' ? (props.position === 'left' ? 3:-16) : (props.position === 'left' ? 0:-36)) + 'px',
                    'width': (props.size === 'default' ? 16 : 48) + 'px',
                    'height': (props.size === 'default' ? 16 : 24) + 'px',
                    'color': props.color,
                    'font-size': (props.size === 'default' ? 10 : 14) + 'px',
					'font-weight': '500',
					'transform': props.size === 'default' ? 'rotate(0deg)' :  props.position === 'left' ? 'rotate(-45deg)':'rotate(45deg)',
                },
            });

            return {
                ...toRefs(state),
            }
        },
	});
</script>

<style lang="scss" scoped>
</style>
