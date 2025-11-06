import * as echarts from 'echarts';

export const lineOption = {
	title: {
		text: ''
	},
	tooltip: {
		trigger: 'axis'
	},
	legend: {},
	xAxis: {
		type: 'category',
		boundaryGap: false,
		data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
	},
	yAxis: {
		type: 'value',
		axisLabel: {
			formatter: '{value} °C'
		}
	},
	series: [
		{
			name: 'Highest',
			type: 'line',
			data: [10, 11, 13, 11, 12, 12, 9],
			markPoint: {
				data: [
					{ type: 'max', name: 'Max' },
					{ type: 'min', name: 'Min' }
				]
			},
			markLine: {
				data: [{ type: 'average', name: 'Avg' }]
			}
		},
		{
			name: 'Lowest',
			type: 'line',
			data: [1, -2, 2, 5, 3, 2, 0],
			markPoint: {
				data: [{ name: '周最低', value: -2, xAxis: 1, yAxis: -1.5 }]
			},
			markLine: {
				data: [
					{ type: 'average', name: 'Avg' },
					[
						{
							symbol: 'none',
							x: '90%',
							yAxis: 'max'
						},
						{
							symbol: 'circle',
							label: {
								position: 'start',
								formatter: 'Max'
							},
							type: 'max',
							name: '最高点'
						}
					]
				]
			}
		}
	]
};

export const areaOption = {
	title: {
		text: ''
	},
	tooltip: {
		trigger: 'axis',
		axisPointer: {
			type: 'cross',
			label: {
				backgroundColor: '#6a7985'
			}
		}
	},
	legend: {
		data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine']
	},
	grid: {
		left: '3%',
		right: '4%',
		bottom: '3%',
		containLabel: true
	},
	xAxis: [
		{
			type: 'category',
			boundaryGap: false,
			data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
		}
	],
	yAxis: [
		{
			type: 'value'
		}
	],
	series: [
		{
			name: 'Email',
			type: 'line',
			stack: 'Total',
			areaStyle: {},
			emphasis: {
				focus: 'series'
			},
			data: [120, 132, 101, 134, 90, 230, 210]
		},
		{
			name: 'Union Ads',
			type: 'line',
			stack: 'Total',
			areaStyle: {},
			emphasis: {
				focus: 'series'
			},
			data: [220, 182, 191, 234, 290, 330, 310]
		},
		{
			name: 'Video Ads',
			type: 'line',
			stack: 'Total',
			areaStyle: {},
			emphasis: {
				focus: 'series'
			},
			data: [150, 232, 201, 154, 190, 330, 410]
		},
		{
			name: 'Direct',
			type: 'line',
			stack: 'Total',
			areaStyle: {},
			emphasis: {
				focus: 'series'
			},
			data: [320, 332, 301, 334, 390, 330, 320]
		},
		{
			name: 'Search Engine',
			type: 'line',
			stack: 'Total',
			label: {
				show: true,
				position: 'top'
			},
			areaStyle: {},
			emphasis: {
				focus: 'series'
			},
			data: [820, 932, 901, 934, 1290, 1330, 1320]
		}
	]
};

export const barOption = {
	title: {
		text: '',
		subtext: 'Fake Data'
	},
	tooltip: {
		trigger: 'axis'
	},
	legend: {
		data: ['Rainfall', 'Evaporation']
	},
	calculable: true,
	xAxis: [
		{
			type: 'category',
			// prettier-ignore
			data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
		}
	],
	yAxis: [
		{
			type: 'value'
		}
	],
	series: [
		{
			name: 'Rainfall',
			type: 'bar',
			data: [
				2.0, 4.9, 7.0, 23.2, 25.6, 76.7, 135.6, 162.2, 32.6, 20.0, 6.4, 3.3
			],
			markPoint: {
				data: [
					{ type: 'max', name: 'Max' },
					{ type: 'min', name: 'Min' }
				]
			},
			markLine: {
				data: [{ type: 'average', name: 'Avg' }]
			}
		},
		{
			name: 'Evaporation',
			type: 'bar',
			data: [
				2.6, 5.9, 9.0, 26.4, 28.7, 70.7, 175.6, 182.2, 48.7, 18.8, 6.0, 2.3
			],
			markPoint: {
				data: [
					{ name: 'Max', value: 182.2, xAxis: 7, yAxis: 183 },
					{ name: 'Min', value: 2.3, xAxis: 11, yAxis: 3 }
				]
			},
			markLine: {
				data: [{ type: 'average', name: 'Avg' }]
			}
		}
	]
};

