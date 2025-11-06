<template>
    <q-container-size :offset="getOffset()">
        <el-container class="back-container">
            <el-container>
                <el-aside width="250px">

                </el-aside>
                <el-container>
                    <el-header class="back-container-header">

                    </el-header>

                    <el-main>

                    </el-main>
                </el-container>
            </el-container>
            <el-footer>

            </el-footer>
        </el-container>
    </q-container-size>
</template>

<script setup lang="ts" name="layout-test">
    import { useThemeConfig } from '/@/stores/themeConfig';
    import { storeToRefs } from 'pinia';

    const storesThemeConfig = useThemeConfig();
    const { themeConfig } = storeToRefs(storesThemeConfig);

    const getOffset = () => {
        if (themeConfig.value.layout === 'columns')
        	return 155
        else
    	    return 220;
    }
</script>

<style scoped lang="scss">
    .back-container {
    }
</style>