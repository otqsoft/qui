<template>
	<div class="workflow-design" >
		<div id="work-flow" class="box-scale" :style="{transform: `scale(${zoom})`}" >
			<node-wrap v-if="nodeConfig" v-model="nodeConfig"></node-wrap>
			<div class="end-node">
				<div class="end-node-circle"></div>
				<div class="end-node-text">流程结束</div>
			</div>
		</div>
		<use-select v-if="selectVisible" ref="useselect" :GroupAPI="GroupAPI" :UserAPI="UserAPI" :RoleAPI="RoleAPI" @closed="selectVisible=false"></use-select>
	</div>
</template>

<script>
	import nodeWrap from './nodeWrap.vue'
	import useSelect from './select.vue'
	import html2canvas from 'html2canvas'
	import { useRouter } from 'vue-router'
	import domtoimage from 'dom-to-image'

	export default {
		name: 'q-work-flow',
		components: {
			nodeWrap,
			useSelect
		},
		props: {
			modelValue: { type: Object, default: () => {} },
			// 获取组织接口
			GroupAPI : { type: Function, default: null },
			// 获取用户接口
			UserAPI : { type: Function, default: null },
			// 获取角色接口
			RoleAPI : { type: Function, default: null },
		},
		provide(){
			return {
				select: this.selectHandle
			}
		},
		data() {
			return {
				nodeConfig: this.modelValue,
				selectVisible: false,
				zoom: 1,
				router: null
			}
		},
		watch:{
			modelValue(val){
				this.nodeConfig = val
			},
			nodeConfig(val){
				this.$emit("update:modelValue", val)
			}
		},
		mounted() {
			this.router = useRouter();
		},
		methods: {
			selectHandle(type, data){
				this.selectVisible = true
				this.$nextTick(() => {
					this.$refs.useselect.open(type, data)
				})
			},
			scale(flag) {
				switch (flag) {
					case 0:
						// 缩小
						if(this.zoom > 0.5) this.zoom -= 0.2
						break;
					case 1:
						// 放大
						if(this.zoom < 2.8) this.zoom += 0.2
						break;
					default:
						// 还原
						this.zoom = 1
						break;
				}
			},
			savePicture_ex(filename){
				const dom = document.querySelector("#work-flow");
				const options = {
					logging: false,
					allowTaint: false,
					taintTest: true,
					useCORS: true,
					async: false,
					dpi: 300,
					scale: window.devicePixelRatio < 3 ? window.devicePixelRatio : 2,
					x: 0,
					y: 0,
					scrollX: 0,
					scrollY: 0,
					width: dom.offsetWidth,
					height: dom.offsetHeight,
					backgroundColor: '#fff',
				}
				// div 元素转换为 canvas
				html2canvas(dom, options).then(canvas => {
					setTimeout(() => {
						const blob = canvas.toDataURL("image/png");
						// 创建一个新的 a 标签，设置 href 属性为 canvas.toDataURL，设置 download 属性为下载文件的名称
						let a = document.createElement("a");
						a.href = blob;
						a.download = filename + ".png";
						// 将 a 添加至文档中并模拟点击
						document.body.appendChild(a);
						a.click();
						// 清除 a 标签
						document.body.removeChild(a);
					}, 200)
				})
			},
			savePicture(filename){
				const dom = document.querySelector("#work-flow");
				const options = {
					cacheBust: true,
					style: {
						margin: 0,
						background: '#fff',
					}
				}
				domtoimage.toPng(dom, options)
				.then(function(dataUrl) {
					// 创建一个新的 a 标签，设置 href 属性为 canvas.toDataURL，设置 download 属性为下载文件的名称
					let a = document.createElement("a");
					a.href = dataUrl;
					a.download = filename + ".png";
					// 将 a 添加至文档中并模拟点击
					document.body.appendChild(a);
					a.click();
					// 清除 a 标签
					document.body.removeChild(a);
				})
				.catch(function(error) {
					console.log("图片生成失败", error)
				})
			}
		}
	}
</script>

