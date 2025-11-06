import request from '/@/utils/request';
/**
 * Mock 服务接口
 * 具体参数说明详见协议文档
 */

export function getMockData(params: object){
	return request({
		url: '/mock',
		method: 'post',
		data: params,
	});
}