export const lineAndBarOption = {
	tooltip: {
		trigger: 'axis',
		axisPointer: {
			type: 'cross',
			crossStyle: {
				color: '#999'
			}
		}
	},
	legend: {
		data: ['Evaporation', 'Precipitation', 'Temperature']
	},
	xAxis: [
		{
			type: 'category',
			data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
			axisPointer: {
				type: 'shadow'
			}
		}
	],
	yAxis: [
		{
			type: 'value',
			name: 'Precipitation',
			min: 0,
			max: 250,
			interval: 50,
			axisLabel: {
				formatter: '{value} ml'
			}
		},
		{
			type: 'value',
			name: 'Temperature',
			min: 0,
			max: 25,
			interval: 5,
			axisLabel: {
				formatter: '{value} °C'
			}
		}
	],
	series: [
		{
			name: 'Evaporation',
			type: 'bar',
			tooltip: {
				valueFormatter: function (value: any) {
					return value as number + ' ml';
				}
			},
			data: [
				2.0, 4.9, 7.0, 23.2, 25.6, 76.7, 135.6, 162.2, 32.6, 20.0, 6.4, 3.3
			]
		},
		{
			name: 'Precipitation',
			type: 'bar',
			tooltip: {
				valueFormatter: function (value: any) {
					return value as number + ' ml';
				}
			},
			data: [
				2.6, 5.9, 9.0, 26.4, 28.7, 70.7, 175.6, 182.2, 48.7, 18.8, 6.0, 2.3
			]
		},
		{
			name: 'Temperature',
			type: 'line',
			yAxisIndex: 1,
			tooltip: {
				valueFormatter: function (value: any) {
					return value as number + ' °C';
				}
			},
			data: [2.0, 2.2, 3.3, 4.5, 6.3, 10.2, 20.3, 23.4, 23.0, 16.5, 12.0, 6.2]
		}
	]
};

export const pieOption = {
	legend: {
		top: 'bottom'
	},
	series: [
		{
			name: 'Nightingale Chart',
			type: 'pie',
			radius: [50, 120],
			center: ['50%', '50%'],
			roseType: 'area',
			itemStyle: {
				borderRadius: 8
			},
			data: [
				{ value: 40, name: 'rose 1' },
				{ value: 38, name: 'rose 2' },
				{ value: 32, name: 'rose 3' },
				{ value: 30, name: 'rose 4' },
				{ value: 28, name: 'rose 5' },
				{ value: 26, name: 'rose 6' },
				{ value: 22, name: 'rose 7' },
				{ value: 18, name: 'rose 8' }
			]
		}
	]
};


