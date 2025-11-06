<!--
 * @Descripttion: 单据通用头
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2024-06-17
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div class="bill-head" :style="{ height: `${height}px`, 'border-bottom': `1px solid ${getColor()}` }">
        <div class="bill-head-top">
            <svg :color="getColor()" viewBox="0 0 1024 1024" width="36" height="36" fill="currentColor">
                <path d="M170.655078 0h682.541534a85.317692 85.317692 0 0 1 85.317692 85.317692v875.188882a38.392961 38.392961 0 0 1-62.921797 29.477262l-9.555582-7.934545a85.317692 85.317692 0 0 0-107.713586-1.194448l-30.330439 24.102248a85.317692 85.317692 0 0 1-98.115346 5.758944l-72.946626-45.218376a85.317692 85.317692 0 0 0-89.967506 0L394.614019 1010.289447a85.317692 85.317692 0 0 1-98.883204-6.356168l-27.685591-22.523871a85.317692 85.317692 0 0 0-107.713586-0.042659l-10.536735 8.574428A39.502091 39.502091 0 0 1 85.337387 959.397444V85.317692a85.317692 85.317692 0 0 1 85.317691-85.317692z m31.994135 173.749479a31.994134 31.994134 0 0 0-31.994135 31.994135v1.151789c0 17.660762 14.333372 31.994134 31.994135 31.994134h277.282498a31.994134 31.994134 0 0 0 31.994134-31.994134v-1.151789a31.994134 31.994134 0 0 0-31.994134-31.994135h-277.282498z m0 173.706821a31.994134 31.994134 0 0 0-31.994135 31.994134v1.151789c0 17.703421 14.333372 31.994134 31.994135 31.994134h362.60019a31.994134 31.994134 0 0 0 31.994134-31.994134v-1.151789a31.994134 31.994134 0 0 0-31.994134-31.994134h-362.60019z"></path>
            </svg>
            <h2>{{ title }}</h2>
            <div class="status-indicator" :class="getClass()">
                <span>{{ getStatusText() }}</span>
            </div>

            <div class="bill-head-control">
                <el-button type="primary" :icon="Check" v-if="status == 10" @click="doSubmit(0)">保存</el-button>
                <el-button type="success" :icon="Check" v-if="status == 20" @click="doSubmit(1)">审批</el-button>
                <el-button type="danger" :icon="Delete" v-if="status == 10 && billid !== ''" @click="doSubmit(2)">删除</el-button>
                <el-button :icon="Refresh" v-if="billid !== ''" @click="doSubmit(3)" >刷新</el-button>
            </div>
        </div>

        <div class="bill-head-context">
            <span>{{ billid }}</span>
            <el-button type="primary" :icon="CopyDocument" v-if="billid !== ''" link @click="doCopyBillID"></el-button>
            <slot name="default"></slot>
        </div>
    </div>
</template>

<script lang="ts">
	import { defineComponent, computed } from 'vue';
	import { Check, Refresh, Delete, CopyDocument } from '@element-plus/icons-vue';
	import { getBillStatus } from '/@/views/components/bill/bill-config';
	import commonFunction from '/@/utils/commonFunction';

	const props = {
		height: {
			type: [Number, String],
			default: 50,
		},
		title: {
			type: String,
			default: "",
		},
		billid: {
			type: String,
			default: "",
		},
		status: {
			type: [Number, String],
			default: 10,
		},
	};

	export default defineComponent({
		name: 'q-bill-head',
		props: props,

		setup(props, { emit }) {

			const { copyText } = commonFunction();

			const getColor = () => {
				let sta = getBillStatus(props.status);
				return sta?.color;
			}
			const getClass = () => {
				let sta = getBillStatus(props.status);
				return "status-indicator-" + sta?.name;
			}
			const getStatusText = () => {
				let sta = getBillStatus(props.status);
				return sta?.caption;
			}

			const doCopyBillID = () => {
				copyText(props.billid).then(() => {})
			}

			const doSubmit = (tag: number) => {
				emit("onSubmit", tag);
			}

			return {
				Check,
				Refresh,
				Delete,
				CopyDocument,
				getColor,
				getClass,
				getStatusText,
				doCopyBillID,
				doSubmit,
			}
		},
	});
</script>

<style scoped lang="scss">
    .bill-head {
        display: flex;
        flex-direction: column;
        padding: 0 15px;
        //box-shadow: 0 5px 5px -2px rgba(0, 0, 0, 0.1);

        &-top {
            width: 100%;
            height: 32px;
            display: flex;
            justify-content: flex-start;
            align-items: center;

            h2 {
                white-space: nowrap;
                display: inline-block;
                padding: 0 5px;
                font-size: 18px;
            }
        }
        &-control {
            width: 100%;
            display: flex;
            justify-content: flex-end;
        }

        &-context {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            padding-left: 36px;
            padding-bottom: 4px;
            height: calc(100% - 30px);

            span {
                color: var(--el-color-primary);
                font-size: 14px;
            }
        }
    }

    .status-indicator {
        width: fit-content;
        height: 24px;
        &-draft { background: var(--bill-color-draft); }
        &-trial { background: var(--bill-color-trial); }
        &-approved { background: var(--bill-color-approved); }
        &-rejected { background: var(--bill-color-rejected); }
        &-voided { background: var(--bill-color-voided); }
        border-radius: 4px;
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
        padding: 0 10px;
        margin-left: 10px;
        span {
            white-space: nowrap;
            display: inline-block;
            max-width: 100%;
        }
    }

    .status-indicator::before {
        content: "";
        position: absolute;
        top: 50%;
        left: -6px;
        transform: translateY(-50%);
        border-style: solid;
        border-width: 10px 10px 10px 0;
    }

    .status-indicator-draft::before { border-color: transparent var(--bill-color-draft) transparent transparent; }
    .status-indicator-trial::before { border-color: transparent var(--bill-color-trial) transparent transparent; }
    .status-indicator-approved::before { border-color: transparent var(--bill-color-approved) transparent transparent; }
    .status-indicator-rejected::before { border-color: transparent var(--bill-color-rejected) transparent transparent; }
    .status-indicator-voided::before { border-color: transparent var(--bill-color-voided) transparent transparent; }

</style>