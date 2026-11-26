import { Aperture, Fingerprint, Layers3, ScanLine } from 'lucide-react'
import { projects } from './projects'

export const portfolioEnabled = false

export const designRoles = ['视觉设计师', 'AI 设计师', '品牌设计师']

const selection = [
  { slug: 'jiangcheng-lingxi', title: '江城灵犀', label: 'AI 产品 · 交互设计' },
  { slug: 'dream-of-tang', title: '梦回大唐', label: 'AI 影像 · 视觉叙事' },
  { slug: 'liangxiaoxin', title: '量小新', label: '校园问答 · AI 智能体' },
  { slug: 'focus-cottage', title: '专注小屋', label: '教育工具 · 产品设计' },
]

export const designProjects = selection.flatMap(({ slug, title, label }) => {
  const project = projects.find((item) => item.slug === slug)
  return project?.cover ? [{ project, title, label }] : []
})

export const designMetrics = [
  { label: '作品档案', value: projects.length },
  { label: '作品方向', value: new Set(projects.map(({ category }) => category)).size },
  { label: '精选作品', value: designProjects.length },
]

export const designCapabilities = [
  {
    icon: Aperture,
    title: '视觉叙事',
    english: 'Visual Direction',
    description: '用构图、色彩和镜头组织信息，让画面传达场景与情绪。实践涵盖 AI 短片与演示设计。',
  },
  {
    icon: ScanLine,
    title: 'AI 产品与交互',
    english: 'AI Product Design',
    description: '从真实场景出发，梳理用户需求、交互路径和知识结构，做出可使用的工具与智能体。',
  },
  {
    icon: Fingerprint,
    title: '品牌表达',
    english: 'Brand Design',
    description: '把项目的定位转化为清晰的命名、视觉语言和内容表达，让界面与对外介绍保持一致。',
  },
  {
    icon: Layers3,
    title: '教育场景洞察',
    english: 'Learning Experience',
    description: '从家教中的学习反馈提炼需求，围绕词汇跟读、作业安排和知识导航设计具体交互。',
  },
]
