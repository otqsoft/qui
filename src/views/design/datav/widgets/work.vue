<template>
	<div class="work-container">
		<el-container>
			<el-aside class="work-left" :class="{'open': isLeftOpen}" v-if="compVisible">
				<div class="aside-toggle-bar" @click="isLeftOpen = !isLeftOpen">
					<el-icon><component :is="isLeftOpen ? ArrowLeft:ArrowRight" /></el-icon>
				</div>

				<el-collapse v-model="activePage">
					<el-collapse-item title="组件" name="widgets">
						<div v-for="(item,key) in allComps" :key="item.title" class="widgets-list-item">
							<div class="item-logo"><el-icon><component :is="item.icon" /></el-icon></div>
							<div class="item-info">
								<h2>{{ item.title }}</h2>
								<p>{{ item.description }}</p>
							</div>
							<div class="item-actions">
								<el-button type="primary" plain circle icon="el-icon-plus" size="small" @click="onAdd(key)"></el-button>
							</div>
						</div>
					</el-collapse-item>
					<el-collapse-item title="背景图片" name="back">
						<div class="work-left-back-item" v-for="item in BackImageList" @click="onSelectBackImage(item.path)">
							<img :src="item.path"/>
							<span>{{ item.name }}</span>
						</div>
					</el-collapse-item>
				</el-collapse>
			</el-aside>
			<el-main class="work" style="padding: 0!important;" :style="{background: params.backColor}">
				<div class="work-back" :style="{'background-image': params.backImage, width: params.backWidth+'px', height: params.backHeight+'px'}">
					<grid-layout
								 v-model:layout="params.layouts"
								 :col-num="24"
								 :row-height="10"
								 :is-draggable="true"
								 :is-resizable="true"
								 :is-mirrored="false"
								 :vertical-compact="true"
								 :margin="[5, 5]"
								 :use-css-transforms="true"
					>
						<grid-item v-for="item in params.layouts"
								   :x="item.x"
								   :y="item.y"
								   :w="item.w"
								   :h="item.h"
								   :i="item.i"
								   :key="item.i"
								   :static="item.static"
								   @resized="onGridItemResized(allComps[item.component])"
						>
							<div class="work-grid">
								<el-popconfirm width="auto" title="确认要删除吗？" @confirm="onDelete(item.i)">
									<template #reference>
										<el-button type="primary" plain circle icon="el-icon-delete" size="small" class="work-grid-close"></el-button>
									</template>
								</el-popconfirm>
								<el-button type="primary" plain circle :icon="item.static ? 'el-icon-lock' : 'el-icon-unlock'" size="small" class="work-grid-lock" @click="onGridItemLock(item)"></el-button>

								<component :is="allComps[item.component]"></component>
							</div>
						</grid-item>
					</grid-layout>
				</div>
			</el-main>

			<div class="work-right" v-if="attrVisible">
				<Attrib ref="attrRef" @backChange="onBackChange"></Attrib>
			</div>
		</el-container>
	</div>
</template>

<script setup lang="ts" name="datav-design-work">
	import { onMounted, ref, watch } from 'vue';
	import { BackImageList } from './resource';
	import allComps from './components/index';
	import Attrib from './attribs.vue';
	import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue';

	const isLeftOpen = ref(true);
	const activePage = ref('widgets');
	const changeed = ref(false);
	const attrRef = ref();

	const props = defineProps({
		modelValue: { type: Object, default: () => {} },
		compVisible: { type: Boolean, default: true },
		attrVisible: { type: Boolean, default: true },
	})

	const emit = defineEmits(['update:modelValue']);

	const params = ref({
		backWidth: 1920,
		backHeight: 1080,
		backImage: '',
		backColor: '#fff',
		layouts : []
	})

	const onBackChange = (val: any) => {
		if(val){
			params.value.backWidth = val.backWidth
			params.value.backHeight = val.backHeight
			params.value.backColor = val.backColor
			params.value.backImage = `url(${val.backImage})`
		}
	}

	const onGridItemResized = (component: any) => {
		if(component.methods && component.methods.resize){
			component.methods?.resize()
		}
	}

	const onGridItemLock = (item: any) => {
		if(item.static){
			item.static = false
		}else{
			item.static = true
		}
	}

	const onAdd = (key: string) => {
		let item : any = {
			x: 0,
			y: 0,
			w: 4,
			h: 10,
			i: Date.now(),
			static: false,
			component: key
		}

		params.value.layouts.push(item)
	}

	const onSelectBackImage = (path: string) => {
		params.value.backImage = 'url(' + path + ')'
	}

	const onDelete = (key: string) => {
		let layouts = params.value.layouts.filter((item:any) => item.i !== key)
		params.value.layouts = layouts
	}

	watch(
			params,
			(val) => {
				changeed.value = true
				emit("update:modelValue", val)
				attrRef.value?.setBackParams(val)
			},
			{
				deep: true,
			}
	);

	watch(
			() => props.modelValue,
			(val: any) => {
				params.value = val
			}
	);

	onMounted(() => {
	})

	defineExpose({
	})
