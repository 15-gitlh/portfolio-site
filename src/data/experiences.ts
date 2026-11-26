export const experienceDirections = [
  '英语家教',
  '教育教学实践',
  'AI产品开发',
  '创新创业实践',
  '兼职经历',
  '社会实践',
  '志愿服务',
  '团队协作',
]

export const experienceIntro = {
  headline: '在实践中探索，在行动中成长。',
  description: '不断突破专业边界，在多元化的商业实践中积累经验，构建综合能力。',
}

export interface Experience {
  name: string
  organization?: string
  organizationLabel?: string
  track: string
  focus: string
  description: string
  start: string
  end: string
  role: string
  work: string
  contribution: string
  result: string
  images: string[]
  url: string
}

const pendingDetails = {
  start: '',
  end: '',
  role: '',
  work: '',
  contribution: '',
  result: '',
  images: [],
  url: '',
}

export const experiences: Experience[] = [
  {
    ...pendingDetails,
    name: '数码产品销售',
    organization: '成都星辰科技有限公司',
    track: 'SALES',
    focus: '商业洞察与销售能力',
    description: '从用户需求出发介绍数码产品，沟通产品价值并推进销售。',
  },
  {
    ...pendingDetails,
    name: '演唱会票务员',
    organization: '日落演出团队',
    organizationLabel: '所在团队',
    track: 'OPERATIONS',
    focus: '活动运营与执行能力',
    description: '在日落演出团队参与大型演唱会的票务工作，与团队协作执行票务安排。',
  },
  {
    ...pendingDetails,
    name: '家教中介',
    organization: '风信子家教中心',
    track: 'BUSINESS',
    focus: '资源整合与创业思维',
    description: '参与家教中介服务，对接家教需求并匹配教育资源。',
  },
]
