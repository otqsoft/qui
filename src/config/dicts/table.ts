
/**
 * @Descripttion: table数据字典
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-07-05 11:30
 * @LastEditors:
 * @LastEditTime:
 *
 *	title: 标题，用于导出时的文件名
 *	tableName: 表名，用于缓存自定义表格配置
 *	rowKey: 记录主键key
 *	search: 数据筛选配置，根据配置自动创建过滤条件页面
 *  filter: 数据过滤配置，配置固定过滤条件
 *	columns: table列配置，根据要显示列信息，常用配置说明如下：
 *		key: 字段名，唯一
 *		width: 显示宽度，单位px，未配置时auto
 *		title: 列标题
 *		sortable: 是否排序
 *		fixed: 固定类型 true / left / right, 默认不固定
 *		show: 是否显示
 *	 	filters: 列筛选配置
 *	 	formatter: 数据格式化回调函数
 *	 	align: 对齐方式，left / center / right 默认left
 *	 	dicts: 配置字词, 如: [{text: '启用', value: 1}, {text: '禁用', value: 0}] 根据value值替换成text
 *	 	showOverflowTooltip: 当列宽度不够显示不完整内容时，鼠标经过时是否提示内容
 *
*/

export const formatTest = (val: any) => {
		return val;
};

export const tableDict : any = {
	demo2: {
		title: '测试',
		tableName: 'demoTable',
		rowKey: 'postCode',
		// 过滤条件定义
		search: [
				{ label: '岗位名称', prop: 'postName', placeholder: '请输入岗位名称', required: false, type: 'input' },
				{ label: '岗位编码', prop: 'postCode', placeholder: '请输入岗位编码', required: false, type: 'input' },
				{
					label: '状态',
					prop: 'status',
					placeholder: '请选择',
					required: false,
					type: 'select',
					options: [
						{ label:'启用', value:'1' },
						{ label:'禁用', value:'0' },
					],
				},
			],
		// table 列定义
		columns: [
			{ key: 'postCode', width: '120', title: '岗位编码', sortable: true, fixed: 'left', show: true },
			{ key: 'postName', width: '200', title: '岗位名称', show: true },
			{ key: 'status', width: '200', title: '岗位状态', show: true, align: "center", filters: [{text: '启用', value: 1}, {text: '禁用', value: 0}] },
			{ key: 'postSort', width: '80', title: '排序', show: false },
			{ key: 'remark', width: '260', title: '岗位描述', showOverflowTooltip: true, show: true },
			{ key: 'createdAt', width: '', title: '时间', showOverflowTooltip: true, show: true },
		],
	},

	tableDictManager: {
		title: '表格字典维护',
		rowKey: 'tableName',
		search: [
			{ label: '关键字', prop: 'title', placeholder: '请输入标识或名称', required: false, change: true, clear: true, type: 'input' },
		],
		columns: [
			{ key: 'dictName', width: '240', title: '字典名称', align: "left", show: true, showOverflowTooltip: true },
			{ key: 'tableName', width: '250', title: '表格ID', align: "left", show: true, showOverflowTooltip: true },
			{ key: 'title', width: '200', title: '表格名称', align: "left", show: true, showOverflowTooltip: true },
			{ key: 'rowKey', width: '150', title: '数据主键', align: "left", show: true },
			{ key: 'opt', width: '150', title: '操作', align: "center", fixed: 'right', show: true },
		],
	},

	tableDict: {
		title: '字典管理',
		tableName: 'dictTable',
		rowKey: 'dictId',
		search: [
				{ label: '字典类型', prop: 'dictType', placeholder: '请输入字典类型', required: false, type: 'input' },
				{ label: '字典名称', prop: 'dictName', placeholder: '请输入字典名称', required: false, type: 'input' },
				{
					label: '字典状态',
					prop: 'status',
					placeholder: '请选择',
					required: false,
					type: 'select',
					options: [
						{ label: '启用', value: '1' },
						{ label: '禁用', value: '0' },
					],
				},
			],
		columns: [
			{ key: 'dictId', width: '70', title: '字典ID', fixed: 'left', show: false },
			{ key: 'dictName', width: '200', title: '字典名称', fixed: 'left', show: true, showOverflowTooltip: true, formatter: (row:any) => { return formatTest(row.dictName) } },
			{ key: 'dictType', width: '260', title: '字典类型', show: true },
			{ key: 'status', width: '100', title: '字典状态', align: "center", show: true,
				filters: [{text: '启用', value: 1}, {text: '禁用', value: 0}],
				dicts: [{text: '启用', value: 1, type: 'success'}, {text: '禁用', value: 0, type: 'info'}]
			},
			{ key: 'remark', title: '字典描述', show: true, showOverflowTooltip: true },
			{ key: 'createdAt', width: '180', title: '创建时间', align: "center", show: true },
			{ key: 'opt', width: '150', title: '操作', align: "center", fixed: 'right', show: true },
		],
	},

	tableDictList: {
		title: '字典列表',
		tableName: 'dictTableList',
		rowKey: 'dictCode',
		search: [
				{ label: '字典类型', prop: 'dictType', placeholder: '请输入字典类型', required: true, type: 'input', id: 'dictType' },
				{ label: '字典标签', prop: 'dictLabel', placeholder: '请输入字典标签', required: false, type: 'input' },
				{
					label: '字典状态',
					prop: 'status',
					placeholder: '请选择',
					required: false,
					type: 'select',
					options: [
						{ label: '启用', value: '1' },
						{ label: '禁用', value: '0' },
					],
				},
		],
		columns: [
			{ key: 'dictCode', width: '80', title: '字典编码', fixed: 'left', show: false },
			{ key: 'dictLabel', width: '200', title: '字典标签', fixed: 'left', show: true },
			{ key: 'dictValue', width: '120', title: '字典键值', show: true },
			{ key: 'dictSort', width: '100', title: '字典排序', show: true },
			{ key: 'status', width: '100', title: '字典状态', align: "center", show: true, filters: [{text: '启用', value: 1}, {text: '禁用', value: 0}] },
			{ key: 'createdAt', width: '180', title: '创建时间', align: "center", show: true },
			{ key: 'remark', title: '备注', show: true, showOverflowTooltip: true },
			{ key: 'opt', width: '150', title: '操作', align: "center", fixed: 'right', show: true },
		],
	},

	tableRateDict: {
		title: '汇率列表',
		tableName: 'rateTableList',
		rowKey: 'date',
		columns: [
			{ key: 'date', width: '120', title: '日期', sortable: true, fixed: 'left', show: true },
			{ key: 'CNY', width: '120', title: '人民币CNY(¥)', show: true },
			{ key: 'USD', width: '100', title: '美元USD($)', show: true },
			{ key: 'EUR', width: '100', title: '欧元EUR(€)', show: true },
			{ key: 'GBP', width: '100', title: '英镑GBP(£)', show: true },
			{ key: 'HKD', width: '100', title: '港元HKD($)', show: true },
			{ key: 'KRW', width: '120', title: '韩元KRW(₩)', show: true },
			{ key: 'THB', width: '100', title: '泰铢THB(฿)', show: true },
			{ key: 'JPY', width: '120', title: '日元JPY(￥)', show: true },
			{ key: 'AUD', width: '120', title: '澳元AUD(AU$)', show: true },
			{ key: 'CAD', width: '120', title: '加元CAD(CA$)', show: true },
			{ key: 'RUB', width: '120', title: '卢布RUB(₽.)', show: true },
		],
	},

	tableMockTest: {
		title: 'Mock测试',
		tableName: 'mock-test-data',
		rowKey: 'date',
		columns: [
			{ key: 'date', width: '120', title: '日期', sortable: true, fixed: 'left', show: true },
		],
	},

	tableOperDict: {
		title: '操作日志列表',
		tableName: 'operTableList',
		filter: [
			{
				title: '系统模块',
				isMore: false,
				isShowMore: false,
				prop: 'title',
				children: [
					{ label: '全部', 		value: '', active: true, },
					{ label: '操作日志',  active: false, },
					{ label: '岗位管理',  active: false, },
					{ label: '用户管理',  active: false, },
					{ label: '角色管理',  active: false, },
					{ label: '参数管理',  active: false, },
					{ label: '字典管理',  active: false, },
					{ label: '部门管理',  active: false, },
					{ label: '在线用户',  active: false, },
					{ label: '服务监控',  active: false, },
					{ label: '添加岗位',  active: false, },
					{ label: '添加菜单',  active: false, },
					{ label: '添加角色',  active: false, },
					{ label: '添加部门',  active: false, },
				],
			},
			{
				title: '请求方式',
				isMore: false,
				isShowMore: false,
				prop: 'requestMethod',
				children: [
					{ label: '全部', value: '', active: true, },
					{ label: '读取', value: 'GET', active: false, },
					{ label: '新增', value: 'POST', active: false, },
					{ label: '修改', value: 'PUT', active: false, },
					{ label: '删除', value: 'DELETE', active: false, },
				],
			},
			{
				title: '操作人员',
				isMore: false,
				isShowMore: false,
				prop: 'operName',
				children: [
					{ label: '全部', 		value: '', active: true, },
					{ label: 'admin', 	value: 'admin', active: false, },
					{ label: 'debug', 	value: 'debug', active: false, },
					{ label: 'commmon', value: 'commmon', active: false, },
					{ label: 'guest', 	value: 'guest', active: false, },
				],
			},
		],
	},
}
