import { publicAsset } from '../publicAsset'
export interface Social {
  name: string
  avatar: string
  intro: string
  works: { name: string; url: string }[]
  url: string
}
export const socials: Social[] = [
  '微信公众号',
  '小红书',
  'GitHub',
  '视频号',
  'B站',
  '其他平台',
].map((name) => ({ name, avatar: '', intro: '', works: [], url: '' }))

export interface RepresentativeWork {
  title: string
  track: string
  description: string
  video: string
  poster: string
  width: number
  height: number
}

export const representativeWorks: RepresentativeWork[] = [
  {
    title: '羊群效应',
    track: '心理学可视化',
    description: '用动画重现从众实验，解释为什么即使自己有答案，也会跟着多数人做决定。',
    video: publicAsset('/videos/herd-effect.mp4'),
    poster: publicAsset('/images/herd-effect-poster.webp'),
    width: 1080,
    height: 1080,
  },
  {
    title: '大一新生挑战日入一千',
    track: '大学生活与实践 Vlog',
    description: '从晨跑、上课到健身和家教，跟着当天的收入进度，记录一名大一新生的一天。',
    video: publicAsset('/videos/campus-day-vlog.mp4'),
    poster: publicAsset('/images/campus-day-vlog-poster.webp'),
    width: 1920,
    height: 1080,
  },
]
