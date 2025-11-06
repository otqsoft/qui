<template>
    <q-container :cardMode="getCardMode()" class="news-container" v-loading="state.loading">
        <div class="news-title-back">
            <el-input v-model="state.param.caption" class="news-title-box" placeholder="请输入要爬取的舆情信息" @keyup.enter="doSearch">
                <template #prepend>
                    <el-select v-model="state.param.pages" class="news-title-head">
                        <el-option label="测试数据页" value='0' />
                        <el-option label="爬取前10页" value='10' />
                        <el-option label="爬取前20条" value='20' />
                        <el-option label="爬取前50条" value='50' />
                    </el-select>
                </template>
                <template #append>
                    <el-button icon="ele-Search" @click="doSearch">搜索</el-button>
                </template>
            </el-input>
            <div class="news-title-box-search">
                <div style="padding-left: 100px">
                    <el-tag closable round v-for="v in hisSearch" :key="v" :disable-transitions="false" @close="tagClose(v)" @click="tagSelect(v)">
                        {{ v }}
                    </el-tag>
                </div>
            </div>
        </div>
        <div class="news-container-body" v-if="state.dataList.length > 0">
            <div class="mb15" v-for="(v,k) in state.dataList" :key="k">
                <el-card shadow="hover" :body-style="{ padding: '0!important' }">
                    <div class="news-container-body-header">
                        <div style="width: 65px">
                            <a :href="v.user.profile_url" target=_blank>
                                <el-avatar :size="60" :src="v.user.avatar_hd"></el-avatar>
                            </a>
                        </div>
                        <div style="padding: 10px">
                            <div>
                                <h4 style="height: 25px">{{ v.user.screen_name }}</h4>
                                <span> {{ v.user.verified_reason }}</span>
                            </div>
                        </div>
                    </div>

                    <div v-html="v.blog.text" style="padding-left: 55px" />

                    <div v-if="v.blog.pic_num > 0" style="padding: 15px 15px 0 55px">
                        <el-row :gutter="15">
                            <el-col :span="8" class="mb15" v-for="(vv, kk) in v.blog.pics" :key="kk" >
                                <div class="flex-warp-item">
                                    <div class="flex-warp-item-box">
                                        <div class="item-img" v-loading="v.loading">
                                            <el-image :src="vv.url" fit="fill" :initial-index="kk" lazy style="height: 100%; width: 100%"/>
                                        </div>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                    </div>

                    <div class="news-container-body-footer">
                        <el-row justify="center" :gutter="20">
                            <el-col :span="6">
                                <el-icon>
                                    <ele-Share style="padding-top: 5px; font-size: 18px"/>
                                </el-icon>
                                <el-text>{{ v.blog.attitudes_count }}</el-text>
                            </el-col>
                            <el-col :span="6">
                                <el-icon>
                                    <ele-ChatDotRound style="padding-top: 5px; font-size: 18px"/>
                                </el-icon>
                                <el-text>{{ v.blog.comments_count }}</el-text>
                            </el-col>
                            <el-col :span="6">
                                <el-icon>
                                    <ele-Pointer style="padding-top: 5px; font-size: 18px"/>
                                </el-icon>
                                <el-text>{{ v.blog.like_count }}</el-text>
                            </el-col>
                        </el-row>
                    </div>
                </el-card>
            </div>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="ai_news">
	import { onMounted, reactive, ref } from 'vue';
    import Cookies from 'js-cookie';
	import common, { getCardMode } from '/@/utils/common';
	import { ElMessage } from 'element-plus';
	import { getAIData } from '/@/api/ai';
	import { testNewsData } from './mock';

    const hisSearch = ref([]);
    const state = reactive({
		loading: false,
		dataList: [],
		param: {
			kind: 4004,
			caption: '',
			pages: '0'
		}
	});

	const doSearch = () => {
        if(state.param.caption !== '' && hisSearch.value.indexOf(state.param.caption) < 0){
            hisSearch.value.push(state.param.caption);
            Cookies.set("his_news_search", JSON.stringify(hisSearch.value));
        }

		// 测试数据
        if(state.param.pages === '0'){
            state.loading = true;
            setTimeout(() => {
                state.dataList = <any>testNewsData;
                state.loading = false;
            }, 1000);
        }else{
            if(state.param.caption === ''){
                ElMessage.error("搜索内容不能为空");
                return;
            }

            state.loading = true;
            state.dataList = [];
            getAIData(state.param).then((res) => {
                state.dataList = res.data ?? [];
                state.loading = false;

                if(state.dataList.length <= 0){
                    ElMessage.error("没有爬取相关的舆情信息");
                }
            });

            setTimeout(() => {
                state.loading = false;
            }, 10000);
        }
	};

    const tagClose = (tag: string) => {
        hisSearch.value.splice(hisSearch.value.indexOf(tag), 1);
        Cookies.set("his_news_search", JSON.stringify(hisSearch.value));
    }

    const tagSelect = (tag: string) => {
        state.param.caption = tag;
    }

    onMounted(() => {
        const s : any = Cookies.get("his_news_search");
        if(s)
            hisSearch.value =JSON.parse(s);
    })

</script>

<style scoped lang="scss">
    .news-container {
        .news-title-back {
            height: auto;
            width: 100%;
            padding: 10px 120px;
        }
        .news-title-box {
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

            .news-title-head {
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
        &-body {
            padding-top: 50px;
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            .el-card {
                width: 600px;
                padding: 15px;
            }
            &-header {
                width: 100%;
                height: 70px;
                display: flex;
                justify-content: flex-start;
                padding-bottom: 5px;
            }
            &-footer {
                height: 50px;
                width: 95%;
                padding-top: 25px;
                .el-text {
                    font-size: 14px;
                    padding-left: 5px;
                }

                .el-text {
                    font-size: 14px;
                    padding-left: 5px;
                }
            }
            span {
                font-size: 9px;
                color: var(--el-text-color-disabled);
            }
        }
    }
</style>