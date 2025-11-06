<template>
	<div class="big-data-up">
		<div class="up-left">
			<SvgIcon name="ele-Timer" class="mr5" />
			<span>{{ time.txt }}</span>
		</div>
		<div class="up-center">
			<span>{{ title }}</span>
		</div>
		<div class="up-right">
<!--				<el-dropdown size="small">-->
<!--						<span class="el-dropdown-link">-->
<!--							{{ dropdownActive }}-->
<!--							<SvgIcon name="ele-ArrowDown" class="el-icon&#45;&#45;right" />-->
<!--						</span>-->
<!--					<template #dropdown>-->
<!--						<el-dropdown-menu>-->
<!--							<el-dropdown-item v-for="(v, k) in dropdownList" :key="k">{{ v.label }} </el-dropdown-item>-->
<!--						</el-dropdown-menu>-->
<!--					</template>-->
<!--				</el-dropdown>-->
			<div v-if="buttonvisible" class="ml15">
				<SvgIcon name="ele-Bell" class="mr5" />
				<span>消息</span>
			</div>
			<div v-if="buttonvisible" class="ml15">
				<SvgIcon name="ele-User" class="mr5" />
				<span>个人</span>
			</div>
			<div v-if="buttonvisible" class="ml15">
				<SvgIcon name="ele-SwitchButton" class="mr5" />
				<span>返回</span>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
import { toRefs, reactive, onMounted, defineComponent, onUnmounted } from 'vue';
import { formatDate } from '/@/utils/formatTime';

export default defineComponent({
	props: {
		// 标题
		title: {
			type: String,
			default: () => '',
		},
		buttonvisible: {
			type: Boolean,
			default: () => true,
		}
	},
	setup(props) {
		const state = reactive({
			time: {
				txt: '',
				fun: 0,
			},
		});
		// 实始化时间
		const initTime = () => {
			state.time.txt = formatDate(new Date(), 'YYYY-mm-dd HH:MM:SS WWW QQQQ ZZZ');
			state.time.fun = window.setInterval(() => {
				state.time.txt = formatDate(new Date(), 'YYYY-mm-dd HH:MM:SS WWW QQQQ ZZZ');
			}, 1000);
		};

		// 页面加载时
		onMounted(async () => {
			initTime();
		});
		// 页面卸载时
		onUnmounted(() => {
			window.clearInterval(state.time.fun);
		});

		return {
			...toRefs(state),
			state,
		};
	},
});
</script>

<style scoped lang="scss">
@import '../theme/index.scss';
</style>