<style lang="scss">
	.workflow-design {
		width: 100%;
	}
	.workflow-design .box-scale {
		display: inline-block;
		position: relative;
		width: 100%;
		padding: 54.5px 0;
		align-items: flex-start;
		justify-content: center;
		flex-wrap: wrap;
		min-width: min-content;
	}

	.workflow-design {
		.node-wrap {
			display: inline-flex;
			width: 100%;
			flex-flow: column wrap;
			justify-content: flex-start;
			align-items: center;
			padding: 0 50px;
			position: relative;
			z-index: 1;
		}
		.node-wrap-box {
			display: inline-flex;
			flex-direction: column;
			position: relative;
			width: 220px;
			min-height: 72px;
			flex-shrink: 0;
			background: var(--el-color-primary-light-9);
			border-radius: 4px;
			cursor: pointer;
			box-shadow: 0 2px 5px 0 rgba(0,0,0,.1);
		}
		.node-wrap-box::before {
			content: "";
			position: absolute;
			top: -12px;
			left: 50%;
			transform: translateX(-50%);
			width: 0;
			border-style: solid;
			border-width: 8px 6px 4px;
			border-color: var(--el-border-color) transparent transparent;
			background: var(--el-bg-color);
		}
		.node-wrap-box.start-node:before { content: none }
		.node-wrap-box .title {
			height:24px;
			line-height: 24px;
			color: #FFF;
			padding-left: 16px;
			padding-right: 30px;
			border-radius: 4px 4px 0 0;
			position: relative;
			display: flex;
			align-items: center;
		}
		.node-wrap-box .title .icon { margin-right: 5px; }
		.node-wrap-box .title .close {
			font-size: 15px;
			position: absolute;
			top:50%;
			transform: translateY(-50%);
			right:10px;
			display: none;
		}
		.node-wrap-box .content { position: relative;padding: 15px; }
		.node-wrap-box:hover .close { display: block; }
		.add-node-btn-box { width: 240px; display: inline-flex; flex-shrink: 0; position: relative; z-index: 1; }
		.add-node-btn-box:before {
			content: "";
			position: absolute;
			top: 0;
			left: 50%;
			right: 50%;
			bottom: 0;
			z-index: -1;
			margin: auto;
			width: 1px;
			height: 100%;
			background-color: var(--el-border-color);
		}
		.add-node-btn {
			user-select: none;
			width: 240px;
			padding: 20px 0 32px;
			display: flex;
			justify-content: center;
			flex-shrink: 0;flex-grow: 1;
		}
		.add-node-btn span {}
		.add-branch {
			justify-content: center;
			padding: 0 10px;
			position: absolute;
			top: -16px;
			left: 50%;
			transform: translateX(-50%);
			transform-origin: center center;
			z-index: 1;
			display: inline-flex;
			align-items: center;
			color: #FFF;
		}
		.branch-wrap {display: inline-flex;width: 100%;}
		.branch-box-wrap {display: flex;flex-flow: column wrap;align-items: center;min-height: 270px;width: 100%;flex-shrink: 0;}
		.col-box {display: inline-flex;flex-direction: column;align-items: center;position: relative;background: var(--el-bg-color);}
		.branch-box {
			display: flex;
			overflow-y: visible !important;
			min-height: 180px;
			height: auto;
			border-bottom: 1px solid var(--el-border-color);
			border-top: 1px solid var(--el-border-color);
			position: relative;
			margin-top: 15px;
		}
		.branch-box .col-box::before {
			content: "";
			position: absolute;
			top: 0;
			left: 50%;
			right: 50%;
			bottom: 0;
			z-index: 0;
			margin: auto;
			width: 1px;
			height: 100%;
			background-color: var(--el-border-color);
		}
		.condition-node {display: inline-flex;flex-direction: column;min-height: 220px;}
		.condition-node-box {
			padding-top: 30px;
			padding-right: 50px;
			padding-left: 50px;
			justify-content: center;
			align-items: center;
			flex-grow: 1;
			position: relative;
			display: inline-flex;
			flex-direction: column;
		}
		.condition-node-box::before {
			content: "";
			position: absolute;
			top: 0;
			left: 50%;
			right: 50%;
			bottom: 0;
			margin: auto;
			width: 1px;
			height: 100%;
			background-color: var(--el-border-color);
		}
		.auto-judge {
			position: relative;
			width: 220px;
			min-height: 72px;
			background: var(--el-color-primary-light-9);
			border-radius: 4px;
			padding: 15px 15px;
			cursor: pointer;
			border-color: var(--el-border-color);
			box-shadow: 0 2px 5px 0 rgba(0,0,0,.1);
		}
		.auto-judge::before {
			content: "";
			position: absolute;
			top: -12px;
			left: 50%;
			transform: translateX(-50%);
			width: 0;
			border-style: solid;
			border-width: 8px 6px 4px;
			border-color: var(--el-border-color) transparent transparent;
			background: var(--el-bg-color);
		}
		.auto-judge .title {line-height: 16px;}
		.auto-judge .title .node-title {color: #15BC83;}
		.auto-judge .title .close {font-size: 15px;position: absolute;top:15px;right:15px;color: var(--el-text-color-primary);display: none;}
		.auto-judge .title .priority-title {position: absolute;top:15px;right:15px;color: var(--el-text-color-primary);}
		.auto-judge .content {position: relative;padding-top: 15px;}
		.auto-judge .content .placeholder {color: var(--el-text-color-primary);}
		.auto-judge:hover {
			.close {display: block;}
			.priority-title {display: none;}
		}
		.top-left-cover-line, .top-right-cover-line {position: absolute;height: 3px;width: 50%;background-color: var(--el-bg-color);top: -2px;}
		.bottom-left-cover-line, .bottom-right-cover-line {position: absolute;height: 3px;width: 50%;background-color: var(--el-bg-color);bottom: -2px;}
		.top-left-cover-line {left: -1px;}
		.top-right-cover-line {right: -1px;}
		.bottom-left-cover-line {left: -1px;}
		.bottom-right-cover-line {right: -1px;}
		.end-node {border-radius: 50%;font-size: 14px;color: rgba(25,31,37,.4);text-align: left;}
		.end-node-circle {width: 10px;height: 10px;margin: auto;border-radius: 50%;background: var(--el-border-color);}
		.end-node-text {margin-top: 5px;text-align: center; color: var(--el-text-color-disabled)}
		.auto-judge:hover {
			.sort-left {display: flex;}
			.sort-right {display: flex;}
		}
		.auto-judge .sort-left {position: absolute;top: 0;bottom: 0;z-index: 1;left: 0;display: none;justify-content: center;align-items: center;flex-direction: column;}
		.auto-judge .sort-right {position: absolute;top: 0;bottom: 0;z-index: 1;right: 0;display: none;justify-content: center;align-items: center;flex-direction: column;}
		.auto-judge .sort-left:hover, .auto-judge .sort-right:hover {background: var(--el-border-color-light);}
		.auto-judge:after {pointer-events: none;content: "";position: absolute;top:0;bottom:0;left:0;right:0;z-index: 2;border-radius: 4px;transition: all .1s;}
		.auto-judge:hover:after {box-shadow: 0 0 6px 0 rgba(50,150,250,.3);}
		.node-wrap-box:after {pointer-events: none;content: "";position: absolute;top:0;bottom:0;left:0;right:0;z-index: 2;border-radius: 4px;transition: all .1s;}
		.node-wrap-box:hover:after {box-shadow: 0 0 6px 0 rgba(50,150,250,.3);}
	}

	.tags-list {
		margin-top: 15px;width: 100%;
	}
	.add-node-popover-body {}
	.add-node-popover-body li {display: inline-block;width: 80px;text-align: center;padding:10px 0;}
	.add-node-popover-body li i {
		border: 1px solid var(--el-border-color-light);
		width:40px;
		height:40px;
		border-radius: 50%;
		text-align: center;
		line-height: 38px;
		font-size: 18px;
		cursor: pointer;
	}
	.add-node-popover-body li i:hover {border: 1px solid var(--el-border-color);background: var(--el-color-primary-light-8);}
	.add-node-popover-body li p {font-size: 12px;margin-top: 10px;}
	.node-wrap-drawer__title {padding-right:40px;}
	.node-wrap-drawer__title label {cursor: pointer; font-size: 16px;}
	.node-wrap-drawer__title label:hover {border-bottom: 1px dashed var(--el-color-primary);}
	.node-wrap-drawer__title .node-wrap-drawer__title-edit {color: var(--el-color-primary);margin-left: 10px;vertical-align: middle;}
</style>
