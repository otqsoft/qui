import { Ref } from 'vue';

/**
 * 用于过滤unicode版本过高的emoji无法显示在某些地方
 * @param version 指定版本以上的emoji不渲染 默认是13
 */
export const emojiFilter = (version = 13, emojiList: any) => {
	return emojiList.filter((emoji:any) => {
		if (emoji.unicode_version) return !(Number.parseInt(emoji.unicode_version) > version)
		else return true
	})
}
/**
 * 用于将数据过滤成所需
 * @param newData 需要过滤的emojijson newData
 * @param options 翻译的obj选项
 * @param unicodeVersion unicode版本 默认11
 * @param disableGroup 需要禁用的选项
 * @returns 返回一个 ObjectItem
 */
export const filterData = (
	data: any,
	options: any = {},
	unicodeVersion = 11,
	disableGroup: any = [],
	customTab: any = {}
) => {
	const temp : any = {}
	//假如有自定义的tab
	const newData = { ...data, ...customTab }
	//对所有名字进行翻译
	for (const key in newData) {
		// eslint-disable-next-line no-prototype-builtins
		if (options.hasOwnProperty(key)) {
			temp[options[key]] = newData[key]
		} else {
			temp[key] = newData[key]
		}
	}
	//禁用不需要的group
	for (const key of disableGroup) {
		// eslint-disable-next-line no-prototype-builtins
		if (temp.hasOwnProperty(key)) delete temp[key]
	}
	//筛选过高版本的unicode的emoji
	for (const key in temp) {
		temp[key] = emojiFilter(unicodeVersion, temp[key])
	}
	return temp
}

/**
 * 用与保存emoji到本地
 * @param recentData 最近使用的数据
 * @param currentEmoji 当前选择的emoji
 */
export const saveToLocal = (recentData: Ref<any>, currentEmoji: any) => {
	if (!recentData.value) {
		setItem('emoji-recent', { recent: [currentEmoji] })
	} else {
		if (recentData.value['recent'].length < 50) {
			const index = recentData.value['recent'].findIndex((item: any) => {
				return item.emoji === currentEmoji.emoji
			})
			if (index === -1) {
				recentData.value['recent'].unshift(currentEmoji)
			} else {
				recentData.value['recent'].splice(index, 1)
				recentData.value['recent'].unshift(currentEmoji)
			}
		} else {
			//大于50的情况
			recentData.value['recent'].unshift(currentEmoji)
			recentData.value['recent'].pop()
		}
		setItem('emoji-recent', recentData.value)
	}
}

export const setItem = (key: string, item: any): void => {
	if (typeof item === 'object') {
		localStorage.setItem(key, JSON.stringify(item))
	} else if (typeof item === 'string') {
		try {
			localStorage.setItem(key, item)
		} catch (error) {
			throw new Error('item is not a object')
		}
	}
}

export const getItem = (key: string): any => {
	try {
		const item = localStorage.getItem(key)
		if (item === null) {
			return null
		} else {
			return JSON.parse(item)
		}
	} catch (error) {
		return localStorage.getItem(key)
	}
}

export const removeItem = (key: string): void => {
	localStorage.removeItem(key)
}