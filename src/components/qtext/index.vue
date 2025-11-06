<!--
 * @Descripttion: 自定义标签框组件，支持高亮
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-09-08
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div ref="textRef">
        <span>{{ text }}</span>
    </div>
</template>

<script lang="ts">
	import { defineComponent, onMounted, ref, watch } from 'vue';

	const props = {
        text: {
        	type: String,
            default: '',
        },
        lighttext: {
        	type: String,
            default: '',
        },
        lightcolor: {
        	type: String,
            default: 'red',
        },
	};

	export default defineComponent({
		name: 'q-text',
		props: props,

		setup(props) {
            const textRef = ref<Element>()

            onMounted(() => {
                update();
            });

            const update = () => {
            	if(props.lighttext && props.lighttext !== ''){
            		// 参数 g:全局 i:不区分大小写
                    let replaceReg = new RegExp(props.lighttext, 'gi')
                    let replaceString = "<span style='color:" + props.lightcolor + ";background: none;'>" + props.lighttext + '</span>';
                    textRef.value!.innerHTML = props.text.replace(replaceReg, replaceString);
                }else{
                    textRef.value!.innerHTML = props.text;
                }
            };

            watch(
              () => props.lighttext,
              () => {
                    update();
              }
            );

            return {
                textRef,
            }
        },
	});
</script>

