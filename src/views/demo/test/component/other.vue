<template>
    <div style="padding-top: 15px;" class="drag-container">
        <div
                :class="{
        	        'layout-back-red':redBack,
                }"
                style="padding-left: 20px"
        >
            <button class="custom-btn btn-12" @click="doTest">
                <span>q-dialog</span>
                <span>自定义对话框</span>
            </button>
            <button class="custom-btn btn-13" @click="state.dialog2 = true">对话框</button>
            <button class="custom-btn btn-13" @click="state.dialog3 = true">对话框</button>
        </div>

        <div style="margin: 20px">
            <el-upload
                    :action="state.uploadUrl"
                    :show-file-list="false"
                    :on-success="handleAvatarSuccess"
                    :before-upload="beforeAvatarUpload">
                <img v-if="state.imageUrl" :src="state.imageUrl" style="width: 128px; height: 128px;">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
            </el-upload>
        </div>

        <q-dialog v-model="state.dialog1" draggable title="自定义对话框" :loading="state.loading">
            <el-empty description="暂无数据" :image-size="80"></el-empty>
            <template #footer>
                <el-button @click="state.dialog1 = false">取 消</el-button>
                <el-button type="primary" @click="state.dialog1 = false">确 定</el-button>
            </template>
        </q-dialog>

        <q-dialog v-model="state.dialog2" draggable title="自定义对话框" :show-fullscreen="false">
            <div>
                <img :src="logo" class="test-style-icon" />
                <span style="padding-left: 10px">暂无数据</span>
            </div>
            <template #footer>
                <el-button @click="state.dialog2 = false">取 消</el-button>
                <el-button type="primary" @click="state.dialog2 = false">确 定</el-button>
            </template>
        </q-dialog>

        <q-dialog v-model="state.dialog3" draggable title="自定义对话框" :show-fullscreen="false" :show-close="false">
            暂无数据
            <template #footer>
                <el-button @click="state.dialog3 = false">关 闭</el-button>
            </template>
        </q-dialog>

<!--        <div style="padding: 15px">-->
<!--            <el-row>-->
<!--                <el-col :span="4"><div class="triangle-bottom"></div></el-col>-->
<!--                <el-col :span="4"><div class="triangle-top"></div></el-col>-->
<!--                <el-col :span="4"><div class="triangle-right"></div></el-col>-->
<!--                <el-col :span="4"><div class="triangle-left"></div></el-col>-->
<!--                <el-col :span="4"><div class="triangle-left-top"></div></el-col>-->
<!--                <el-col :span="4"><div class="triangle-right-top"></div></el-col>-->
<!--            </el-row>-->
<!--        </div>-->

        <div style="padding: 15px">
            <el-button
                    v-loading.fullscreen.lock="fullscreenLoading"
                    type="primary"
                    @click="openFullScreen1"
            >
                loading
            </el-button>
            <el-button type="primary" @click="openFullScreen2">loading</el-button>

            <div class="drag-dom">
                <div class="drag-header">
                    <el-button type="success" size="default" v-drag="['.drag-container .drag-dom', '.drag-container .drag-header']">
                        <el-icon>
                            <ele-Pointer />
                        </el-icon>
                        按住进行拖动测试
                    </el-button>
                </div>
            </div>
        </div>

        <div style="padding: 15px; line-height: 42px; width: 300px">
        </div>
    </div>
</template>

<script setup lang="ts" name="other-test">
	import { ref, computed, reactive } from 'vue';
    import logo from '/@/assets/logo-mini.svg';
    import sysConfig from '/@/config';
    import { ElMessage, ElLoading  } from 'element-plus';

    const tempValue = ref('TEST');
    const state = reactive({
        checked: true,
        dialog1: false,
        dialog2: false,
        dialog3: false,
        loading: false,
        uploadUrl: sysConfig.FILE_URL,
        imageUrl: sysConfig.API_URL + 'images/head.jpg'
    });

    const redBack = computed(() => {
        return false;
    });

    const doTest = () => {
        state.dialog1 = true;
        state.loading = true;
        setTimeout(() => {
            state.loading = false;
        }, 1000);
    };

    // 上传成功
    const handleAvatarSuccess = (res:any, file:any) => {
        state.imageUrl = URL.createObjectURL(file.raw);
        console.log("ok", state.imageUrl);
    };

    // 上传校验
    const beforeAvatarUpload = (file:any) => {
        const isJPG = (file.type === 'image/jpeg' || file.type === 'image/png');
        const isLt2M = file.size / 1024 / 1024 < 2;
        if (!isJPG) {
            ElMessage.error('上传头像图片只能是 JPG/PNG 格式!');
        }
        if (!isLt2M) {
            ElMessage.error('上传头像图片大小不能超过 2MB!');
        }
        return isJPG && isLt2M;
    };

    const fullscreenLoading = ref(false)
    const openFullScreen1 = () => {
        fullscreenLoading.value = true
        setTimeout(() => {
            fullscreenLoading.value = false
        }, 5000)
    }

    const openFullScreen2 = () => {
        const loading = ElLoading.service({
            lock: true,
            text: 'Loading',
            background: 'rgba(0, 0, 0, 0.7)',
        })
        setTimeout(() => {
            loading.close()
        }, 5000)
    }
</script>

<style scoped lang="scss">
    @import '../theme/button.css';
    .layout-back {
        width: 100%;
        height: 100%;
        padding: 15px;
        background-color: white;
        &-white{
            background-color: white;
        }
        &-red{
            background-color: red;
        }
    }

    .test-style {
        &-icon {
            width: 32px;
            height: 32px;
            opacity: 0.6;
        }
    }

    .drag-container {
        .drag-dom {
            position: relative;
            display: inline-block;
            .drag-header {
                display: inline-block;
                padding-left: 15px;
            }
        }
    }
</style>