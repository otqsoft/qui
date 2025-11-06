const CONFIG = {
	//标题
	APP_NAME: import.meta.env.VITE_APP_TITLE,

	//版本号
	APP_VER: "2.0.0",

	//内核版本号
	CORE_VER: "2.0.0",

	//API接口地址
	API_URL: import.meta.env.VITE_API_URL + ':' + import.meta.env.VITE_API_PORT + "/", // process.env.NODE_ENV === 'development' && process.env.VITE_APP_PROXY === 'true' ? "/api" : process.env.VITE_API_URL,

	VITE_URL: import.meta.env.VITE_API_URL + ':' + import.meta.env.VITE_PORT + "/",

	//AI服务接口 基础服务/烟雾、火焰识别服务/人物识别服务/目标识别服务/OCR识别服务/人脸识别服务/转发中间件/数据库中间件
	// AI_URL_BASE: import.meta.env.VITE_API_URL + ":8001/api",
	// AI_URL_FIRE: import.meta.env.VITE_API_URL + ":8002/api",
	// AI_URL_POSE: import.meta.env.VITE_API_URL + ":8003/api",
	// AI_URL_TARGET: import.meta.env.VITE_API_URL + ":8004/api",
	// AI_URL_OCR: import.meta.env.VITE_API_URL + ":8005/api",
	// AI_URL_FACE: import.meta.env.VITE_API_URL + ":8006/api",
	// AI_URL_SAFE: import.meta.env.VITE_API_URL + ":8007/api",
	// AI_URL_SCORE: import.meta.env.VITE_API_URL + ":8008/api",
	// AI_URL_MTI: import.meta.env.VITE_API_URL + ":8000/api",
	// AI_URL_DBMTI: import.meta.env.VITE_API_URL + ":9000/api",

	FILE_URL: import.meta.env.VITE_API_URL + ":9999/file",
	MOCK_URL: import.meta.env.VITE_API_URL + ":9997/mock",

	WEBSOCKET_URL: "ws://" + getAddress(import.meta.env.VITE_API_URL) + ":9998/websocket",

	//请求超时
	TIMEOUT: 20000,

	//TokenName
	TOKEN_NAME: "Authorization",

	//Token前缀，注意最后有个空格，如不需要需设置空字符串
	TOKEN_PREFIX: "Bearer ",

	//默认每个显示记录数
	DEF_PAGE_SIZE: 20,
}

function getAddress(str: string): string | null {
	const regex = /(https?:\/\/)?([\d.]+|localhost)/;
	const match = str.match(regex);
	return match ? match[2] : null;
}

export default CONFIG;