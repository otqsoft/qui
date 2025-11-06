<template>
    <q-container :cardMode="getCardMode()" class="img-container" v-loading="state.loading">
        <div class="img-title-back">
            <el-input v-model="state.param.caption" class="img-title-box" placeholder="请输入要爬取的图片信息" @keyup.enter="doSearch">
                <template #prepend>
                    <el-select v-model="state.param.nums" class="img-title-head">
                        <el-option label="爬取 5条" value='5' />
                        <el-option label="爬取10条" value='10' />
                        <el-option label="爬取20条" value='20' />
                    </el-select>
                </template>
                <template #append>
                    <el-button icon="ele-Search" @click="doSearch">搜索</el-button>
                </template>
            </el-input>
            <div class="img-title-box-search">
                <div style="padding-left: 100px">
                    <el-tag closable round v-for="v in hisSearch" :key="v" :disable-transitions="false" @close="tagClose(v)" @click="tagSelect(v)">
                        {{ v }}
                    </el-tag>
                </div>
            </div>
        </div>
        <div class="flex-warp" v-if="state.imageList.length > 0">
            <el-row :gutter="15">
                <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb15" v-for="(v, k) in state.imageList" :key="k" >
                    <div class="flex-warp-item">
                        <div class="flex-warp-item-box">
                            <div class="item-img" v-loading="v.loading">
                                <el-image :src="v.img" fit="fill" :preview-src-list="state.imageListEx" :initial-index="k" lazy style="height: 100%; width: 100%"/>
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <el-empty :image-size="100" v-else description="暂无图片"></el-empty>
    </q-container>
</template>

<script setup lang="ts" name="ai_image">
	import { onMounted, ref, reactive } from 'vue';
    import Cookies from 'js-cookie';
    import common, { getCardMode } from '/@/utils/common';
    import { ElMessage } from 'element-plus';
    import { getAIData } from '/@/api/ai';

    const hisSearch = ref([]);
    const state = reactive({
        loading: false,
        imageList: [],
        imageListEx: [],
        param: {
        	kind: 4005,
            caption: '',
            nums: '10'
        }
    });

    const doSearch = () => {
        if(state.param.caption === ''){
        	ElMessage.error("搜索内容不能为空");
        	return;
        };

        if(hisSearch.value.indexOf(state.param.caption) < 0){
		    hisSearch.value.push(state.param.caption);
            Cookies.set("his_image_search", JSON.stringify(hisSearch.value));
        };

        state.loading = true;
        state.imageList = [];
        state.imageListEx = [];

        getAIData(state.param).then((res) => {
            state.imageList = res.data ?? [];
            state.imageList.forEach((item: any) => {
            	state.imageListEx.push(item.img);
            });
            state.loading = false;
        });

        setTimeout(() => {
            state.loading = false;
        }, 5000);
    };

    const tagClose = (tag: string) => {
        hisSearch.value.splice(hisSearch.value.indexOf(tag), 1);
        Cookies.set("his_image_search", JSON.stringify(hisSearch.value));
    }

    const tagSelect = (tag: string) => {
    	state.param.caption = tag;
    }

    onMounted(() => {
    	const s : any = Cookies.get("his_image_search");
    	if(s)
    	    hisSearch.value =JSON.parse(s);
    })
</script>

<style scoped lang="scss">
.img-container {
    .img-title-back {
        height: auto;
        width: 100%;
        padding: 10px 120px;
    }
    .img-title-box {
        height: 40px;
        background-color: var(--el-border-color-light);
        border-radius: 25px;
        &:hover {
            background-color: var(--el-border-color-lighter);
        }
        &-search {
            padding: 5px;
            spacing: 5px;
            .el-tag {
                margin-right: 5px;
            }
        }
        :deep(.el-input__wrapper) {
            background-color: transparent;
            border-bottom-left-radius: 25px;
            border-top-left-radius: 25px;
            border: 0 !important;
            box-shadow: 0 0 0 0px;
            padding: 5px 15px;
        }

        :deep(.el-input-group__prepend ) {
            background-color: transparent;
            border: 0 !important;
            box-shadow: 0 0 0 0px;
            outline: 0px !important;
        }

        :deep(.el-input-group__append) {
            background: var(--el-color-primary-light-3);
            border-radius: 25px;
            border: 0 !important;
            box-shadow: 0 0 0 0px;
            color: white;
            font-size: 16px;
            width: 100px;
            &:hover {
                background: var(--el-color-primary);
            }
        }

        :deep(.el-button) {
            background: var(--el-color-primary-light-3);
            border-radius: 25px;
            border: 0 !important;
            box-shadow: 0 0 0 0px;
            color: white;
            font-size: 18px;
            width: 100px;
            height: 100%;
            &:hover {
                background: var(--el-color-primary);
            }
        }
        :deep(.el-button i.el-icon,.el-button i.iconfont,.el-button i.fa,.el-button--default i.iconfont,.el-button--default i.fa){
            font-size: 18px !important;
            margin-top: 0!important;
        }

        .img-title-head {
            background-color: var(--el-border-color-light);
            border-bottom-left-radius: 25px;
            border-top-left-radius: 25px;
            width: 110px;
            border: none;
            :deep(.el-input__wrapper) {
                box-shadow: none;
            }
        }
    }
    .flex-warp {
        display: flex;
        flex-wrap: wrap;
        align-content: flex-start;
        margin: 20px -5px;
        padding: 10px 50px;
        .flex-warp-item {
            padding: 5px;
            width: 100%;
            height: 360px;
            .flex-warp-item-box {
                border: 1px solid var(--next-border-color-light);
                width: 100%;
                height: 100%;
                border-radius: 2px;
                display: flex;
                flex-direction: column;
                transition: all 0.3s ease;
                &:hover {
                    cursor: pointer;
                    border: 1px solid var(--el-color-primary);
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.03);
                    .item-txt-title {
                        color: var(--el-color-primary) !important;
                        transition: all 0.3s ease;
                    }
                    .item-img {
                        img {
                            transition: all 0.3s ease;
                            transform: translateZ(0) scale(1.05);
                        }
                    }
                }
                .item-img {
                    width: 100%;
                    height: 100%;
                    overflow: hidden;
                    img {
                        transition: all 0.3s ease;
                        width: 100%;
                        height: 100%;
                    }
                }
            }
        }
    }
}
</style>