<template>
    <q-container :cardMode="getCardMode()">
        <div class="other-style">
            <el-space size="large" wrap>
                <el-card shadow="hover" header="表格单选">
                    <q-select-table
                            class="other-style-table"
                            clearable
                            :tableData="state.tableData"
                            :total="state.total"
                            :onPageChange="onTablePageChange"
                            labelFieldName="userName"
                            keyFieldName="userName"
                            @change="change"
                    >
                        <el-table-column prop="userName" label="ID" show-overflow-tooltip></el-table-column>
                        <el-table-column prop="userNickname" label="名称" show-overflow-tooltip></el-table-column>
                    </q-select-table>
                </el-card>

                <el-card shadow="hover" header="表格多选">
                    <q-select-table
                        class="other-style-table"
                        :table-width="700" multiple clearable collapse-tags collapse-tags-tooltip
                        :tableData="state.tableData"
                        :total="state.total"
                        :loading="state.loading"
                        :onPageChange="onTablePageChange"
                        labelFieldName="userName"
                        keyFieldName="userName"
                        @change="change"
                    >
                        <template #header>
                            <el-form :inline="true" :model="state.param" ref="queryRef">
                                <el-form-item label="关键字" prop="keyWords">
                                    <el-input
                                            v-model="state.param.keyWords"
                                            placeholder="请输入查询关键字"
                                            clearable
                                            size="default"
                                            style="width:200px;"
                                            @keyup.enter.native="getTableData"
                                            @clear="getTableData"
                                    />
                                </el-form-item>
                                <el-form-item>
                                    <el-button icon="ele-Search" size="default" type="primary" @click="getTableData">
                                        查询
                                    </el-button>
                                    <el-button icon="ele-Refresh" size="default" @click="resetQuery(queryRef)">
                                        重置
                                    </el-button>
                                </el-form-item>
                            </el-form>
                        </template>

                        <el-table-column prop="userName" label="账户名称" sortable show-overflow-tooltip></el-table-column>
                        <el-table-column prop="userNickname" label="用户昵称" show-overflow-tooltip></el-table-column>
                        <el-table-column prop="dept.deptName" label="部门" show-overflow-tooltip></el-table-column>
                        <el-table-column label="角色" align="center" prop="roleInfo" show-overflow-tooltip>
                            <template #default="scope">
                                <span v-for="(item, index) of scope.row.roleInfo" :key="'role-' + index"> {{ item.name + '   ' }} </span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="mobile" label="手机号" show-overflow-tooltip></el-table-column>
                        <el-table-column prop="userStatus" label="用户状态">
                            <template #default="scope">
                                <el-tag type="success" v-if="scope.row.userStatus === 1">启用</el-tag>
                                <el-tag type="info" v-else>禁用</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column prop="createdAt" label="创建时间" show-overflow-tooltip></el-table-column>
                    </q-select-table>
                </el-card>

                <el-card shadow="hover">
                    <q-title title="自定义标题"/>
                </el-card>

                <el-card shadow="hover" :body-style="{ padding: '0!important' }">
                    <q-time></q-time>
                </el-card>

                <el-card shadow="hover" header="天气组件(大)" :body-style="{ padding: '0!important' }">
                    <q-weather city="郑州"></q-weather>
                </el-card>

                <el-card shadow="hover" header="天气组件(小)" :body-style="{ padding: '0!important' }">
                    <q-weather city="郑州" size="small" class="weather-small"></q-weather>
                </el-card>

                <el-card shadow="hover" header="三角角标" :body-style="{ padding: '0!important', height: '100%' }">
                    <div class="triangle-card">
                        <q-triangle text="推荐" size="large" />
                        <q-triangle text="荐" position="right" bgcolor="#07CD5A"/>
                    </div>
                    <div class="triangle-card">
                        <q-triangle bgcolor="#07CD5A"/>
                        <q-triangle text="推荐" size="large" position="right" />
                    </div>
                </el-card>

                <el-card shadow="hover" >
                    <template #header>
                        <span>自定义文本组件</span>
                        <el-input v-model="state.lightText" size="small" style="width: 120px; margin-left: 30px" placeholder="输入高亮字符"></el-input>
                    </template>
                    <div style="padding: 0 15px; line-height: 24px">
                        <q-text text="QUI master 后台管理系统模板" :lighttext="state.lightText"></q-text>
                        <q-text text="QUI master 后台管理系统模板" lighttext="QUI"></q-text>
                        <q-text text="QUI master 后台管理系统模板" lighttext="后台管理"></q-text>
                    </div>
                </el-card>

                <el-card shadow="hover" header="q-select" :body-style="{ padding: '0!important' }" style="width: 615px;">
                    <el-space style="padding:5px 15px; line-height: 42px">
                        <q-select v-model="selectValue" :options="state.options"></q-select>
                        <q-select></q-select>
                        <q-tree-select v-model="treeSelectValue" :options="state.treeOptions"></q-tree-select>
                        <q-tree-select></q-tree-select>
                    </el-space>
                </el-card>

                <el-card shadow="hover" header="q-input" :body-style="{ padding: '0!important' }" style="width: 615px;">
                    <el-space style="padding:5px 15px; line-height: 42px">
                        <el-input-number v-model="inputValue1" :controls="false" :precision="2" ></el-input-number>
                        <el-input v-model="inputValue2" type="number" :prefix-icon="EditPen" v-thousands="{fmt:',0.00', focus:'left'}">
                            <template #suffix>元</template>
                        </el-input>
                        <q-input-number v-model="inputValue2" suffix="元" ></q-input-number>
                    </el-space>
                </el-card>

                <el-card shadow="hover" header="q-lavel-value" :body-style="{ padding: '0!important' }" style="width: 615px;">
                    <div style="padding: 5px 15px">
                        <q-label-value :labelWidth="150" label="计算机研究所" value="袁卫永" >
                            <template #suffix>
                                <el-icon><Promotion /></el-icon>
                            </template>
                        </q-label-value>
                        <q-label-value :labelWidth="150" valueTag="B" label="开封大学" value="何思旭" ></q-label-value>
                        <q-label-value :labelWidth="150" valueType="primary" label="开封市人大" value="张磊（开封人大副主任），2002年毕业于河南大学，曾任开封县县长、开封县城关镇长" >
                            <template #prefix>
                                <el-icon><Avatar /></el-icon>
                            </template>
                        </q-label-value>
                    </div>
                </el-card>

                <el-card shadow="hover" header="q-date-picker" :body-style="{ padding: '15px!important' }" style="width: 615px;">
                        <el-row :gutter="20">
                            <el-col :span="8"><q-date-picker v-model="state.date1" type="date" @change="dateChange"></q-date-picker></el-col>
                            <el-col :span="8"><q-date-picker v-model="state.date1" type="year" @change="dateChange"></q-date-picker></el-col>
                            <el-col :span="8"><el-date-picker v-model="state.date1" type="year" class="w100" @change="dateChange"></el-date-picker></el-col>
                        </el-row>
                        <el-row :gutter="20">
                            <el-col :span="16"><q-date-picker v-model="state.date2" type="daterange" @change="dateChange"></q-date-picker></el-col>
                            <el-col :span="8"><q-date-picker v-model="state.date" type="month" @change="dateChange"></q-date-picker></el-col>
                        </el-row>
                </el-card>
            </el-space>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="testOther">
	import { computed, reactive, ref } from 'vue';
    import { getCardMode } from '/@/utils/common';
    import { getUserList } from '/@/api/system/user';
    import { FormInstance } from 'element-plus';
    import { storeToRefs } from 'pinia';
    import { useThemeConfig } from '/@/stores/themeConfig';
    import { EditPen, Avatar, Promotion } from '@element-plus/icons-vue';

    const queryRef = ref();
    const selectValue = ref('');
    const treeSelectValue = ref('');
    const inputValue1 = ref(0);
    const inputValue2 = ref('0');
    const { themeConfig } = storeToRefs(useThemeConfig());
    const state = reactive({
        total: 0,
        loading: false,
        tableData: [],
        date1: '',
        date2: '',
        param: {
            pageNum: 1,
            pageSize: 10,
            keyWords: '',
        },
        options: [
            { label:'启用', value:'Y' },
            { label:'禁用', value:'N' },
        ],
        treeOptions: [
            {
                value: 'qt',
                label: 'QT(C++)',
                children: [
                  { value: 'ctp', label: 'CTP 模拟测试程序' },
                  { value: 'browser', label: 'Q-Browser浏览器' },
                ]
            },
            {
                value: 'python',
                label: 'python',
                children: [
                    { value: 'face', label: '人脸识别服务' },
                    { value: 'target', label: '目标识别服务' },
                    { value: 'ocr', label: 'OCR服务' },
                ]
            },
            {
                value: 'vue',
                label: 'Vue3',
                children: [
                    { value: 'qui', label: 'qui-master 后台管理系统模板' },
                ]
            },
        ],
        lightText: '',
    });

    const getThemeConfig = computed(() => {
        return themeConfig.value;
    });

    // 查询数据
    const getTableData = () => {
    	state.loading = true;
        getUserList(state.param).then((res: any) => {
            state.tableData = res.data.userList ?? [];
            state.total = res.data.total;
        });
        setTimeout(() => {
        	state.loading = false;
        }, 500);
    };

    // 重置按钮操作
    const resetQuery = (formEl: FormInstance | undefined) => {
        if (!formEl) return;
        formEl.resetFields();
        getTableData();
    };

    // 分页改变时回调
    const onTablePageChange = (page: TablePageType) => {
        state.param.pageNum = page.pageNum;
        state.param.pageSize = page.pageSize;
        getTableData();
    };

    const change = (val: any) => {
        console.log("q-select-table:change", val);
    };

    const dateChange = () => {
        console.log("date", state.date1, state.date2);
    };

</script>

<style scoped lang="scss">
    .other-style {
        padding: 0 15px;
        &-table {
            padding: 0 15px;
        }
        .el-card {
            width: 300px;
            height: 150px;
            min-height: 120px;
        }

        .weather-small {
            padding: 20px 80px 20px 40px;
        }
        .triangle-card {
            display: flex;
            justify-content: space-between;
        }
    }
</style>