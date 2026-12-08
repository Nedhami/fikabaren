const weekdays = [
    'söndag',
    'måndag',
    'tisdag',
    'onsdag',
    'torsdag',
    'fredag',
    'lördag'
]

export const formatPrice = (value) => `${value.toFixed(2).replace('.', ',')} kr`

export const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('sv-SE', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })

export const fromNow = (iso) => {
    const diffMs = Date.now() - new Date(iso).getTime()
    const mins = Math.round(diffMs / 60000)
    if (mins < 1) return 'nyss'
    if (mins < 60) return `${mins} minuter sedan`
    const hours = Math.round(mins / 60)
    if (hours < 24) return `${hours} timmar sedan`
    const days = Math.round(hours / 24)
    return `${days} dagar sedan`
}

export const today = () => weekdays[new Date().getDay()]

export const isOpenNow = () => {
    const now = new Date()
    const day = now.getDay() // 0=sön … 6=lör
    const isWeekend = day === 0 || day === 6
    const openHour = isWeekend ? 9 : 7
    const closeHour = isWeekend ? 17 : 19
    const minutes = now.getHours() * 60 + now.getMinutes()
    return minutes >= openHour * 60 && minutes < closeHour * 60
}
