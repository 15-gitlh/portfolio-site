import { education } from './education'
export const journeySummary = '从福建到杭州'
export const journey: {
  title: string
  category: string
  date: string
  note: string
}[] = education.map((e) => ({
  title: e.school,
  category: e.level,
  date: '',
  note: e.major,
}))
