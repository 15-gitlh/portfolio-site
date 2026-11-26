import { publicAsset } from '../publicAsset'
export const campusExchange = {
  interviewCount: '10+',
  schools: [
    '浙江大学',
    '上海交通大学',
    '同济大学',
    '上海财经大学',
    '中国传媒大学',
    '上海海事大学',
    '浙江工业大学',
    '杭州电子科技大学',
    '浙江理工大学',
    '浙江传媒学院',
  ],
  collage: {
    src: publicAsset('/images/school-exchange-collage.jpg'),
    alt: '四张跨校交流照片拼成的图片，记录夜晚合照、室内小坐和户外交流',
    width: 2160,
    height: 1300,
  },
}

export const schoolMarks: Partial<Record<string, string>> = {
  上海海事大学: 'png',
  浙江理工大学: 'png',
}

export const teachingReview = {
  monthlyCount: '30+',
  topics: [
    '活动资讯与家教运营',
    '创业交流与高数学习',
    '访谈机会与行业交流',
    'AI 视频制作与职业访谈',
    '家教备课与兼职创业',
    '家教入门与实践经验',
  ],
}

export const learningExchanges = [
  {
    name: 'Hunter Bown（鲸鱼哥）',
    description: '美国跨界独立开源开发者，Rust 终端 AI 编程 Agent 项目 Codewhale（原 DeepSeek-TUI）的作者。',
    photo: {
      src: publicAsset('/images/exchange-hunter-bown.jpg'),
      alt: '与 Hunter Bown（鲸鱼哥）的合照',
      width: 1206,
      height: 1548,
    },
    photoPosition: 'center 34%',
  },
  {
    name: '蜗牛老师',
    description: '拥有百万粉丝的科技类博主，深耕 AI 与开源方向的内容创作。',
    photo: {
      src: publicAsset('/images/exchange-snail.jpg'),
      alt: '与蜗牛老师在活动现场的合照',
      width: 1280,
      height: 1705,
    },
    photoPosition: 'center 49%',
  },
  {
    name: '花姐',
    description: '华旦天使投资创始人、每日互动联合创始人。',
    photo: {
      src: publicAsset('/images/exchange-hua-jie.jpg'),
      alt: '与花姐在每日互动的合照',
      width: 1206,
      height: 2134,
    },
    photoPosition: 'center 70%',
  },
  {
    name: 'B太老师',
    description: '全网拥有 3000 多万粉丝的知名博主。',
    photo: {
      src: publicAsset('/images/exchange-btai.jpg'),
      alt: '与 B太老师的合照',
      width: 1440,
      height: 1080,
    },
    photoPosition: '10% center',
  },
]