</script>

<style scoped lang="scss">
	.work-container {
		width: 100%;
		height: 100%;

		:deep(.vue-resizable-handle){
			background: url(/@/assets/images/resize-right.png) no-repeat 100% 100%;
			padding: 0 2px 2px 0;
			background-origin: content-box;
			-webkit-box-sizing: border-box;
			position: absolute;
			width: 24px;
			height: 24px;
			bottom: 0;
			right: 0;
			color: #ff1b00 !important;
		}

		.work-left {
			width: 0;
			position: relative;
			overflow-x: visible;
			transition: width 0.2s ease-in-out;

			&-back-item {
				margin: 5px;
				width: calc(100% - 10px);
				height: 45px;
				position: relative;
				cursor: pointer;
				img {
					width: 100%;
					height: 100%;
					border: 1px solid var(--el-border-color-lighter);
					border-radius: 5px;
					opacity: 0.8;
					&:hover {
						border: 1px solid var(--el-color-primary);
						opacity: 1;
					}
				}
				span {
					position: absolute;
					top: 12px;
					left: 15px;
					color: #f0ecfc;
				}
			}
			:deep(.el-collapse-item__wrap) {
				padding: 2px;
				min-height: 300px;
				border: none;
			}
			:deep(.el-collapse-item__header) {
				padding-left: 5px;
				&:hover {
					color: var(--el-color-primary);
				}
			}

			.aside-toggle-bar {
				border-radius: 0 8px 8px 0;
				border: 1px solid var(--el-border-color);
				border-left: none;
				margin-left: 0;
				z-index: 8;
				position: fixed;
				top: calc(50% + 25px);
				transform: translateY(-50%);
				padding: 18px 0;
				cursor: pointer;
				background-color: var(--el-bg-color);
				width: 12px;
				height: 50px;
				text-align: center;
				word-break: break-all;
				font-size: 14px;
				&:hover {
					background-color: var(--el-color-primary-light-8);
					color: var(--el-color-primary);
				}
			}
			&.open {
				width: 260px;
				.aside-toggle-bar {
					margin-left: 260px;
				}
			}
		}

		.work-right {
			min-width: 240px;
			border-left: 1px solid var(--el-border-color);
		}

		.widgets-list-item {display: flex;flex-direction: row;padding:5px;align-items: center;}
		.widgets-list-item .item-logo {
			width: 32px;
			height: 32px;
			border-radius: 50%;
			background: rgba(180,180,180,0.1);
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 18px;
			margin-right: 15px;
			color: var(--el-color-primary);
		}
		.widgets-list-item .item-info {flex: 1;}
		.widgets-list-item .item-info h2 {font-size: 16px;font-weight: normal;cursor: default;color: var(--el-text-color-primary)}
		.widgets-list-item .item-info p {font-size: 12px;color: #999;cursor: default;}
		.widgets-list-item:hover {background: rgba(180,180,180,0.1);}

		.work {
			&-back {
				background-repeat: no-repeat;
				background-size: cover;
				background-position: center;
				overflow: hidden;
			}
			&-grid {
				background: none;
				overflow: hidden;
				width: 100%;
				height: 100%;
				&-close {
					margin: 5px;
					position: absolute;
					z-index: 1;
				}
				&-lock {
					@extend .work-grid-close;
					left: 25px;
				}
			}
		}

		:deep(.el-button i.el-icon,.el-button i.iconfont,.el-button i.fa,.el-button--default i.iconfont,.el-button--default i.fa){
			font-size: 14px !important;
			margin-right: 0!important;
		}
	}
</style>
