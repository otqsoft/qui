<template>
	<el-card shadow="hover" header="天气" >
		<q-weather city="郑州"></q-weather>
	</el-card>
</template>

<script>
	export default {
		title: "天气",
		icon: "el-icon-mostly-cloudy",
		description: "天气部件",
		data() {
			return {
			}
		},
	}
</script>

