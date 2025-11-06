export const mapName = "china";
export var geoCoordMap = {} as any;

var max = 480,min = 9; 
var maxSize4Pin = 100,minSize4Pin = 20;

export const mapData = [
    { name: "北京", value: 177 },
    { name: "天津", value: 42 },
    { name: "河北", value: 102 },
    { name: "山西", value: 81 },
    { name: "内蒙古", value: 47 },
    { name: "辽宁", value: 67 },
    { name: "吉林", value: 82 },
    { name: "黑龙江", value: 66 },
    { name: "上海", value: 24 },
    { name: "江苏", value: 92 },
    { name: "浙江", value: 114 },
    { name: "安徽", value: 109 },
    { name: "福建", value: 116 },
    { name: "江西", value: 91 },
    { name: "山东", value: 119 },
    { name: "河南", value: 137 },
    { name: "湖北", value: 116 },
    { name: "湖南", value: 114 },
    { name: "重庆", value: 91 },
    { name: "四川", value: 125 },
    { name: "贵州", value: 62 },
    { name: "云南", value: 83 },
    { name: "西藏", value: 9 },
    { name: "陕西", value: 80 },
    { name: "甘肃", value: 56 },
    { name: "青海", value: 10 },
    { name: "宁夏", value: 18 },
    { name: "新疆", value: 67 },
    { name: "广东", value: 123 },
    { name: "广西", value: 59 },
    { name: "海南", value: 14 }
]

export const toolTipData = [
    {
        name: "北京",
        value: [{ name: "文科", value: 95 }, { name: "理科", value: 82 }]
    },
    {
        name: "天津",
        value: [{ name: "文科", value: 22 }, { name: "理科", value: 20 }]
    },
    {
        name: "河北",
        value: [{ name: "文科", value: 60 }, { name: "理科", value: 42 }]
    },
    {
        name: "山西",
        value: [{ name: "文科", value: 40 }, { name: "理科", value: 41 }]
    },
    {
        name: "内蒙古",
        value: [{ name: "文科", value: 23 }, { name: "理科", value: 24 }]
    },
    {
        name: "辽宁",
        value: [{ name: "文科", value: 39 }, { name: "理科", value: 28 }]
    },
    {
        name: "吉林",
        value: [{ name: "文科", value: 41 }, { name: "理科", value: 41 }]
    },
    {
        name: "黑龙江",
        value: [{ name: "文科", value: 35 }, { name: "理科", value: 31 }]
    },
    {
        name: "上海",
        value: [{ name: "文科", value: 12 }, { name: "理科", value: 12 }]
    },
    {
        name: "江苏",
        value: [{ name: "文科", value: 47 }, { name: "理科", value: 45 }]
    },
    {
        name: "浙江",
        value: [{ name: "文科", value: 57 }, { name: "理科", value: 57 }]
    },
    {
        name: "安徽",
        value: [{ name: "文科", value: 57 }, { name: "理科", value: 52 }]
    },
    {
        name: "福建",
        value: [{ name: "文科", value: 59 }, { name: "理科", value: 57 }]
    },
    {
        name: "江西",
        value: [{ name: "文科", value: 49 }, { name: "理科", value: 42 }]
    },
    {
        name: "山东",
        value: [{ name: "文科", value: 67 }, { name: "理科", value: 52 }]
    },
    {
        name: "河南",
        value: [{ name: "文科", value: 69 }, { name: "理科", value: 68 }]
    },
    {
        name: "湖北",
        value: [{ name: "文科", value: 60 }, { name: "理科", value: 56 }]
    },
    {
        name: "湖南",
        value: [{ name: "文科", value: 62 }, { name: "理科", value: 52 }]
    },
    {
        name: "重庆",
        value: [{ name: "文科", value: 47 }, { name: "理科", value: 44 }]
    },
    {
        name: "四川",
        value: [{ name: "文科", value: 65 }, { name: "理科", value: 60 }]
    },
    {
        name: "贵州",
        value: [{ name: "文科", value: 32 }, { name: "理科", value: 30 }]
    },
    {
        name: "云南",
        value: [{ name: "文科", value: 42 }, { name: "理科", value: 41 }]
    },
    {
        name: "西藏",
        value: [{ name: "文科", value: 5 }, { name: "理科", value: 4 }]
    },
    {
        name: "陕西",
        value: [{ name: "文科", value: 38 }, { name: "理科", value: 42 }]
    },
    {
        name: "甘肃",
        value: [{ name: "文科", value: 28 }, { name: "理科", value: 28 }]
    },
    {
        name: "青海",
        value: [{ name: "文科", value: 5 }, { name: "理科", value: 5 }]
    },
    {
        name: "宁夏",
        value: [{ name: "文科", value: 10 }, { name: "理科", value: 8 }]
    },
    {
        name: "新疆",
        value: [{ name: "文科", value: 36 }, { name: "理科", value: 31 }]
    },
    {
        name: "广东",
        value: [{ name: "文科", value: 63 }, { name: "理科", value: 60 }]
    },
    {
        name: "广西",
        value: [{ name: "文科", value: 29 }, { name: "理科", value: 30 }]
    },
    {
        name: "海南",
        value: [{ name: "文科", value: 8 }, { name: "理科", value: 6 }]
    }
];

export var convertData = function(data: any) {
    var res = [];
    for (var i = 0; i < data.length; i++) {
        var geoCoord = geoCoordMap[data[i].name];
        if (geoCoord) {
        res.push({
            name: data[i].name,
            value: geoCoord.concat(data[i].value)
        });
        }
    }
    return res;
};

