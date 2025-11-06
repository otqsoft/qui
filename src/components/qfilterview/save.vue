<template>
    <div class="back">
        <div v-if="loading" style="padding: 15px">
            <el-skeleton :rows="2" animated />
        </div>
        <template v-else>
            <el-empty v-if="filterList.length<=0" :image-size="80">
                <template #description>
                    <h3>没有常用的过滤</h3>
                    <p style="margin-top: 10px;max-width: 300px;">常用过滤可以将多个过滤条件保存为一个集合，方便下次进行相同条件的过滤</p>
                </template>
            </el-empty>
            <ul v-else class="back-list">
                <h2>我的常用过滤</h2>
                <li v-for="(item, index) in filterList" :key="index" @click="selectFilter(item)">
                    <label>{{item.title}}</label>
                    <el-popconfirm width="auto" title="确认删除此常用过滤吗？" @confirm="closeFilter(item, index)">
                        <template #reference>
                            <el-icon class="del" @click.stop="()=>{}"><el-icon-delete /></el-icon>
                        </template>
                    </el-popconfirm>
                </li>
            </ul>
        </template>
    </div>
</template>

<script lang="ts">
	import { toRefs, defineComponent, reactive, onMounted, watch } from 'vue';
	import { ElMessage } from 'element-plus';

    const props = {
        filterName: { type: String, default: '' },
		data: { type: Object, default: () => {} },
        loadFunc: { type: Function, default: null },
        delFunc: { type: Function, default: null }
    };

	export default defineComponent({
		name: 'q-filter-save',
        props: props,
		setup(props, { emit }) {

            const state = reactive({
                loading: false,
                filterList: [],
            });

            const selectFilter = (item: any) => {
                emit('selectFilter', item);
            };

            const closeFilter = async(item: any, index: number) => {
            	if(props.delFunc){
                    try {
                        var flag = await props.delFunc(props.filterName);
                    }catch (error) {
                        return false
                    }
                    if(!flag){
                        return false
                    }
                };

                state.filterList.splice(index, 1);
                ElMessage.success('删除常用成功');
            };

            // 页面加载时
            onMounted(async() => {
            	state.filterList = <any>props.data;

                if(props.loadFunc){
                    state.loading = true;
                    try {
                        state.filterList = await props.loadFunc(props.filterName);
                    }catch (error) {
                        return false
                    }
                    state.loading = false;
                }
            });

            watch(
              () => props.data,
              () => {
                    state.filterList = <any>props.data;
              },{deep: true}
            )

			return {
                selectFilter,
                closeFilter,
				...toRefs(state),
			};
		},
	});
</script>

<style scoped>
    .back {}
    .back h3 {color: var(--el-text-color-primary)}
    .back-list {list-style-type: none;background: var(--el-bg-color);border-bottom: 1px solid var(--el-bg-color);}
    .back-list h2 {font-size: 14px;color: var(--el-text-color-primary);font-weight: normal;padding:20px;}
    .back-list li {padding:12px 20px;cursor: pointer;position: relative;color: var(--el-text-color-primary);padding-right:80px;}
    .back-list li:hover {background: var(--el-color-primary-light-9);color: var(--el-color-primary);}
    .back-list li label {cursor: pointer;font-size: 14px;line-height: 1.8;}
    .back-list li label span {color: #999;margin-right: 10px;}
    .back-list li .del {position: absolute;right:20px;top:8px;border-radius:50%;width: 32px;height: 32px;display: flex;align-items: center;justify-content: center;color: var(--el-text-color-primary);}
    .back-list li .del:hover {background: #F56C6C;color: #fff;}
</style>
