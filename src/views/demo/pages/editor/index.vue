<template>
	<q-container :cardMode="getCardMode()" >
		<el-tabs v-model="activePage" class="editor-tabs">
			<el-tab-pane label="富文本" name="text">
				<q-rich
						v-model:get-html="state.editor.htmlVal"
						v-model:get-text="state.editor.textVal"
						:disable="state.editor.disable"
						mode="simple"
						style="padding:0 15px">
				</q-rich>
			</el-tab-pane>

			<el-tab-pane label="Json" >
				<q-code mode="json" :value="state.jsonText" style="min-height: 300px">
				</q-code>
			</el-tab-pane>

			<el-tab-pane label="SQL" >
				<q-code mode="sql" :readOnly="true" :value="state.sqlText" style="min-height: 300px">

				</q-code>
			</el-tab-pane>

			<el-tab-pane label="JS/TS" name="ts" >
				<q-code :value="state.jsText" style="min-height: 300px">
				</q-code>
			</el-tab-pane>
		</el-tabs>
	</q-container>
</template>

<script setup lang="ts" name="funWangEditor">
	import { reactive, ref, onMounted } from 'vue';
	import { getCardMode } from '/@/utils/common';

	const activePage = ref('text');
	// 定义变量内容
	const state = reactive({
		editor: {
			htmlVal:
				'<p><span style="color: rgb(51, 51, 51); background-color: rgb(255, 255, 255); font-size: 14px;">胡歌，1982年9月20日出生于上海市徐汇区，中国内地影视男演员、流行乐歌手，</span><a href="https://baike.baidu.com/item/%E6%B0%91%E7%9B%9F/1971441?fromModule=lemma_inlink" target="_blank" style="text-indent: 28px; text-align: start;">民盟</a><span style="color: rgb(51, 51, 51); background-color: rgb(255, 255, 255); font-size: 14px;">盟员</span><span style="color: rgb(51, 102, 204); background-color: rgb(255, 255, 255); font-size: 12px;"><sup> [1]</sup></span><a href="" target="" style="text-indent: 28px; text-align: start;"> </a><span style="color: rgb(51, 51, 51); background-color: rgb(255, 255, 255); font-size: 14px;"> ，毕业于</span><a href="https://baike.baidu.com/item/%E4%B8%8A%E6%B5%B7%E6%88%8F%E5%89%A7%E5%AD%A6%E9%99%A2/1736818?fromModule=lemma_inlink" target="_blank" style="text-indent: 28px; text-align: start;">上海戏剧学院</a><span style="color: rgb(51, 51, 51); background-color: rgb(255, 255, 255); font-size: 14px;">表演系。</span></p>',
			textVal: '胡歌，1982年9月20日出生于上海市徐汇区，中国内地影视男演员、流行乐歌手，民盟盟员 [1]  ，毕业于上海戏剧学院表演系。',
			disable: false,
		},
		jsText: "",
		sqlText: "",
		jsonText: "",
	});

	onMounted(() => {
		state.jsText = "function (){console.log('888', 'select * from tb_user where id='01'')}";
		state.sqlText = "SELECT * FROM mysql.user WHERE `user`='root' ORDER BY HOST";

		state.jsonText = `[{"result":"00000", "api":"TEST", "msg":"", "data":[{"id":"001"},{"name":"otq"},{"age":25}]}]`;
	});

</script>

<style scoped lang="scss">
	.editor-tabs {
		height: 100%;
	}
</style>
