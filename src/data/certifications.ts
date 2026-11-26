interface Certification {
  id: string
  name: string
  issuer: string
  program?: string
  detail?: string
  issuedOn?: string
  validUntil?: string
}

export const certificates: Certification[] = [
  {
    id: 'iflytek-agent',
    name: '智能体工程师认证',
    issuer: '科大讯飞 AI 大学堂',
    issuedOn: '2026-09-01',
    validUntil: '2028-09-01',
  },
  {
    id: 'iflytek-rag',
    name: 'RAG 工程师认证',
    issuer: '科大讯飞 AI 大学堂',
    issuedOn: '2026-09-01',
    validUntil: '2028-09-01',
  },
  {
    id: 'iflytek-fine-tuning',
    name: '微调工程师认证',
    issuer: '科大讯飞 AI 大学堂',
    issuedOn: '2026-09-01',
    validUntil: '2028-09-01',
  },
  {
    id: 'iflytek-prompt',
    name: 'Prompt 工程师认证',
    issuer: '科大讯飞 AI 大学堂',
    issuedOn: '2026-09-01',
    validUntil: '2028-09-01',
  },
  {
    id: 'alibaba-cloud-agent',
    name: '基于百炼平台构建智能体应用',
    issuer: '阿里云',
    program: 'Apsara Clouder 专项技能认证',
    validUntil: '2028-07-18',
  },
  {
    id: 'alibaba-cloud-rag',
    name: 'RAG 应用构建及优化',
    issuer: '阿里云',
    program: 'Apsara Clouder 专项技能认证',
    validUntil: '2028-07-18',
  },
  {
    id: 'alibaba-cloud-content',
    name: '利用大模型提升内容生产能力',
    issuer: '阿里云',
    program: 'Apsara Clouder 专项技能认证',
    validUntil: '2028-07-18',
  },
  {
    id: 'alibaba-cloud-artlab',
    name: '基于 PAI ArtLab 的 AIGC 设计基础',
    issuer: '阿里云',
    program: 'Apsara Clouder 专项技能认证',
    validUntil: '2028-07-18',
  },
  {
    id: 'damo-ai-trainer-junior',
    name: '人工智能训练师证书（初级）',
    issuer: '达摩院 · 机器智能技术事业部',
    program: '达摩院智能客服培训',
    issuedOn: '2026-07-19',
    validUntil: '2027-07-19',
  },
  {
    id: 'datawhale-analysis',
    name: 'AI+数据分析能力认证证书',
    issuer: 'Datawhale · 商汤 · 小浣熊家族',
    issuedOn: '2026-09-03',
  },
  {
    id: 'datawhale-coding',
    name: 'AI+编程能力认证证书',
    issuer: 'Datawhale · 豆包 MarsCode',
    issuedOn: '2026-09-01',
  },
  {
    id: 'damo-ai-trainer-advanced',
    name: '人工智能训练师证书（高级）',
    issuer: '达摩院 · 机器智能技术事业部',
    program: '达摩院智能客服培训',
    issuedOn: '2026-07-19',
    validUntil: '2027-07-19',
  },
  {
    id: 'datawhale-llm',
    name: 'Large Language Model Certificate',
    issuer: 'Datawhale · 趋动云 · HAAI',
    detail: '完成 3 小时训练营并通过 LLM 工程基础考核。',
  },
  {
    id: 'ai4s-python',
    name: 'AI4S Cup · Python 基础能力认证',
    issuer: '北京科学智能研究院 · 北京深势科技有限公司',
    issuedOn: '2026-09-03',
  },
]
