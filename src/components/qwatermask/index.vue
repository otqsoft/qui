<!--
 * @Descripttion: 水印组件
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-09-05
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div class="water-mark" ref="waterRef">
        <slot></slot>
    </div>
</template>

<script lang="ts">
	import { defineComponent, watch, getCurrentInstance, onMounted } from 'vue';

	const props = {
        text: {
        	type: String,
            default: 'OTQ SOFTWARE'
        },
        subtext: {
        	type: String,
            default: '',
        },
        color: {
            type: String,
            default: () => 'rgba(128,128,128,0.2)',
        },
	};

	export default defineComponent({
		name: 'q-water-mask',
		props: props,

		setup(props) {
			const { proxy } = <any>getCurrentInstance();

            const syncFun = {
                // 创建DOM
                async init() {
                    var dom = proxy.$refs.waterRef.querySelector('.waterCanvas');
                    dom && dom.remove();
                },

                // 绘制文本
                async drawText() {
                    await this.init();
                    //创建画板
                    var canvas = document.createElement('canvas');
                    canvas.width = 150;
                    canvas.height = 150;
                    canvas.style.display = 'none';
                    //绘制文字
                    var text : any = canvas.getContext('2d');
                    text.rotate(-45 * Math.PI / 180);
                    text.translate(-75, 25);
                    text.fillStyle = props.color;
                    text.font = "bold 20px SimHei";
                    text.textAlign = "center";
                    text.fillText(props.text, canvas.width / 2, canvas.height / 2);
                    text.font = "14px Microsoft YaHei";
                    text.fillText(props.subtext, canvas.width / 2, canvas.height / 2 + 20);
                    //创建水印容器
                    var mask = document.createElement('div');
                    mask.setAttribute('class', 'waterCanvas');
                    const styleStr = `
                        position:absolute;
                        top:0;
                        left:0;
                        right:0;
                        bottom:0;
                        z-index:99;
                        pointer-events:none;
                        background-repeat:repeat;
                        background-image:url('${canvas.toDataURL("image/png")}');
                    `
                    mask.setAttribute('style', styleStr);
                    proxy.$refs.waterRef.appendChild(mask);
                },
            };

            onMounted(() => {
                syncFun.drawText();
            });

            watch(
                () => props.text,
                () => {
                    syncFun.drawText();
                }
            );

            return {
            }
        },
	});
</script>
