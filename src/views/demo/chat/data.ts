import { makeText } from '/@/components/qchat/input/emojis'
import sysConfig from '/@/config'

const xbao_head_url = sysConfig.API_URL + 'images/head.jpg'
const lele_head_url = sysConfig.API_URL + 'images/user.jpg'

export const TestChatList : any = [
	{
		nickName: "小宝",
		way: "recv",
		text: "提高前端算力<br/>减少带宽请求和代码执行力上多次优化<br/>并且持续更新中<br/>让前端工作更快乐",
		headUrl: xbao_head_url,
		time: '2023-11-25 16:25:10'
	},
	{
		nickName: "乐乐",
		way: "send",
		text: "欢迎体验Q-UI Master ",
		headUrl: lele_head_url,
		time: '2023-11-25 16:25:10'
	},
	{
		nickName: "小宝",
		way: "recv",
		msgKind: "1",
		imageUrl: sysConfig.API_URL + "images/user.jpg",
		headUrl: xbao_head_url,
		time: '2023-11-25 16:25:12'
	},
	{
		nickName: "乐乐",
		way: "send",
		msgKind: "1",
		imageUrl: sysConfig.API_URL + "images/head.jpg",
		headUrl: lele_head_url,
		time: '2023-11-25 16:25:13'
	},
	{
		nickName: "乐乐",
		way: "send",
		msgKind: "4",
		fileName: "测试文档.doc",
		fileUrl: sysConfig.API_URL + "images/wx.zip",
		headUrl: lele_head_url,
		time: '2023-11-25 16:25:15'
	},
	{
		nickName: "乐乐",
		way: "send",
		status: "1",
		headUrl: lele_head_url,
		time: '2023-11-25 16:25:15'
	},
	{
		nickName: "乐乐",
		way: "send",
		status: "发送失败： websocket未连接",
		headUrl: lele_head_url,
		time: '2023-11-25 16:25:16'
	},
	{
		nickName: "小宝",
		way: "recv",
		msgKind: "0",
		text: makeText("/::P/::P/::P/::P/::P/::P"),
		headUrl: xbao_head_url,
		time: '2023-11-25 16:25:12'
	},
]
