<template>
	<q-container :cardMode="getCardMode()" class="back-container">
		<div class="back-container-body">
			<el-timeline>
				<el-timeline-item
						v-for="(item, index) in svn_logs"
						placement="top"
						:timestamp="item.Date"
						:size="index === 0 || index === svn_logs.length-1 ? 'large':'normal'"
						:type="index === 0 || index === svn_logs.length-1 ? 'primary':''"
						:color="item.Important ? 'red':''"
				>
					<el-card shadow="hover" :body-style="{ padding: '0!important' }">
						<div class="back-container-card">
							<div style="padding: 15px">
								<el-tag round type="danger" size="small" style="margin-right: 5px">{{ item.Revision }}</el-tag>
								<el-tag round type="info" size="small">{{ item.Author }}</el-tag>
								<h4>{{ item.Message }}</h4>
								<span class="color-text-gray">{{ item.Date }}</span>
							</div>
							<q-triangle v-if="item.Important" position="right" />
						</div>
					</el-card>
				</el-timeline-item>
			</el-timeline>

			<el-timeline style="margin-left: 25px">
				<el-timeline-item
						v-for="(item, index) in svn_logs"
						center
						:hollow="index !== 0"
						:key="index"
						:timestamp="item.Date"
						:size="index === 0 || index === svn_logs.length-1 ? 'large':'normal'"
						:type="index === 0 || index === svn_logs.length-1 ? 'primary':''"
				>
					{{ item.Message }}
				</el-timeline-item>
			</el-timeline>
		</div>
	</q-container>
</template>

<script setup lang="ts" name="timeLine">
	import { reactive, getCurrentInstance } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { svn_logs } from './mock';
</script>

<style scoped lang="scss">
	.back-container {
		&-body {
			padding: 15px 32px;
			display: flex;
			justify-content: space-between;
		}
		h4 {
			padding: 10px 0!important;
		}
		&-card {
			min-width: 500px;
			display: flex;
			justify-content: space-between;
		}
	}
</style>
