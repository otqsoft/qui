<template>
	<q-container class="iconfont-container" :customHeader="true" :cardMode="getCardMode()">
		<template #header>
			<div class="card-header">
				<span>自定义字体图标：{{state.sheetsIconList.length}}个</span>
				<el-input v-model="state.filterStr" placeholder="请输入过滤条件" clearable style="width:260px" @change="doFilter" @clear="doFilter"></el-input>
			</div>
		</template>

		<el-row class="iconfont-row">
			<el-col :xs="12" :sm="8" :md="6" :lg="3" :xl="2" v-for="(v, k) in state.sheetsIconList" :key="k">
				<div class="iconfont-warp">
					<div class="flex-margin" @click="copyIconName(v)">
						<div class="iconfont-warp-value">
							<el-icon style="font-size: 24px">
								<component  :is="v"/>
							</el-icon>
						</div>
						<div class="iconfont-warp-label mt10">{{ v }}</div>
					</div>
					<div class="iconfont-warp-hint" @click="copyIconName(v)">点击复制</div>
				</div>
			</el-col>
		</el-row>
	</q-container>
</template>

<script setup lang="ts" name="pagesIocnfont">
	import { reactive, onMounted } from 'vue';
	import * as customIcons from '/@/assets/icons';
	import { getCardMode } from '/@/utils/common';
	import commonFunction from '/@/utils/commonFunction';

	const { copyText } = commonFunction();
	const state = reactive({
		sheetsIconList: [],
	});

	const copyIconName = (v: string) => {
		copyText(v).then(() => {})
	};

	const initIocnData = () => {
		state.sheetsIconList = [];
		for(let icon in customIcons){
			// 遇到A-Z，转小写并增加-
			var iconName = icon.replace(/[A-Z]/g, (match)=>'-'+match.toLowerCase());
			// var iconName = icon.toLowerCase();
			state.sheetsIconList.push(`q-icon${iconName}`);
		}
	};

	const doFilter = (value: string) => {
		if(value === '' || value === undefined){
			initIocnData();
			return;
		}

		state.sheetsIconList = state.sheetsIconList.filter((item: any) => {
			if(value){
				console.log("yyy", value);
				return item.toLowerCase().indexOf(value.toLowerCase()) >= 0;
			}
		});
	};

	// 页面加载时
	onMounted(() => {
		initIocnData();
	});
</script>

<style scoped lang="scss">
.iconfont-container {
	:deep(.el-card__body) {
		padding: 2px !important;
	}
	.iconfont-row {
		border-top: 1px solid var(--next-border-color-light);
		border-left: 1px solid var(--next-border-color-light);
		.iconfont-warp {
			text-align: center;
			border-right: 1px solid var(--next-border-color-light);
			border-bottom: 1px solid var(--next-border-color-light);
			height: 120px;
			overflow: hidden;
			display: flex;
			flex-direction: column;
			transition: all 0.3s ease;
			&:hover {
				box-shadow: 0 2px 12px var(--next-color-dark-hover);
				cursor: pointer;
				transition: all 0.3s ease;
				.iconfont-warp-value {
					i {
						color: var(--el-color-primary);
						transition: all 0.3s ease;
					}
				}
				.iconfont-warp-label {
					color: var(--el-color-primary);
					transition: all 0.3s ease;
				}
				.iconfont-warp-hint {
					display: block;
					animation-name: moveOut;
					animation-direction: reverse;
				}
			}
			.iconfont-warp-value {
				i {
					color: #606266;
					font-size: 32px;
					transition: all 0.3s ease;
				}
			}
			.iconfont-warp-label {
				color: #99a9bf;
				transition: all 0.3s ease;
			}
//			.iconfont-warp-hint {
//				display: block;
//				animation-name: moveIn;
//				animation-direction: reverse;
//			}
		}
		.iconfont-warp-hint {
			display: none;
			color: #fff;
			height: 24px;
			padding-top: 2px;
			background-color: var(--el-color-primary-light-3);
			animation-duration: 0.3s;
			animation-fill-mode: both;
		}
	}
	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
}
</style>
