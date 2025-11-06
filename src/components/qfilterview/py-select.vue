<template>
    <el-select v-bind="$attrs" :filter-method="filterMethod" @visible-change="visibleChange">
        <el-option v-for="field in optionsList" :key="field.value" :label="field.label" :value="field" :disabled="isDisabled(field.value)"></el-option>
    </el-select>
</template>

<script lang="ts">
	import { toRefs, defineComponent, reactive, onMounted } from 'vue';
    import pinyin from './pinyin.js';

    const props = {
        options: { type: Array, default: () => [] },
		filter: { type: Array, default: [] as any },
    };

	export default defineComponent({
		name: 'q-py-select',
        props: props,
		setup(props, { emit }) {

            const state = reactive({
                optionsList: [] as any,
                optionsList_: [] as any,
            });

            // 页面加载时
            onMounted(() => {
            	state.optionsList = props.options;
                state.optionsList_ = [...props.options];
            });

            const filterMethod = (keyword: string) => {
                if(keyword){
                    state.optionsList = state.optionsList_;
                    state.optionsList = state.optionsList.filter((item: any) =>{
                        let py = pinyin.getCamelChars(item.label);
                        keyword = keyword.toUpperCase();
                        return py.includes(keyword);
                      }
                    );
                }else{
                    state.optionsList = state.optionsList_;
                }
            };

			const visibleChange = (isopen: boolean) => {
                if(isopen){
                    state.optionsList = state.optionsList_;
                }
            };

			const isDisabled = (key: any) => {
                if(props.filter?.find((item:any) => item.field.value == key && !item.field.repeat)){
                    return true
                }else{
                    return false
                }
            };

			return {
                filterMethod,
                visibleChange,
                isDisabled,
				...toRefs(state),
			};
		},
	});
</script>