export const radarOption = {
	color: ['#67F9D8', '#FFE434', '#56A3F1', '#FF917C'],
	title: {
		text: ''
	},
	legend: {},
	radar: [
		{
			indicator: [
				{ text: 'Indicator1' },
				{ text: 'Indicator2' },
				{ text: 'Indicator3' },
				{ text: 'Indicator4' },
				{ text: 'Indicator5' }
			],
			center: ['25%', '50%'],
			radius: 100,
			startAngle: 90,
			splitNumber: 4,
			shape: 'circle',
			axisName: {
				formatter: '【{value}】',
				color: '#428BD4'
			},
			splitArea: {
				areaStyle: {
					color: ['#77EADF', '#26C3BE', '#64AFE9', '#428BD4'],
					shadowColor: 'rgba(0, 0, 0, 0.2)',
					shadowBlur: 10
				}
			},
			axisLine: {
				lineStyle: {
					color: 'rgba(211, 253, 250, 0.8)'
				}
			},
			splitLine: {
				lineStyle: {
					color: 'rgba(211, 253, 250, 0.8)'
				}
			}
		},
		{
			indicator: [
				{ text: 'Indicator1', max: 150 },
				{ text: 'Indicator2', max: 150 },
				{ text: 'Indicator3', max: 150 },
				{ text: 'Indicator4', max: 120 },
				{ text: 'Indicator5', max: 108 },
				{ text: 'Indicator6', max: 72 }
			],
			center: ['75%', '50%'],
			radius: 100,
			axisName: {
				color: '#fff',
				backgroundColor: '#666',
				borderRadius: 3,
				padding: [3, 5]
			}
		}
	],
	series: [
		{
			type: 'radar',
			emphasis: {
				lineStyle: {
					width: 4
				}
			},
			data: [
				{
					value: [100, 8, 0.4, -80, 2000],
					name: 'Data A'
				},
				{
					value: [60, 5, 0.3, -100, 1500],
					name: 'Data B',
					areaStyle: {
						color: 'rgba(255, 228, 52, 0.6)'
					}
				}
			]
		},
		{
			type: 'radar',
			radarIndex: 1,
			data: [
				{
					value: [120, 118, 130, 100, 99, 70],
					name: 'Data C',
					symbol: 'rect',
					symbolSize: 12,
					lineStyle: {
						type: 'dashed'
					},
					label: {
						show: true,
						formatter: function (params: any) {
							return params.value as string;
						}
					}
				},
				{
					value: [100, 93, 50, 90, 70, 60],
					name: 'Data D',
					areaStyle: {
						color: new echarts.graphic.RadialGradient(0.1, 0.6, 1, [
							{
								color: 'rgba(255, 145, 124, 0.1)',
								offset: 0
							},
							{
								color: 'rgba(255, 145, 124, 0.9)',
								offset: 1
							}
						])
					}
				}
			]
		}
	]
};

const gaugeData = [
	{
		value: 20,
		name: 'Good',
		title: {
			offsetCenter: ['-40%', '80%']
		},
		detail: {
			offsetCenter: ['-40%', '95%']
		}
	},
	{
		value: 40,
		name: 'Better',
		title: {
			offsetCenter: ['0%', '80%']
		},
		detail: {
			offsetCenter: ['0%', '95%']
		}
	},
	{
		value: 60,
		name: 'Perfect',
		title: {
			offsetCenter: ['40%', '80%']
		},
		detail: {
			offsetCenter: ['40%', '95%']
		}
	}
];

// @ts-ignore
// @ts-ignore
export const gradeOption = {
	series: [
		{
			type: 'gauge',
			startAngle: 180,
			endAngle: 0,
			min: 0,
			max: 240,
			splitNumber: 6,
			itemStyle: {
				color: '#58D9F9',
				shadowColor: 'rgba(0,138,255,0.45)',
				shadowBlur: 10,
				shadowOffsetX: 2,
				shadowOffsetY: 2
			},
			progress: {
				show: true,
				roundCap: true,
				width: 18
			},
			pointer: {
				icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z',
				length: '75%',
				width: 16,
				offsetCenter: [0, '5%']
			},
			axisLine: {
				roundCap: true,
				lineStyle: {
					width: 18
				}
			},
			axisTick: {
				splitNumber: 2,
				lineStyle: {
					width: 2,
					color: '#999'
				}
			},
			splitLine: {
				length: 12,
				lineStyle: {
					width: 3,
					color: '#999'
				}
			},
			axisLabel: {
				distance: 30,
				color: '#999',
				fontSize: 12
			},
			title: {
				show: false
			},
			detail: {
				backgroundColor: '#fff',
				borderColor: '#999',
				borderWidth: 1,
				width: '100%',
				lineHeight: 40,
				height: 40,
				borderRadius: 8,
				offsetCenter: [0, '65%'],
				valueAnimation: true,
				formatter: function (value:any) {
					return '{value|' + value.toFixed(0) + '}{unit|km/h}';
				},
				rich: {
					value: {
						fontSize: 32,
						fontWeight: 'bolder',
						color: '#777'
					},
					unit: {
						fontSize: 20,
						color: '#999',
						padding: [0, 0, -20, 10]
					}
				}
			},
			data: [
				{
					value: 120
				}
			]
		}
	]
};


