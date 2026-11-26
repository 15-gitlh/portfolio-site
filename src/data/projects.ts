import { publicAsset } from '../publicAsset'
export interface ProjectScreenshot {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface Project {
  slug: string
  name: string
  english: string
  category: string
  featured?: boolean
  cover: string
  coverIsPlaceholder: boolean
  coverMeta?: { alt: string; width: number; height: number }
  summary: string
  cardSummary?: string
  date: string
  status: string
  tech: string[]
  role: string
  work?: { title: string; description: string }[]
  workHeading?: string
  painPoints?: { title: string; description: string }[]
  result: string | string[]
  demo: string
  faq?: string
  github: string
  video: string
  presentation?: 'music' | 'film'
  images: (string | ProjectScreenshot)[]
  background: string
  problem: string
  process: string
  features: string
  implementation: string
  future: string
}
const draft = {
  coverIsPlaceholder: true,
  summary: '',
  date: '',
  status: '',
  tech: [],
  role: '',
  result: '',
  demo: '',
  github: '',
  video: '',
  images: [],
  background: '',
  problem: '',
  process: '',
  features: '',
  implementation: '',
  future: '',
}
export const projects: Project[] = [
  {
    ...draft,
    slug: 'liangxiaoxin',
    featured: true,
    name: '量小新 · 中国计量大学新生问答智能体',
    english: 'Liangxiaoxin',
    category: 'AI 应用',
    cover: publicAsset('/images/liangxiaoxin-cover.webp'),
    coverIsPlaceholder: false,
    coverMeta: {
      alt: '量小新 H5 首页实景，显示校园问答输入框、快捷问题和新生助手标识',
      width: 1728,
      height: 696,
    },
    images: [
      {
        src: publicAsset('/images/liangxiaoxin-faq.webp'),
        alt: '量小新问答库，展示搜索框、迎新服务入口、分类筛选和问题来源状态',
        caption: '量小新问答库 · 搜索、分类与来源标注',
        width: 1600,
        height: 1200,
      },
    ],
    cardSummary: '面向中国计量大学新生的校园问答智能体，用 RAG 提供可追溯来源的迎新回答。',
    summary:
      '面向中国计量大学新生的校园问答智能体。把分散在《学生手册》、学校官网、迎新系统和学长学姐经验中的迎新信息整理为可检索的知识库，通过 RAG 生成带来源的回答，帮助新生找到提问渠道并判断信息可信度。',
    date: '2026.10 – 2026.11',
    status: '演示版已上线',
    role: '独立开发（产品设计 + 前端 + 后端 + 部署）',
    tech: [
      'HTML/CSS/JavaScript',
      'Node.js',
      'Express',
      'Supabase Postgres + pgvector',
      'Qwen Embedding',
      'DeepSeek',
      'Vercel',
      'GitHub Actions',
    ],
    work: [
      {
        title: '知识工程',
        description:
          '独立整理 95 条迎新知识，划分 8 个分类。设计 official / general / pending 三级来源状态，统一来源、更新时间、别名和追问字段。',
      },
      {
        title: 'RAG 后端',
        description:
          '基于 Node.js 和 Express 搭建问答 API。用 Qwen 生成 1024 维问题向量，在 Supabase pgvector 中做相似度检索，再由 DeepSeek 根据检索结果生成回答。',
      },
      {
        title: '可信回答',
        description:
          '答案只引用实际用于生成回答的知识块，返回 citations 和 confidence。置信度低于阈值时标记 handoff: true，引导用户转人工核实。',
      },
      {
        title: '前端体验',
        description:
          '探索 6 套视觉方案，最终落地「AI 辅导员」版 H5。支持文字和语音提问、分类浏览、快捷问题、答案卡片、来源展示、转人工和本地知识库兜底。',
      },
      {
        title: '成本与稳定性',
        description:
          '每 IP 每天最多 50 次请求，相同问题缓存 24 小时，全局限流每分钟 60 次。缓存命中时响应约 2.2 秒，首次约 6.6 秒。',
      },
      {
        title: '部署',
        description:
          '前端通过 GitHub Actions 自动部署到 GitHub Pages，后端部署在 Vercel Serverless，数据库使用 Supabase，绑定自定义 API 域名 agent.liangxiaoxin.top。',
      },
    ],
    result: [
      '整理 95 条知识、8 个分类，95/95 条完成向量化。',
      '15 次端到端稳定性测试全部成功，无 5xx 错误或超时。',
      '首次响应约 2.6–6.6 秒，缓存命中约 2.2 秒。',
      '上线 H5 演示页与问答库页面。',
      '形成可复用的流程，覆盖知识整理、向量入库、RAG 问答、来源标注及成本保护。',
    ],
    demo: 'https://15-gitlh.github.io/liangxiaoxin/',
    faq: 'https://15-gitlh.github.io/liangxiaoxin/faq.html',
    github: 'https://github.com/15-gitlh/liangxiaoxin',
  },
  {
    ...draft,
    slug: 'jiangcheng-lingxi',
    featured: true,
    name: '江城灵犀｜武汉城市 AI 接待与文旅导览平台',
    english: 'Jiangcheng Lingxi',
    category: 'AI 应用',
    cover: publicAsset('/images/jiangcheng-lingxi-cover.webp'),
    coverIsPlaceholder: false,
    coverMeta: {
      alt: '江城灵犀首页展示图，蓝色数字接待员位于左侧对话按钮下方，右侧为武汉夜景',
      width: 2160,
      height: 1350,
    },
    cardSummary:
      '以蓝色 3D 数字人「灵犀」为入口，整合武汉探索、SPU 社区、旅游规划与 SAIG 赛事导览。',
    summary:
      '面向来汉游客和 SAIG 参赛者设计的交互式城市接待网站。平台以蓝色 3D 数字人「灵犀」为统一入口，整合武汉城市介绍、数命 SPU 社区、武汉旅游规划和 SAIG 赛事导览。访客可以用文字或语音了解地标、查询赛场与赛事规则，并按预算、出行天数和兴趣生成可编辑、可导出的武汉路书。',
    status: '本地演示可用',
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'model-viewer',
      'GLB/glTF',
      'FastAPI',
      'Web Speech API',
    ],
    work: [
      {
        title: '3D 数字接待',
        description:
          '依据官方三视图制作灵犀 GLB 模型及待机、欢迎、思考、讲解四套动作，将麦克风提问、资料问答、语音播报与角色动画串联。播报结束后角色自动回到待机。',
      },
      {
        title: '城市与赛事导览',
        description:
          '通过可交互的武汉城市沙盘、地标模型和赛场模型展示城市空间，并结合可追溯的资料检索提供武汉、SPU 社区和 SAIG 赛事问答。',
      },
      {
        title: '可执行的旅行规划',
        description:
          '将用户偏好转成逐日行程，支持景点替换、顺序调整、费用重算、地图查看和路书导出，让访客能把推荐直接用作出行计划。',
      },
    ],
    result:
      '将城市接待、资料导览与旅行规划接入同一站点，访客可从问答切换到相应模块，并编辑和导出武汉路书。',
    images: [
      {
        src: publicAsset('/images/jiangcheng-lingxi-wuhan.webp'),
        alt: '武汉探索模块首页，展示武汉江景、城市地标卡片与美食入口',
        caption: '武汉探索 · 模块首页',
        width: 2160,
        height: 1350,
      },
      {
        src: publicAsset('/images/jiangcheng-lingxi-spu.webp'),
        alt: 'SPU 社区模块首页，展示展厅导览与 SPU 概念介绍',
        caption: 'SPU 社区 · 模块首页',
        width: 2160,
        height: 1350,
      },
      {
        src: publicAsset('/images/jiangcheng-lingxi-travel.webp'),
        alt: '旅游规划模块首页，展示文旅路线推荐、行程定制表单及路线预览',
        caption: '旅游规划 · 模块首页',
        width: 2160,
        height: 1920,
      },
      {
        src: publicAsset('/images/jiangcheng-lingxi-saig.webp'),
        alt: 'SAIG 赛事模块首页，展示赛事导览标题、场地切换入口和页面中的场地沙盘',
        caption: 'SAIG 赛事 · 模块首页',
        width: 2160,
        height: 1620,
      },
      {
        src: publicAsset('/images/jiangcheng-lingxi-agent.webp'),
        alt: '灵犀智能体的实际对话面板，显示推荐问题、文字输入、语音输入和播报控制',
        caption: '灵犀智能体 · 对话与语音操作',
        width: 1063,
        height: 843,
      },
    ],
  },
  {
    ...draft,
    slug: 'ai-english-education',
    name: '英语单词工作台',
    english: 'English Vocabulary Workbench',
    category: '教育实践',
    cover: publicAsset('/images/english-workbench-overview.webp'),
    coverIsPlaceholder: false,
    coverMeta: {
      alt: '英语单词工作台的家长入口总览，展示六个学生工作台与各自的学习功能',
      width: 5056,
      height: 3140,
    },
    images: [
      {
        src: publicAsset('/images/english-workbench-flashcard.webp'),
        alt: '英语单词工作台的单词卡，展示音标、词性、中文释义、双语例句、发音与收藏按钮',
        caption: '单词卡 · 释义、双语例句与发音',
        width: 1264,
        height: 1110,
      },
      {
        src: publicAsset('/images/english-workbench-listening.webp'),
        alt: '听音辨义测验界面，显示三种发音按钮、听写区和四个中文选项',
        caption: '听音辨义 · 听发音选择中文释义',
        width: 1264,
        height: 799,
      },
      {
        src: publicAsset('/images/english-workbench-meaning.webp'),
        alt: '看英选中测验界面，显示英文单词、音标及四个中文选项',
        caption: '看英选中 · 看单词选择中文释义',
        width: 1264,
        height: 763,
      },
    ],
    cardSummary: '面向不同年级与教材的单词背诵工具，提供 6 个独立工作台、朗读闪卡和两种测验。',
    summary:
      '面向不同年级与教材的英语单词背诵工具。按学生拆分为 6 个独立工作台，把单词卡、朗读、收藏和测验放在同一套学习流程里。',
    status: '在线演示（需邀请码）',
    work: [
      {
        title: '独立工作台',
        description:
          '按学生拆成 6 个互相独立的工作台，便于按年级和教材在各自的词组内学习。学习进度自动保存在本机，手机、平板和电脑打开即用。',
      },
      {
        title: '单词卡与朗读',
        description:
          '每张卡片给出音标、词性、释义与中英对照例句，点击即可朗读。支持乱序翻卡、「已掌握 / 不认识」标记和收藏本。',
      },
      {
        title: '两种随堂测验',
        description:
          '学习后可直接进入「听音辨义」或「看英选中」。每题提供 4 个选项，词汇只取自当前词组，作答后即时显示对错及正确率。',
      },
    ],
    result:
      '提供从背词、朗读和收藏到测验反馈的完整学习流程，学习进度可在同一设备上续接。',
    demo: 'https://english-workbench-hub.app.workbuddy.host/?sharecode=KM6HPYEEBA',
  },
  {
    ...draft,
    slug: 'focus-cottage',
    featured: true,
    name: '专注小屋 · 家庭作业陪伴工具',
    english: 'Focus Cottage',
    category: '教育实践',
    cover: publicAsset('/images/focus-cottage-cover-greeting.png'),
    coverIsPlaceholder: false,
    coverMeta: {
      alt: '专注小屋的家长端「今日小屋」，展示学习任务入口、进度和提醒区域',
      width: 1360,
      height: 900,
    },
    summary: '专注小屋是一款面向家长和孩子的学习陪伴工具。家长可以安排作业、查看进度，孩子可以按小任务逐项完成，并记录自己的专注时间。',
    cardSummary: '让家长安排作业，让孩子按小任务逐项完成，并记录专注时间。',
    status: '原型',
    painPoints: [
      {
        title: '作业安排容易遗漏',
        description: '科目、截止时间和具体要求散在口头提醒与聊天记录里，孩子打开页面就需要知道今天该做什么。',
      },
      {
        title: '大任务难以开始',
        description: '“完成数学作业”缺少明确的第一步，拆成可勾选的小任务后，孩子更容易开始，也能看到自己已经完成了多少。',
      },
      {
        title: '进度依赖反复询问',
        description: '家长想知道孩子做到哪一步，孩子又容易被频繁询问打断。共享任务进度和学习记录，让双方都能随时查看。',
      },
    ],
    workHeading: '核心功能',
    work: [
      {
        title: '任务拆分与排期',
        description: '家长创建作业任务，自动生成小任务，也可手动补充，并设置科目、日期、开始时间和预计时长。',
      },
      {
        title: '家长端与孩子端',
        description: '家长在「今日小屋」发起学习、查看任务安排。孩子在学习房间查看清单、逐项勾选并进行专注计时。',
      },
      {
        title: '学习提醒与回顾',
        description: '家长查看学习记录和提醒事件。原型支持浏览器摄像头授权与本地预览，分心提醒通过模拟事件演示。',
      },
    ],
  },
  {
    ...draft,
    slug: 'slow-breath',
    name: '慢慢喘-旅行中的意大利面',
    english: 'Slow Breath',
    category: 'AI 音乐',
    presentation: 'music',
    cover: publicAsset('/images/slow-breath-cover.webp'),
    coverIsPlaceholder: false,
    coverMeta: { alt: '暮色水面上一个人的背影和倒影', width: 352, height: 352 },
    cardSummary: '一首写给疲惫时刻的 AI 歌曲，从晚归的街灯唱到放慢脚步的片刻。',
    summary: '晚归的街灯漫过衣角，平静的微笑里还攒着一天的疲惫。这首 AI 音乐作品把这些细小的感受写进歌里，留给听众三分多钟的喘息时间。像旅行途中坐下来吃一盘意大利面，暂时把行程搁在一边，让情绪慢慢停靠。',
    video: publicAsset('/videos/slow-breath.mp4'),
  },
  {
    ...draft,
    slug: 'dream-of-tang',
    name: '梦回大唐',
    english: 'Dream of Tang',
    category: 'AI 视频',
    presentation: 'film',
    cover: publicAsset('/images/dream-of-tang-cover.webp'),
    coverIsPlaceholder: false,
    coverMeta: { alt: '俯瞰灯火汇聚的长安街道与夜空中的烟花', width: 1120, height: 630 },
    cardSummary: '用 AI 重现想象中的盛唐长安灯会，从街巷灯影走进满城烟火。',
    summary: '《梦回大唐》是一支用 AI 创作的短片，以长安灯会为场景，重现想象中的大唐盛世。镜头从水边的楼阁掠过长街，再落到挂满灯笼的街巷。随着天灯升起、烟火绽放，沿街的人群与整座城的灯火汇在一起，让观众在三十秒里走进一次盛唐夜游。',
    video: publicAsset('/videos/dream-of-tang.mp4'),
  },
]
