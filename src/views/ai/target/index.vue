<template>
    <q-container :cardMode="getCardMode()" class="target-container" v-loading="state.loading">
        <div class="target-container-header">
            <el-upload
                    v-model:file-list="state.imageList"
                    :limit="1"
                    accept=".jpg, .jpeg, .png"
                    drag
                    :auto-upload="false"
                    :on-exceed="handleExceed"
                    ref="uploadRef"
            >
                <el-icon class="target-container-upload-ico">
                    <ele-UploadFilled />
                </el-icon>
                <div class="el-upload__text">
                    将文件拖到此处或<em>单击选择文件</em>
                </div>
            </el-upload>
        </div>

        <div class="target-container-body">
            <div>
                <el-form :inline="true" :model="state.param" ref="formRef">
                    <el-form-item>
                        <el-button icon="ele-Upload" @click="doUpload">上传文件</el-button>
                    </el-form-item>
                    <el-form-item>
                        <el-button icon="ele-Check" type="primary" @click="doCommit">开始识别</el-button>
                    </el-form-item>
                    <el-form-item>
                        <span>{{ state.desc }} </span>
                    </el-form-item>
                </el-form>
            </div>

            <div class="target-container-body-img" >
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-image :src="state.url" v-if="state.url !==''"></el-image>
                    </el-col>
                    <el-col :span="12">
                        <ResultView ref="resultRef" v-show="state.result !== ''"/>
                    </el-col>
                </el-row>
            </div>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="ai_target">
	import { reactive, ref, onMounted } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage, genFileId } from 'element-plus';
	import type { UploadRawFile } from 'element-plus';
	import { uplaodFile, getAITargetData, getAIData } from '/@/api/ai';
    import ResultView from '/@/views/ai/component/index.vue';

	const uploadRef = ref();
    const resultRef = ref();
    const route = useRoute();
	const state = reactive({
		loading: false,
		imageList: [],
		result: '',
        desc: '',
        url: '',
		param: {
			kind: 5001,
			image: '',
			save: 'Y'
		}
	});

	const doUpload = () => {
		if(state.imageList.length <= 0){
			ElMessage.warning("请先选择图片文件");
			return;
		}

		// 上传文件
		uplaodFile(state.imageList[0]['raw'], 'images/target/', state.imageList[0]['name']).then((res) => {
			if(res.code === 0){
        state.param.image = res.data.url;
        state.url = res.data.url;
			}else{
				ElMessage.error(res.msg);
				return;
			}
		})
	}

	const doCommit = () => {
		if(state.imageList.length <= 0 || state.param.image == ''){
			ElMessage.warning("请先上传文件");
			return;
		}

		state.loading = true;
		state.result = "";
		getAITargetData(state.param).then((res) => {
			console.log("target", res)

            state.result = res.more || {};
            resultRef.value.setValue(state.result, res);
            if(res.url){
                state.url = res.url + '?' + Math.random()
            }else{
                state.url = '/images/404.png'
            }

			state.loading = false;
		});

		setTimeout(() => {
            state.loading = false;
        }, 5000);
	};

	const handleExceed = (files: any, uploadFiles:any) => {
		uploadRef.value!.clearFiles();

		const file = files[0] as UploadRawFile;
		file.uid = genFileId();
		uploadRef.value!.handleStart(file);
		state.param.image = '';
        state.url = '';
		state.result = '';
	};

    onMounted(() => {
    	// 根据路由自动生成识别目标类型
        if(route.name === 'target_carno'){
        	// 车牌识别
        	state.param.kind = 5001;
        	state.desc = '可识别图片中的车牌号码(支持多个车辆车牌号码)';
        }else if(route.name === 'target_traffic'){
        	// 交通工具识别
            state.param.kind = 5003;
            state.desc = '可识别：自行车、汽车、摩托车、飞机、公共汽车、火车、卡车、轮船';
        }else if(route.name === 'target_fruit'){
            // 水果识别
            state.param.kind = 5005;
            state.desc = '可识别：橙子、苹果、香蕉、西兰花、胡萝卜';
        }else if(route.name === 'target_animal'){
        	// 动物识别
            state.param.kind = 5007;
            state.desc = '可识别：人、鸟、猫、狗、马、羊、牛、大象、熊、斑马、长颈鹿、玩具熊';
        }else if(route.name === 'target_home'){
        	// 家居用品识别
            state.param.kind = 5009;
            state.desc = '可识别：背包、雨伞、吹风机、手提包、领带、手提箱、杯子、沙发、椅子、盆景、床、餐桌、电视机、遥控器、花瓶、时钟、笔记本电脑、手机、微波炉、冰箱、厨卫相关用品等';
        }else if(route.name === 'target_signal'){
            // 交通灯识别
            state.param.kind = 5011;
            state.desc = '可识别：交通信号灯、停车标志、停车收费器、消防栓';
        }else if(route.name === 'target_outdoor'){
        	// 户外运动用品识别
            state.param.kind = 5013;
            state.desc = '可识别：背包、飞盘、滑雪板、滑雪运动、运动球、风筝、棒球棒、棒球手套、滑板、冲浪板、 网球拍';
        }else if(route.name === 'target_all'){
        	// 所有目标识别
            state.param.kind = 6001;
            state.desc = '可识别所有目标(目前支持80种类型，包括家居类、水果类、信号灯类、交通工具类、户外运动类等)';
        }
    });
</script>

<style scoped lang="scss">
    .target-container {
        &-header {
            padding: 5px 15px;
        }
        &-upload-ico {
            font-size: 42px;
            &:hover {
                color: var(--el-color-primary);
            }
        }

        &-body {
            width: 100%;
            padding: 0 15px;
            display: flex;
            flex-direction: column;
            &-img {
                padding-top: 25px;
                display: flex;
                justify-content: center;
                align-items: center;

                h4 {
                    height: 32px;
                }
            }
            span {
                font-size: 14px;
            }
        }
    }
</style>