<template>
<div class="video-preview-wrap">
	<vue3VideoPlay class="video-layout"
      title="钢铁侠"
      :src="src"
      :poster="poster"
      @play="onPlay"
      @pause="onPause" 
      @timeupdate="onTimeupdate" 
      @canplay="onCanplay" />
</div>
</template>

<script lang="ts">
import { toRefs, reactive, defineComponent } from 'vue';
import 'vue3-video-play/dist/style.css';
// import { videoPlay } from 'vue-video-play';

export default defineComponent({
	name: 'videoPreview',
	setup() {
		const state = reactive({
			src: "https://cdn.jsdelivr.net/gh/xdlumia/files/video-play/IronMan.mp4", 	//视频源
			poster: '', 																//封面
		});


		const onPlay = (ev: any) => {
			console.log(ev, '播放')
		};

		const onPause = (ev: any) => {
			console.log(ev, '暂停')
		};
		
		const onTimeupdate = (ev: any) => {
			console.log(ev, '时间更新')
		};

		const onCanplay = (ev: any) => {
			console.log(ev, '可以播放')
		};

		return {
			onPlay,
			onPause,
			onTimeupdate,
			onCanplay,
			...toRefs(state),
		};
	},
});
</script>

<style scoped lang="scss">
.video-layout {
	width: 100%;
	height: 420px;
}
</style>