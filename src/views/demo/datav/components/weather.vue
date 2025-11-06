<template>
	<div class="flex-warp-item">
		<div class="flex-warp-item-box">
			<div class="flex-title">天气预报</div>
			<div class="flex-content flex-content-overflow">
				<div class="sky">
					<SvgIcon name="ele-Sunny" class="sky-left" />
					<div class="sky-center">
						<div class="mb2">
							<span class="font">{{ weather }}</span>
							<span class="font">{{ winddirection }}</span>
							<span>{{ airquality }}</span>
						</div>
						<div class="sky-tip">{{ reminder }}</div>
					</div>
					<div class="sky-right">
						<span>{{ temperature }}</span>
						<span class="font">°C</span>
					</div>
				</div>
				<div class="sky-dd">
					<div class="sky-dl" v-for="(v, k) in skyList" :key="k" :class="{ 'sky-dl-first': k === 1 }">
						<div>{{ v.v1 }}</div>
						<div v-if="v.type === 'title'">{{ v.v2 }}</div>
						<div v-else>
							<SvgIcon :name="v.v2" />
						</div>
						<div>{{ v.v3 }}</div>
						<div>{{ v.v4 }}</div>
						<div class="tip">{{ v.v5 }}</div>
						<div>{{ v.v6 }}</div>
						<div>{{ v.v7 }}</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
import { skyList } from '../mock/data';
import { defineComponent } from 'vue';

export default defineComponent({
	props: {
		// 今日天气
		weather: {
			type: String,
			default: () => '中雨',
		},
		// 今日风向
		winddirection: {
			type: String,
			default: () => '东北风转西南风',
		},
		// 今日温度
		temperature: {
			type: Number,
			default: () => 32,
		},
		// 今日空气质量
		airquality: {
			type: String,
			default: () => '优级',
		},
		// 温馨提示
		reminder: {
			type: String,
			default: () => '温馨提示：多云转晴，南风转北风风力8级',
		},
	},
	setup(props) {
		return {
			skyList,
		};
	},
});
</script>

<style scoped lang="scss">
@import '../theme/index.scss';
</style>
