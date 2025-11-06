import axios from 'axios';

/**
 * AI 文心一言API接口
 * 具体参数说明详见协议文档
 */

const API_KEY = "b0fDBGxEfGRzGGapSNCCDW5n"
const SECRET_KEY = "hgLBeVOtAZEwGys4QLNqWECh61G5Srb5"

export function getAccessToken() {
	return new Promise((resolve, reject) => {
		axios({
			url: 'https://aip.baidubce.com/oauth/2.0/token',
			method: 'POST',
			params: {
				"grant_type": "client_credentials",
				"client_id": API_KEY,
				"client_secret": SECRET_KEY
			}
		}).then(resp => {
			resolve(resp.data.access_token)
		}).catch(err => {
			reject(err)
		})
	})
}

export async function sendMsg(msg: string, token: string = ''){
	var wx_token : any = token
	if(!wx_token || wx_token === ''){
		wx_token = await getAccessToken()
	}
	return axios({
		url: 'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/completions_pro?access_token=' + wx_token,
		method: 'POST',
		data: {
			"messages": [
				{
					"role": "user",
					"content": msg
				}
			]
		},
	});
}

