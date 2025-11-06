<template>
    <q-container :cardMode="getCardMode()" class="diff-container" v-loading="state.loading">
        <div class="diff-container-header">
            <el-upload
                    v-model:file-list="state.imageList"
                    :limit="2"
                    list-type="picture-card"
                    accept=".jpg, .jpeg, .png"
                    :on-preview="handlePictureCardPreview"
                    :on-exceed="handleExceed"
                    :auto-upload="false"
            >
                <el-icon><ele-Plus /></el-icon>
            </el-upload>
        </div>

        <div class="diff-container-body">
            <div style="height: 32px; padding: 15px 0;">
                <el-button icon="ele-Upload" @click="doUpload">上传文件</el-button>
                <el-button icon="ele-Switch" type="primary" @click="doCompare">开始比较</el-button>
                <span>相似度(%)：{{ state.diff }}</span>
            </div>

            <div class="diff-container-body-img" >
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-image :src="state.param.image1" v-if="state.param.image1 !==''"></el-image>
                    </el-col>
                    <el-col :span="12">
                        <el-image :src="state.param.image2" v-if="state.param.image2 !==''"></el-image>
                    </el-col>
                </el-row>
            </div>
        </div>

        <el-dialog v-model="dialogVisible" width="80%" center draggable title="预览">
            <el-image :src="state.currUrl" />
        </el-dialog>
    </q-container>
</template>

<script setup lang="ts" name="ai_image_diff">
	import { reactive, ref } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage } from 'element-plus';
	import { uplaodFile, getAIData } from '/@/api/ai';

	const dialogVisible = ref(false);
	const state = reactive({
		loading: false,
		imageList: [],
        result: {},
        diff: 0,
        currUrl: '',
		param: {
			kind: 4001,
            image1: '',
            image2: '',
            threshold: 0.5,
            save:'Y'
		}
	});

    const doUpload = () => {
        if(state.imageList.length < 2){
            ElMessage.warning("需要上传两张图片才能进行比较");
            return;
        }

        // 上传文件1
        uplaodFile(state.imageList[0]['raw'], 'images/diff/', state.imageList[0]['name']).then((res) => {
        	if(res.code === 0){
              state.param.image1 = res.data.url || '/images/404.png';
        	}else{
        		ElMessage.error(res.msg);
                return;
        	}
        })

        // 上传文件2
        uplaodFile(state.imageList[1]['raw'], 'images/diff/', state.imageList[1]['name']).then((res) => {
            if(res.state === '0'){
                state.param.image2 = res.url || '/images/404.png';
            }else{
                ElMessage.error(res.msg);
                return;
            }
        })
    }

	const doCompare = () => {
        if(state.imageList.length < 2 || state.param.image1 == '' || state.param.image2 == ''){
            ElMessage.warning("请先上传文件");
            return;
        }

        state.loading = true;
        state.diff = 0;
        getAIData(state.param).then((res) => {
        	console.log("img-diff", res)
            state.result = res;
            state.param.image1 = res.url1 || '/images/404.png';
            state.param.image2 = res.url2 || '/images/404.png';
            if(res.diff) state.diff = res.diff * 100
            else state.diff = 0;

            state.loading = false;
        });

        setTimeout(() => {
            state.loading = false;
        }, 5000);
	};

	const handlePictureCardPreview = (uploadFile:any) => {
        state.currUrl = uploadFile.url!;
		dialogVisible.value = true;
    };

    const handleExceed = (files: any, uploadFiles:any) => {
        ElMessage.warning(
            `最多只能选择 ${uploadFiles.length} 个文件`
        )
    };

</script>

<style scoped lang="scss">
    .diff-container {
        &-header {
            padding: 0 15px;
        }

        &-body {
            width: 100%;
            padding: 0 15px;
            &-img {
                padding-top: 50px;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            span {
                padding-left: 15px;
                font-size: 14px;
            }
        }
    }
</style>