import {
  SKY_BRIGHTNESS_DAWN_DUSK,
  SKY_BRIGHTNESS_DAY,
  SKY_BRIGHTNESS_NIGHT,
} from '@/components/sections/hero/scene/sceneConstants'

const SKY_TIME_ZONE = 'America/New_York'
const NIGHT_END_HOUR = 5
const DAWN_END_HOUR = 7
const DUSK_START_HOUR = 19
const NIGHT_START_HOUR = 21
const HOURS_PER_DAY = 24

const getLocalHour = (date: Date): number => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SKY_TIME_ZONE,
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date)
  const hourPart = parts.find((part) => part.type === 'hour')

  return hourPart ? Number(hourPart.value) % HOURS_PER_DAY : 0
}

export const getSkyBrightness = (date: Date): number => {
  const hour = getLocalHour(date)

  if (hour >= NIGHT_START_HOUR || hour < NIGHT_END_HOUR) {
    return SKY_BRIGHTNESS_NIGHT
  }

  if (hour < DAWN_END_HOUR || hour >= DUSK_START_HOUR) {
    return SKY_BRIGHTNESS_DAWN_DUSK
  }

  return SKY_BRIGHTNESS_DAY
}
