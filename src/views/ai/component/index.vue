<template>
    <div class="result-content">
        <el-tabs v-model="activePage" class="result-content-tabs">
            <el-tab-pane label="识别结果" name="response">
                <el-text size="large" v-html="state.text"></el-text>
            </el-tab-pane>
            <el-tab-pane label="JSON" name="json">
                <json-viewer class="result-content-json" :value="state.json" boxed sort :show-array-index="false" :expand-depth="5" theme="json-viewer-theme"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script setup lang="ts" name="ai_result">
	import { reactive, ref } from 'vue';
	import { ElMessage } from 'element-plus';

	const activePage  = ref('response');
    const state = reactive({
        text: '',
        json: {},
    });

    const setValue = (text: any, json: any) => {
    	state.text = JSON.stringify(text);
    	state.json = json;
    }

    const clear = () => {
        state.text = '';
        state.json = {};
    };

    defineExpose({
        setValue,
        clear,
    });
</script>

<style scoped lang="scss">
    .result-content {
        width: 100%;
        height: 100%;
        :deep(.el-tabs__item) {
            min-width: 100px;
        }
    }
</style>
