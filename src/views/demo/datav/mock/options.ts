import * as echarts from 'echarts';

// 近30天预警总数
export const optionArea = {
    tooltip: {
        trigger: 'item',
    },
    series: [
        {
            name: '面积模式',
            type: 'pie',
            radius: [10, 60],
            center: ['50%', '50%'],
            roseType: 'area',
            itemStyle: {
                borderRadius: 5,
            },
            data: [
                { name: '天气预警', value: 100 },
                { name: '病虫害预警', value: 50 },
                { name: '任务预警', value: 130 },
                { name: '监测设备预警', value: 62 },
            ],
            label: {
                color: '#c0d1f2',
            },
        },
    ],
};

// 当前设备监测
export const optionDevice = {
    grid: {
        top: 10,
        right: 10,
        bottom: 20,
        left: 30,
    },
    tooltip: {
        trigger: 'axis',
    },
    xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['1月', '2月', '3月', '4月', '5月', '6月'],
        axisLine: {
            lineStyle: {
                color: 'rgba(22, 207, 208, 0.1)',
                width: 1,
            },
        },
        axisTick: {
            show: false,
        },
        axisLabel: {
            interval: 0,
            color: '#c0d1f2',
            textStyle: {
                fontSize: 10,
            },
        },
    },
    yAxis: [
        {
            type: 'value',
            axisLabel: {
                color: '#c0d1f2',
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(22, 207, 208, 0.3)',
                },
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: 'rgba(22, 207, 208, 0.02)',
                },
            },
            nameTextStyle: {
                color: '#16cfd0',
            },
        },
    ],
    series: [
        {
            name: '温度',
            type: 'line',
            smooth: true,
            lineStyle: {
                width: 0,
            },
            areaStyle: {
                opacity: 0.8,
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                        offset: 0,
                        color: 'rgba(128, 255, 165)',
                    },
                    {
                        offset: 1,
                        color: 'rgba(1, 191, 236)',
                    },
                ]),
            },
            emphasis: {
                focus: 'series',
            },
            data: [140, 232, 101, 264, 90, 70],
        },
    ],
};

// 近7天产品追溯扫码统计
export const optionScan = {
    grid: {
        top: 10,
        right: 0,
        bottom: 20,
        left: 30,
    },
    tooltip: {
        trigger: 'axis',
    },
    xAxis: {
        data: ['1月', '2月', '3月', '4月', '5月', '6月'],
        axisLine: {
            lineStyle: {
                color: 'rgba(22, 207, 208, 0.1)',
                width: 1,
            },
        },
        axisTick: {
            show: false,
        },
        axisLabel: {
            color: '#c0d1f2',
        },
    },
    yAxis: [
        {
            type: 'value',
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(22, 207, 208, 0.1)',
                },
            },
            axisLabel: {
                color: '#c0d1f2',
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(22, 207, 208, 0.3)',
                },
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: 'rgba(22, 207, 208, 0.02)',
                },
            },
            nameTextStyle: {
                color: '#16cfd0',
            },
        },
    ],
    series: [
        {
            name: '预购队列',
            type: 'line',
            data: [200, 85, 112, 275, 305, 415],
            itemStyle: {
                color: '#16cfd0',
            },
        },
        {
            name: '最新成交价',
            type: 'line',
            data: [50, 85, 22, 155, 170, 25],
            itemStyle: {
                color: '#febb50',
            },
        },
    ],
};

// 当前任务统计
export const optionTask = {
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow',
        },
    },
    grid: {
        top: 20,
        right: 50,
        bottom: 0,
        left: 80,
    },
    xAxis: [
        {
            splitLine: {
                show: false,
            },
            type: 'value',
            show: false,
        },
    ],
    yAxis: [
        {
            splitLine: {
                show: false,
            },
            axisLine: {
                //y轴
                show: false,
            },
            type: 'category',
            axisTick: {
                show: false,
            },
            inverse: true,
            data: ['施肥任务完成率', '施药任务完成率', '农事任务完成率'],
            axisLabel: {
                color: '#A7D6F4',
                fontSize: 12,
            },
        },
    ],
    series: [
        {
            name: '标准化',
            type: 'bar',
            barWidth: 10, // 柱子宽度
            label: {
                show: true,
                position: 'right', // 位置
                color: '#A7D6F4',
                fontSize: 12,
                distance: 15, // 距离
                formatter: '{c}%', // 这里是数据展示的时候显示的数据
            }, // 柱子上方的数值
            itemStyle: {
                barBorderRadius: [0, 20, 20, 0], // 圆角（左上、右上、右下、左下）

                color: new echarts.graphic.LinearGradient(
                    1,
                    0,
                    0,
                    0,
                    [
                        {
                            offset: 0,
                            color: '#51C5FD',
                        },
                        {
                            offset: 1,
                            color: '#005BB1',
                        },
                    ],
                    false
                ), // 渐变
            },
            data: [75, 100, 60],
        },
    ],
};


// 近7天投入品记录
export const optionInput = {
    grid: {
        top: 10,
        right: 0,
        bottom: 20,
        left: 30,
    },
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow',
        },
    },
    xAxis: {
        data: ['1月', '2月', '3月', '4月', '5月', '6月'],
        axisLine: {
            lineStyle: {
                color: 'rgba(22, 207, 208, 0.5)',
                width: 1,
            },
        },
        axisTick: {
            show: false,
        },
        axisLabel: {
            color: '#c0d1f2',
        },
    },
    yAxis: [
        {
            type: 'value',
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(22, 207, 208, 0.1)',
                },
            },
            axisLabel: {
                color: '#c0d1f2',
            },
            splitLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(22, 207, 208, 0.3)',
                },
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: 'rgba(22, 207, 208, 0.02)',
                },
            },
            nameTextStyle: {
                color: '#16cfd0',
            },
        },
        {
            type: 'value',
            position: 'right',
            axisLine: {
                show: false,
            },
            axisLabel: {
                show: true,
                formatter: '{value}%',
                textStyle: {
                    color: '#16cfd0',
                },
            },
            splitLine: {
                show: false,
            },
            axisTick: {
                show: false,
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: 'rgba(22, 207, 208, 0.02)',
                },
            },
            nameTextStyle: {
                color: '#16cfd0',
            },
        },
    ],
    series: [
        {
            name: '销售水量',
            type: 'line',
            yAxisIndex: 1,
            smooth: true,
            showAllSymbol: true,
            symbol: 'circle',
            itemStyle: {
                color: '#058cff',
            },
            lineStyle: {
                color: '#058cff',
            },
            areaStyle: {
                color: 'rgba(5,140,255, 0.2)',
            },
            data: [4.2, 3.8, 4.8, 3.5, 2.9, 2.8],
        },
        {
            name: '主营业务',
            type: 'bar',
            barWidth: 15,
            itemStyle: {
                normal: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {
                            offset: 0,
                            color: '#00FFE3',
                        },
                        {
                            offset: 1,
                            color: '#4693EC',
                        },
                    ]),
                },
            },
            data: [4.2, 3.8, 4.8, 3.5, 2.9, 2.8],
        },
    ],
};

