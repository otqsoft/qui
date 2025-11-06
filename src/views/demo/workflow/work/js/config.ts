// jsplumb 默认配置
export const jsplumbDefaults = {
	// 多个锚点 [源锚点，目标锚点]
	Anchors: [
		'Top',
		'TopCenter',
		'TopRight',
		'TopLeft',
		'Right',
		'RightMiddle',
		'Bottom',
		'BottomCenter',
		'BottomRight',
		'BottomLeft',
		'Left',
		'LeftMiddle',
	],
	// 连线的容器id
	Container: 'workflow-main',
	// 每个节点可建立多个连接
	MaxConnections: 1,
	// 设置链接线的形状，如直线或者曲线之类的。anchor可以去设置锚点的位置。可选值"<Bezier|Flowchart|StateMachine|Straight>"
	Connector: ['Bezier', { Straight: 100, stub: 1 }],
	// 节点是否可以用鼠标拖动使其断开，默认为true。即用鼠标链接上的连线，也可以使用鼠标拖动让其断开。设置成false，可以让其拖动也不会自动断开
	ConnectionsDetachable: false,
	// 删除线的时候节点不删除
	DeleteEndpointsOnDetach: false,
	//  每当添加或以其他方式创建 Endpoint 并且 jsPlumb 尚未给出任何明确的 Endpoint 定义时将使用
	// Endpoint: ['Blank', { Overlays: '' }],
	Endpoint: ["Dot", { radius: 5, cssClass: "yellow" }],
	// 连接中源和目标端点的默认外观
	EndpointStyle: { fill: 'var(--el-color-primary-light-6)', outlineWidth: 1 },
	// jsPlumb 的内部日志记录是否打开
	LogEnabled: false,
	// 连接器的默认外观
	PaintStyle: {
		stroke: 'var(--el-border-color-light)',
		strokeWidth: 1,
		outlineStroke: 'transparent',
		outlineWidth: 2,
	},
	// 用于配置任何可拖动元素的默认选项jsPlumb.draggable
	DragOptions: { cursor: 'pointer', zIndex: 2000 },
	// 添加到连接器和端点的默认叠加层。已弃用：从 4.x 开始，将不支持此功能。并非所有叠加层都可以连接到连接器和端点。
	Overlays: [
		[
			'Arrow',
			{
				width: 8, 				// 箭头尾部的宽度
				length: 8, 				// 从箭头的尾部到头部的距离
				location: 1, 			// 位置，建议使用0～1之间
				direction: 1, 		// 方向，默认值为1（表示向前），可选-1（表示向后）
				foldback: 0.623, 	// 折回，也就是尾翼的角度，默认0.623，当为1时，为正三角
			},
		],
		[
			'Label',
			{
				label: '',
				location: 0.5,
				cssClass: 'aLabel',
			},
		],
	],
	// 默认渲染模式 svg、canvas
	RenderMode: 'svg',
	// 悬停状态下连接的默认外观
	HoverPaintStyle: { stroke: 'var(--el-color-primary)', strokeWidth: 1, cursor: "pointer" },
	// 悬停状态下端点的默认外观
	EndpointHoverStyle: { fill: 'var(--el-color-primary)' },
	// 端点和连接的默认范围。范围提供了对哪些端点可以连接到哪些其他端点的基本控制
	Scope: 'jsPlumb_DefaultScope',
};

// 整个节点作为source或者target
export const jsplumbMakeSource = {
	// 设置可以拖拽的类名，只要鼠标移动到该类名上的DOM，就可以拖拽连线
	filter: '.workflow-icon-drag',
	filterExclude: false,
	anchor: 'Continuous',
	// 是否允许自己连接自己
	allowLoopback: false,
	//最大连接数（-1表示不限制）
	maxConnections: -1,
};

// 整个节点作为source或者target
export const jsplumbMakeTarget = {
	filter: '.workflow-icon-drag',
	filterExclude: true,
	// 是否允许自己连接自己
	anchor: 'Continuous',
	allowLoopback: false,
	dropOptions: { hoverClass: 'ef-drop-hover' },
};

// 连线参数
export const jsplumbConnect = {
	isSource: true,
	isTarget: true,
	// 动态锚点、提供了4个方向 Continuous、AutoDefault
	anchor: 'AutoDefault',
	maxConnections: -1,
};