export const speedOption2 = {
	series: [
		{
			type: 'gauge',
			axisLine: {
				lineStyle: {
					width: 30,
					color: [
						[0.3, '#67e0e3'],
						[0.7, '#37a2da'],
						[1, '#fd666d']
					]
				}
			},
			pointer: {
				itemStyle: {
					color: 'auto'
				}
			},
			axisTick: {
				distance: -30,
				length: 8,
				lineStyle: {
					color: '#fff',
					width: 2
				}
			},
			splitLine: {
				distance: -30,
				length: 30,
				lineStyle: {
					color: '#fff',
					width: 2
				}
			},
			axisLabel: {
				color: 'inherit',
				distance: 40,
				fontSize: 16
			},
			detail: {
				valueAnimation: true,
				formatter: '{value} km/h',
				color: 'inherit'
			},
			data: [
				{
					value: 70
				}
			]
		}
	]
};

export const funnelOption = {
	title: {
		text: '',
		left: 'left',
		top: 'bottom'
	},
	tooltip: {
		trigger: 'item',
		formatter: '{a} <br/>{b} : {c}%'
	},
	legend: {
		orient: 'vertical',
		left: 'left',
		data: ['Show', 'Click', 'Visit', 'Inquiry', 'Order']
	},

	series: [
		{
			name: 'Funnel',
			type: 'funnel',
			width: '40%',
			height: '45%',
			left: '5%',
			top: '50%',
			data: [
				{ value: 60, name: 'Visit' },
				{ value: 30, name: 'Inquiry' },
				{ value: 10, name: 'Order' },
				{ value: 80, name: 'Click' },
				{ value: 100, name: 'Show' }
			]
		},
		{
			name: 'Pyramid',
			type: 'funnel',
			width: '40%',
			height: '45%',
			left: '5%',
			top: '5%',
			sort: 'ascending',
			data: [
				{ value: 60, name: 'Visit' },
				{ value: 30, name: 'Inquiry' },
				{ value: 10, name: 'Order' },
				{ value: 80, name: 'Click' },
				{ value: 100, name: 'Show' }
			]
		},
		{
			name: 'Funnel',
			type: 'funnel',
			width: '40%',
			height: '45%',
			left: '55%',
			top: '5%',
			label: {
				position: 'left'
			},
			data: [
				{ value: 60, name: 'Visit' },
				{ value: 30, name: 'Inquiry' },
				{ value: 10, name: 'Order' },
				{ value: 80, name: 'Click' },
				{ value: 100, name: 'Show' }
			]
		},
		{
			name: 'Pyramid',
			type: 'funnel',
			width: '40%',
			height: '45%',
			left: '55%',
			top: '50%',
			sort: 'ascending',
			label: {
				position: 'left'
			},
			data: [
				{ value: 60, name: 'Visit' },
				{ value: 30, name: 'Inquiry' },
				{ value: 10, name: 'Order' },
				{ value: 80, name: 'Click' },
				{ value: 100, name: 'Show' }
			]
		}
	]
};

export const speedOption = {
	series: [
		{
			type: 'gauge',
			progress: {
				show: true,
				width: 18
			},
			axisLine: {
				lineStyle: {
					width: 18
				}
			},
			axisTick: {
				show: false
			},
			splitLine: {
				length: 5,
				lineStyle: {
					width: 2,
					color: '#999'
				}
			},
			axisLabel: {
				distance: 25,
				color: '#999',
				fontSize: 12
			},
			anchor: {
				show: true,
				showAbove: true,
				size: 14,
				itemStyle: {
					borderWidth: 10
				}
			},
			title: {
				show: false
			},
			detail: {
				valueAnimation: true,
				fontSize: 48,
				offsetCenter: [0, '70%']
			},
			data: [
				{
					value: 70
				}
			]
		}
	]
};


var nancyData = [
	{
		name: 'Grandpa',
		children: [
			{
				name: 'Uncle Leo',
				value: 15,
				children: [
					{
						name: 'Cousin Jack',
						value: 2
					},
					{
						name: 'Cousin Mary',
						value: 5,
						children: [
							{
								name: 'Jackson',
								value: 2
							}
						]
					},
					{
						name: 'Cousin Ben',
						value: 4
					}
				]
			},
			{
				name: 'Father',
				value: 10,
				children: [
					{
						name: 'Me',
						value: 5
					},
					{
						name: 'Brother Peter',
						value: 1
					}
				]
			}
		]
	},
	{
		name: 'Nancy',
		children: [
			{
				name: 'Uncle Nike',
				children: [
					{
						name: 'Cousin Betty',
						value: 1
					},
					{
						name: 'Cousin Jenny',
						value: 2
					}
				]
			}
		]
	}
];

