export interface Article {
  slug: string
  title: string
  category: string
  date: string
  cover: string
  summary: string
  body: string[]
  url: string
}
export const articles: Article[] = []
export const articleTopics = [
  'AI学习心得',
  '技术实践记录',
  '创新创业思考',
  '大学成长感悟',
  '读书笔记',
  '项目复盘',
  '行业观察',
  '个人价值观',
]
