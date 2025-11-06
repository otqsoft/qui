import { markRaw } from 'vue';

const resultComps = {} as any

let requireComponent = import.meta.globEager('./*.vue')

const filesKeys = Object.keys(requireComponent).map((item) => {
	return item.replace(/^\.\/(.*)\.\w+$/, '$1')
})

filesKeys.forEach(async(fileName) => {
	let comp = requireComponent[`./${fileName}.vue`]
	resultComps[fileName] = comp.default
})

export default markRaw(resultComps)