export const nancyOption = {
	series: {
		type: 'sunburst',
		// emphasis: {
		//     focus: 'ancestor'
		// },
		data: nancyData,
		radius: [0, '100%'],
		label: {
			rotate: 'radial'
		}
	}
};

export const areaOption2 = {
	color: ['#80FFA5', '#00DDFF', '#37A2FF', '#FF0087', '#FFBF00'],
	title: {
		text: 'Gradient Stacked Area Chart'
	},
	tooltip: {
		trigger: 'axis',
		axisPointer: {
			type: 'cross',
			label: {
				backgroundColor: '#6a7985'
			}
		}
	},
	legend: {
		data: ['Line 1', 'Line 2', 'Line 3', 'Line 4', 'Line 5']
	},
	toolbox: {
		feature: {
			saveAsImage: {}
		}
	},
	grid: {
		left: '3%',
		right: '4%',
		bottom: '3%',
		containLabel: true
	},
	xAxis: [
		{
			type: 'category',
			boundaryGap: false,
			data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
		}
	],
	yAxis: [
		{
			type: 'value'
		}
	],
	series: [
		{
			name: 'Line 1',
			type: 'line',
			stack: 'Total',
			smooth: true,
			lineStyle: {
				width: 0
			},
			showSymbol: false,
			areaStyle: {
				opacity: 0.8,
				color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
					{
						offset: 0,
						color: 'rgb(128, 255, 165)'
					},
					{
						offset: 1,
						color: 'rgb(1, 191, 236)'
					}
				])
			},
			emphasis: {
				focus: 'series'
			},
			data: [140, 232, 101, 264, 90, 340, 250]
		},
		{
			name: 'Line 2',
			type: 'line',
			stack: 'Total',
			smooth: true,
			lineStyle: {
				width: 0
			},
			showSymbol: false,
			areaStyle: {
				opacity: 0.8,
				color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
					{
						offset: 0,
						color: 'rgb(0, 221, 255)'
					},
					{
						offset: 1,
						color: 'rgb(77, 119, 255)'
					}
				])
			},
			emphasis: {
				focus: 'series'
			},
			data: [120, 282, 111, 234, 220, 340, 310]
		},
		{
			name: 'Line 3',
			type: 'line',
			stack: 'Total',
			smooth: true,
			lineStyle: {
				width: 0
			},
			showSymbol: false,
			areaStyle: {
				opacity: 0.8,
				color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
					{
						offset: 0,
						color: 'rgb(55, 162, 255)'
					},
					{
						offset: 1,
						color: 'rgb(116, 21, 219)'
					}
				])
			},
			emphasis: {
				focus: 'series'
			},
			data: [320, 132, 201, 334, 190, 130, 220]
		},
		{
			name: 'Line 4',
			type: 'line',
			stack: 'Total',
			smooth: true,
			lineStyle: {
				width: 0
			},
			showSymbol: false,
			areaStyle: {
				opacity: 0.8,
				color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
					{
						offset: 0,
						color: 'rgb(255, 0, 135)'
					},
					{
						offset: 1,
						color: 'rgb(135, 0, 157)'
					}
				])
			},
			emphasis: {
				focus: 'series'
			},
			data: [220, 402, 231, 134, 190, 230, 120]
		},
		{
			name: 'Line 5',
			type: 'line',
			stack: 'Total',
			smooth: true,
			lineStyle: {
				width: 0
			},
			showSymbol: false,
			label: {
				show: true,
				position: 'top'
			},
			areaStyle: {
				opacity: 0.8,
				color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
					{
						offset: 0,
						color: 'rgb(255, 191, 0)'
					},
					{
						offset: 1,
						color: 'rgb(224, 62, 76)'
					}
				])
			},
			emphasis: {
				focus: 'series'
			},
			data: [220, 302, 181, 234, 210, 290, 150]
		}
	]
};


