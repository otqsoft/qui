<!--
 * @Descripttion: 封装二维码
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-07-02
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <img ref="img"/>
</template>

<script lang="ts">
	import { defineComponent, computed, watch, onMounted, reactive, toRefs, getCurrentInstance } from 'vue';
	import QRcode from "qrcodejs2-fixes";

	const props = {
		// 内容
		text: { type: String, required: true, default: "" },
        // 大小
		size: { type: Number, default: 100 },
        // logo 大小 logo边距
        logo: { type: String, default: "" },
		logoSize: { type: Number, default: 30 },
		logoPadding: { type: Number, default: 5 },
        // 前景色
		colorDark: { type: String, default: "#000000" },
        // 背景色
		colorLight: { type: String, default: "#ffffff" },
        // 容错级别 可设置为：QRCode.CorrectLevel.L、QRCode.CorrectLevel.M、QRCode.CorrectLevel.Q、QRCode.CorrectLevel.H
		correctLevel: { type: Number, default: 2 },
	};

	export default defineComponent({
		name: 'q-qrcode',
		props: props,

		setup(props) {

			const { proxy } = <any>getCurrentInstance();
			const state = reactive({
				qrcode: null,
			});

			const syncFun = {
				// 创建原始二维码DOM
				async init() {
					return new Promise((resolve) => {
						var element : any = document.createElement("div");
						new QRcode(element, {
							text: props.text,
							width: props.size,
							height: props.size,
							colorDark: props.colorDark,
							colorLight: props.colorLight,
							correctLevel: props.correctLevel
						});
						if (element.getElementsByTagName("canvas")[0]) {
							state.qrcode = element;
							resolve(state.qrcode);
						}
					});
				},

				// 绘制LOGO
				async drawLogo() {
					return new Promise((resolve) => {
						var logo = new Image();
						logo.src = props.logo;
						const logoPos = (props.size - props.logoSize) / 2;
						const rectSize = props.logoSize + props.logoPadding;
						const rectPos = (props.size - rectSize) / 2;
						var ctx : any = state.qrcode?.getElementsByTagName("canvas")[0].getContext("2d");
						logo.onload = ()=>{
							// 填充颜色
                            ctx.fillStyle = props.colorLight;
							ctx.fillRect(rectPos, rectPos, rectSize, rectSize);
							ctx.drawImage(logo, logoPos, logoPos, props.logoSize, props.logoSize);
							resolve(state.qrcode);
						}
					})
				},

				// 绘制二维码
				async drawCode() {
					await this.init();
					if(props.logo){
						await this.drawLogo();
					}
					proxy.$refs.img.src = state.qrcode?.getElementsByTagName("canvas")[0].toDataURL("image/png");
				},
			};

			const updateCode = () => {
                syncFun.drawCode();
            };

            // 页面加载时
            onMounted(() => {
                syncFun.drawCode();
            });

			watch(
				() => props.text,
				() => {
                    syncFun.drawCode();
				}
			);

			return {
				...toRefs(state),
			}
		},
	});
</script>
