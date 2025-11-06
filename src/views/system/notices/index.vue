<template>
	<q-container :cardMode="getCardMode()" class="back-container">
		<el-container>
			<el-tabs v-model="activePage" tab-position="left" class="back-container-tabs" @tab-change="doQuery">
				<el-tab-pane name="broadcast">
					<template #label>
						<el-badge :value="state.badge.broadcast">
							<span>系统广播</span>
						</el-badge>
					</template>
				</el-tab-pane>
				<el-tab-pane name="mail">
					<template #label>
						<el-badge :value="state.badge.mail">
							<span>站内信</span>
						</el-badge>
					</template>
				</el-tab-pane>
			</el-tabs>
			<el-container>
				<el-header>
					<el-radio-group v-model="state.msgState" size="small" @change="doQuery">
						<el-radio-button label="">全部</el-radio-button>
						<el-radio-button label="Y" >未读</el-radio-button>
						<el-radio-button label="N" >已读</el-radio-button>
					</el-radio-group>

					<div>
						<el-input size="small" v-model="state.filterMsg" placeholder="请输入过滤条件" clearable style="width:250px">
							<template #prepend>
								<el-icon>
									<ele-Search />
								</el-icon>
							</template>
						</el-input>
						<el-dropdown style="padding-left: 5px" @command="doCommand">
							<el-button size="small" type="primary">
								更多
								<el-icon class="el-icon--right">
									<ele-ArrowDown />
								</el-icon>
							</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item command="readall">标记全部已读</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</div>
				</el-header>
				<el-main style="padding: 0!important;">
					<q-table
							ref="tableRef"
							class="table-box"
							row-key="id"
							:recordCount="state.total"
							:data="state.tableData"
							:isSerialNo="false"
							:isSelection="false"
							:showHeader="false"
							:footerButton="false"
							:footerVisible="false"
					>
						<el-table-column label="消息" >
							<template #default="scope">
								<div class="table-box-item">
									<el-icon :size="48" class="table-box-item-icon">
										<ele-Message />
									</el-icon>
									<div class="table-box-item-content">
										<el-row type="flex" class="table-box-item-content-title">
											<el-space wrap>
												<span>{{ scope.row.title }}</span>
												<el-tag size="small" v-if="scope.row.tag1 !== undefined">{{ scope.row.tag1 }}</el-tag>
												<el-tag size="small" type="info" v-if="scope.row.tag2 !== undefined" >{{ scope.row.tag2 }}</el-tag>
												<el-tag size="small" type="danger" v-if="scope.row.state === 'Y'" >未读</el-tag>
											</el-space>
										</el-row>
										<el-row class="table-box-item-content-text">
											<span>{{ scope.row.id }}&nbsp;&nbsp;</span>
											<span>{{ scope.row.content }}</span>
										</el-row>
										<el-row class="table-box-item-content-desc">
											<span>{{ scope.row.time }}</span>
										</el-row>
									</div>
								</div>
							</template>
						</el-table-column>
						<el-table-column label="操作" align="center" width="100px" fixed="right">
							<template #default="scope">
								<el-button size="small" type="primary" text @click="handleView(scope.row)">详情</el-button>
							</template>
						</el-table-column>
					</q-table>
				</el-main>
			</el-container>
		</el-container>

		<q-dialog v-model="state.dialog.moreVisible" draggable :title="state.dialog.msgTitle" :show-fullscreen="false" :show-close="false">
			{{ state.dialog.msg }}
			<template #footer>
				<el-button @click="state.dialog.moreVisible = false">关 闭</el-button>
			</template>
		</q-dialog>
	</q-container>
</template>

<script setup lang="ts" name="notices">
	import { reactive, ref, onMounted, watch, computed } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { DemoNoticeList } from './mock';
	import { msgInfo } from '/@/stores/msg';

	const activePage  = ref('broadcast');
	const msgStores = msgInfo();
	const state = reactive({
		loading: false,
		tableData: DemoNoticeList,
		filterMsg: '',
		msgState: '',
		badge: {
			broadcast: '',
			mail: '',
		},
		dialog :{
			moreVisible: false,
			msgTitle: '',
			msg: '',
		}
	});

	const getNoReadNumber = (name : string) => {
		var num = DemoNoticeList.filter(item => item.kind === name && item.state === 'Y').length;
		return num > 0 ? num : '';
	};

	const doQuery = () => {
		state.tableData = DemoNoticeList.filter((item:any) => {
			let flag = false;
			if(state.msgState === ''){
				flag = item.kind === activePage.value;
			}else if(state.msgState === 'N'){
				flag = item.kind === activePage.value && item.state !== 'Y';
			}else{
				flag = item.kind === activePage.value && item.state === state.msgState;
			};

			if(state.filterMsg !== ''){
				let fields = ["id", "title", "content"];
				flag = flag && fields.some((key) => {
					return String(item[key]).toLowerCase().indexOf(state.filterMsg) > -1;
				});
			}

			state.badge.broadcast = <string>getNoReadNumber('broadcast');
			state.badge.mail = <string>getNoReadNumber('mail');
			return flag;
		});
	};

	const handleView = (row: any) => {
		state.dialog.msgTitle = row.title;
		state.dialog.msg = row.content;
		state.dialog.moreVisible = true;
		// 标记已读
		msgStores.setMsgReadStatus(row.id);
		DemoNoticeList.filter(item => {
			if(item.id === row.id){
				item.state = 'N';
				doQuery();
			}
		});
	};

	const doCommand = (cmd: string) => {
		if(cmd === 'readall'){
			msgStores.clearMsg();
			DemoNoticeList.filter(item => item.state = 'N');
			doQuery();
		}
	};

	const doFilter = (val: string) => {
		doQuery();
	};

	watch(
			()=>state.filterMsg,
			(val)=>{
				doFilter(val);
			}
	);

	onMounted(() => {
		doQuery();
	});
</script>

<style lang="scss" scoped>
	.back-container {
		:deep(.el-card__body) {
			padding: 0 !important;
		}
		&-tabs {
			:deep(.el-tabs__header) {
				margin-right: 2px;
			}
			:deep(.el-tabs__item) {
				min-width: 120px;
				padding-right: 35px;
				padding-top: 15px;
			}
		}
	}
	.table-box {
		height: 100%;

		&-item {
			display: flex;
			height: 65px;
			&-icon {
				width: 80px;
				height: 100%;
				color: var(--el-color-primary-light-5);
			}
			&-content {
				padding-left: 5px;
				&-title {
					color: var(--el-text-color);
					font-weight: bold;
				}
				&-text {
					color: var(--el-text-color);
				}
				&-desc {
					color: var(--el-text-color-secondary);
				}
			}
		}
	}
</style>