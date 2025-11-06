<template>
	<el-card shadow="hover" header="版本信息">
		<div style="height: 210px;text-align: center;">
			<img src="/images/logo.png" style="height:140px"/>
			<h2 style="margin-top: 15px;">QUI Master {{$CONFIG.CORE_VER}}</h2>
			<p style="margin-top: 5px;">最新版本 {{ver}}</p>
		</div>
		<div style="margin-top: 20px;">
			<el-button type="primary" plain round @click="golog">更新日志</el-button>
		</div>
	</el-card>
</template>

<script>
	import packageJson from '/root/package.json'

	export default {
		title: "版本信息",
		icon: "el-icon-monitor",
		description: "当前项目版本信息",
		data() {
			return {
				ver: 'loading...'
			}
		},
		mounted() {
			this.ver = packageJson.version
		},
		methods: {
			golog(){
				this.$router.push('/demo/pages/timeline')
			},
		}
	}
</script>
