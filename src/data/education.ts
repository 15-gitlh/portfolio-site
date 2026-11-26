import { profile } from './profile'
export interface Education {
  school: string
  level: string
  faculty: string
  major: string
  location: string
  start: string
  end: string
  photo: string
  logo: string
  courses: string[]
  achievements: string[]
  activities: string[]
  directions: string[]
  selfStudy: string[]
}
const empty = {
  start: '',
  end: '',
  photo: '',
  logo: '',
  courses: [],
  achievements: [],
  activities: [],
  directions: [],
  selfStudy: [],
}
export const education: Education[] = [
  {
    ...empty,
    school: '福建省永定第一中学',
    level: '高中教育',
    faculty: '',
    major: '',
    location: '福建',
    achievements: ['初中通过强基杯选拔保送至高中'],
  },
  {
    ...empty,
    school: profile.university,
    level: profile.degree + ' · ' + profile.grade,
    faculty: '',
    major: profile.major,
    location: profile.city,
  },
]
