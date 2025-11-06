import request from '/@/utils/request';

/**
 * AI 服务接口
 *
 * 根据params中的 kind 分类查询不同数据
 *
 * 具体参数说明详见协议文档
 */

export function getAIData(params: object){
	return request({
		url: '/ai_base',
		method: 'post',
		data: params,
	});
}


export function getAIOcrData(params: object){
	return request({
		url: '/ai_ocr',
		method: 'post',
		data: params,
	});
}

export function getAIPoseData(params: object){
	return request({
		url: '/ai_pose',
		method: 'post',
		data: params,
	});
}

export function getAIFaceData(params: object){
	return request({
		url: '/ai_face',
		method: 'post',
		data: params,
	});
}

export function getAITargetData(params: object){
	return request({
		url: '/ai_target',
		method: 'post',
		data: params,
	});
}

export function getAIFireData(params: object){
	return request({
		url: '/ai_fire',
		method: 'post',
		data: params,
	});
}

export function getAIScoreData(params: object) {
	return request({
		url: '/ai_score',
		method: 'post',
		data: params,
	})
}

export function getAISafeData(params: object) {
	return request({
		url: '/ai_safe',
		method: 'post',
		data: params,
	})
}

export function getAIMTIData(params: object){
	return request({
		url: '/ai_mti',
		method: 'post',
		data: params,
	});
}

export function getAIDBMTIData(params: object){
	return request({
		url: '/ai_dbmti',
		method: 'post',
		data: params,
	});
}


/**
 * AI 文件上传接口 (Python写的一个文件服务器，根据不同文件服务器类型可再作调整)
 *
 * file = 待上传的文件
 * path = 文件保存位置
 * filename = 文件名
 *
 * 具体参数说明详见协议文档
 */

export function uplaodFile(file: File, path: string, filename: string){

	var data = new FormData();
	data.append('file', file);
	data.append('filename', filename);
	data.append('path', path);

	return request({
		url: '/file/upload',
		method: 'post',
		data: data,
	});
}

