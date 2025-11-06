import * as echarts from 'echarts';

export const lineOption = {
	title: {
		text: '汇率'
	},
	tooltip: {
		trigger: 'axis'
	},
	legend: {
		data: ['USD', 'EUR', 'HKD']
	},
	grid: {
		left: '3%',
		right: '4%',
		bottom: '3%',
		containLabel: true
	},
	xAxis: {
		type: 'category',
		boundaryGap: false,
		data: ['2023-07-25', '2023-07-26', '2023-07-27', '2023-07-28', '2023-07-29', '2023-07-30', '2023-07-31']
	},
	yAxis: {
		type: 'value'
	},
	series: [
		{
			name: 'USD',
			type: 'line',
			stack: 'Total',
			data: [120, 132, 101, 134, 90, 230, 210]
		},
		{
			name: 'EUR',
			type: 'line',
			stack: 'Total',
			data: [220, 182, 191, 234, 290, 330, 310]
		},
		{
			name: 'HKD',
			type: 'line',
			stack: 'Total',
			data: [150, 232, 201, 154, 190, 330, 410]
		}
	]
};

