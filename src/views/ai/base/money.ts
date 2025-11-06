export const CurrencyDict = [
  {
    "code": "US",
    "en": "United States of America (USA)",
    "cn": "美国",
    "currency_code": "USD",
    "currency_cn": "美元",
    "currency_en": "US Dollar",
    "symbol": "$",
    "symbol_native": "$"
  },
  {
    "code": "EU",
    "en": "European Union",
    "cn": "欧盟",
    "currency_code": "EUR",
    "currency_cn": "欧元",
    "currency_en": "Euro",
    "symbol": "€",
    "symbol_native": "€"
  },
  {
    "code": "GB",
    "en": "Great Britain (United Kingdom; England)",
    "cn": "英国",
    "currency_code": "GBP",
    "currency_cn": "英镑",
    "currency_en": "British Pound Sterling",
    "symbol": "£",
    "symbol_native": "£"
  },
  {
    "code": "JP",
    "en": "Japan",
    "cn": "日本",
    "currency_code": "JPY",
    "currency_cn": "日元",
    "currency_en": "Japanese Yen",
    "symbol": "¥",
    "symbol_native": "￥"
  },
  {
    "code": "HK",
    "en": "Hong Kong",
    "cn": "香港",
    "currency_code": "HKD",
    "currency_cn": "港元",
    "currency_en": "Hong Kong Dollar",
    "symbol": "HK$",
    "symbol_native": "$"
  },
  {
    "code": "KR",
    "en": "South Korea",
    "cn": "韩国",
    "currency_code": "KRW",
    "currency_cn": "韩元",
    "currency_en": "South Korean Won",
    "symbol": "₩",
    "symbol_native": "₩"
  },
  {
    "code": "TH",
    "en": "Thailand",
    "cn": "泰国",
    "currency_code": "THB",
    "currency_cn": "泰铢",
    "symbol": "฿",
    "symbol_native": "฿"
  },
]

export function getCurrencySign(currency: string) {
  for(const k in CurrencyDict){
    if(CurrencyDict[k]['currency_code'] === currency) {
        return CurrencyDict[k]['symbol'];
    }
  }
}

export function getCurrencyName(currency: string) {
  for(const k in CurrencyDict){
    if(CurrencyDict[k]['currency_code'] === currency) {
      return CurrencyDict[k]['currency_cn'] + currency;
    }
  }
}