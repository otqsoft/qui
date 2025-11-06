export const BillStatusData = [
	{
		value: 10,
		caption: "草拟",
		color: "var(--bill-color-draft)",
		name: 'draft',
	},
	{
		value: 20,
		caption: "待审核",
		color: "var(--bill-color-trial)",
		name: 'trial',
	},
	{
		value: 30,
		caption: "已审核",
		color: "var(--bill-color-approved)",
		name: 'approved',
	},
	{
		value: 40,
		caption: "已驳回",
		color: "var(--bill-color-rejected)",
		name: 'rejected',
	},
	{
		value: 50,
		caption: "已作废",
		color: "var(--bill-color-voided)",
		name: 'voided',
	},
]

export function getBillStatus(v: Number|String) {
	return BillStatusData.find((item: any) => item.value == v);
}