export var formatterTip = function(params: any) {
    if (typeof params.value[2] == "undefined") {
        var toolTiphtml = "";
        for (var i = 0; i < toolTipData.length; i++) {
            if (params.name == toolTipData[i].name) {
            toolTiphtml += toolTipData[i].name + ":<br>";
            for (var j = 0; j < toolTipData[i].value.length; j++) {
                toolTiphtml +=
                toolTipData[i].value[j].name +
                ":" +
                toolTipData[i].value[j].value +
                "<br>";
            }
            }
        }

        return toolTiphtml;
    } else {
        var toolTiphtml = "";
        for (var i = 0; i < toolTipData.length; i++) {
            if (params.name == toolTipData[i].name) {
            toolTiphtml += toolTipData[i].name + ":<br>";
            for (var j = 0; j < toolTipData[i].value.length; j++) {
                toolTiphtml +=
                toolTipData[i].value[j].name +
                ":" +
                toolTipData[i].value[j].value +
                "<br>";
            }
            }
        }
        return toolTiphtml;
    }
}

export const viewMap = {
    show: false,
    min: 0,
    max: 200,
    left: 400,
    bottom: 200,
    text: ["高", "低"], 
    calculable: false,
    seriesIndex: [1],
    inRange: {
        // color: ['#3B5077', '#031525'] // 蓝黑
        // color: ['#ffc0cb', '#800080'] // 红紫
        // color: ['#3C3B3F', '#605C3C'] // 黑绿
        // color: ['#0f0c29', '#302b63', '#24243e'] // 黑紫黑
        // color: ['#23074d', '#cc5333'] // 紫红
        // color: ["#00467F", "#A5CC82"] // 蓝绿
        color: ['#1488CC', '#2B32B2'] // 浅蓝
        // color: ['#00467F', '#A5CC82'] // 蓝绿
    }
}

export const mapGeo = {
    show: true,
    map: mapName,
    zoom: 1.2,
    label: {
        normal: {
        show: false
        },
        emphasis: {
        show: false
        }
    },
    roam: true,
    itemStyle: {
        normal: {
            areaColor: "#031525",
            borderColor: "#3B5077"
        },
        emphasis: {
            areaColor: "#2B91B7"
        }
    },
    // 隐藏 南海诸岛和台湾
    regions: [
        {
            name: "南海诸岛",
            value: 0,
            itemStyle: {
                normal: {
                    opacity: 0,
                    label: {
                        show: false
                    }
                }
            }
        },
        {
            name: "台湾",
            value: 0,
            itemStyle: {
                normal: {
                    opacity: 0,
                    label: {
                        show: false
                    }
                }
            }
        }
    ]
}
export const mapOptions = {
    tooltip: {
        trigger: "item",
        backgroundColor:'rgba(1,0,78,0.8)',
        borderWidth:'1',
        textStyle:{
            color:'white',
        },
        formatter: formatterTip
    },

    //这个属性控制地图的多彩板块
    visualMap: viewMap,

    geo: mapGeo,

    series: [
        //1）全省的散点
        {
            name: "散点",
            type: "scatter",
            coordinateSystem: "geo",
            data: convertData(mapData),
            symbolSize: function(val: any) {
                return val[2] / 10;
            },
            label: {
                normal: {
                    formatter: "{b}",
                    position: "right",
                    show: true
                },
                emphasis: {
                    show: true
                }
            },
            itemStyle: {
                normal: {
                    color: "#05C3F9"
                }
            }
        },
        // 2）为了与visualMap配对，必须要加上
        {
            type: "map",
            map: mapName,
            geoIndex: 0,
            aspectScale: 0.75,       // 长宽比
            showLegendSymbol: false, // 存在legend时显示
            label: {
                normal: {
                    show: true
                },
                emphasis: {
                    show: false,
                    textStyle: {
                    color: "#fff"
                    }
                }
            },
            roam: true,
            itemStyle: {
                normal: {
                    areaColor: "#031525",
                    borderColor: "#3B5077"
                },
                emphasis: {
                    areaColor: "#2B91B7"
                }
            },
            animation: false,
            data: mapData
        },
        //3）气泡
        {
            name: "点",
            type: "scatter",
            coordinateSystem: "geo",
            symbol: "pin",
            symbolSize: function(val: any) {
                var a = (maxSize4Pin - minSize4Pin) / (max - min);
                var b = minSize4Pin - a * min;
                b = maxSize4Pin - a * max;
                return a * val[2] + b;
            },
            label: {
                normal: {
                    show: true,
                    textStyle: {
                        color: "#fff",
                        fontSize: 9
                    }
                }
            },
            itemStyle: {
                normal: {
                    color: "#F62157" 
                }
            },
            zlevel: 6,
            data: convertData(mapData)
        },
        //4.前五个有效果的光圈
        {
            name: "top5",
            type: "effectScatter",
            coordinateSystem: "geo",
            data: convertData(
                mapData
                .sort(function(a, b) {
                    return b.value - a.value;
                })
                .slice(0, 5)
            ),
            symbolSize: function(val: any) {
                return val[2] / 10;
            },
            showEffectOn: "render",
            rippleEffect: {
                brushType: "stroke"
            },
            hoverAnimation: true,
            label: {
                normal: {
                    formatter: "{b}",
                    position: "right",
                    show: true
                }
            },
            itemStyle: {
                normal: {
                    color: "yellow",
                    shadowBlur: 10,
                    shadowColor: "yellow"
                }
            },
            zlevel: 1
        }
    ]
};
