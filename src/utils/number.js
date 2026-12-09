// Định dạng số theo Thông tư 200/2014/TT-BTC (vi-VN: dấu . hàng nghìn, dấu , thập phân)

let currentLocale = 'vi-VN'

export function setNumberLocale(locale) {
  currentLocale = locale || 'vi-VN'
}

export function fmtNum(value, { decimals = 0, min = decimals, max = decimals } = {}) {
  if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
    return '—'
  }
  return new Intl.NumberFormat(currentLocale, {
    minimumFractionDigits: min,
    maximumFractionDigits: max,
  }).format(Number(value))
}

export function fmtPct(value, decimals = 0) {
  if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
    return '—'
  }
  return `${fmtNum(value, { decimals })}%`
}
