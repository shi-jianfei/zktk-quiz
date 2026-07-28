// 内置示例题库（参考图的"公司战略与风险管理"章节结构）
import type { Subject, Chapter, Question } from './types'

export function seedData(): {
  subjects: Subject[]
  chapters: Chapter[]
  questions: Question[]
} {
  const subjects: Subject[] = [
    { id: 's1', name: '公司战略与风险管理' },
  ]

  const chapterNames = [
    '第一章 战略与战略管理概述',
    '第二章 战略分析',
    '第三章 战略选择',
    '第四章 战略实施',
    '第五章 公司治理',
    '第六章 风险与风险管理概述',
    '第七章 风险管理的流程、体系与方法',
    '第八章 企业面对的主要风险与应对',
  ]

  const chapters: Chapter[] = chapterNames.map((name, i) => ({
    id: `c${i + 1}`,
    subjectId: 's1',
    name,
    order: i + 1,
  }))

  const questions: Question[] = [
    {
      id: 'q1',
      chapterId: 'c1',
      type: 'single',
      stem: '公司战略的传统概念认为，战略是公司为了实现长期目标而采取的行动方针和资源配置方案。这一概念强调的是（　）。',
      options: [
        'A. 战略的计划性、全局性和长期性',
        'B. 战略的应变性、竞争性和风险性',
        'C. 战略的多样性、层次性和动态性',
        'D. 战略的稳定性、可控性和预见性',
      ],
      answer: [0],
      analysis: '传统概念强调战略的计划性、全局性和长期性；现代概念则强调战略的应变性、竞争性和风险性。',
    },
    {
      id: 'q2',
      chapterId: 'c1',
      type: 'single',
      stem: '公司的总体战略层次中，不属于总体战略考虑的问题是（　）。',
      options: [
        'A. 选择经营范围',
        'B. 确定资源在各经营单位的分配',
        'C. 某产品在某细分市场如何竞争',
        'D. 决定进入或退出某个行业',
      ],
      answer: [2],
      analysis: '某产品在细分市场如何竞争属于业务单位战略（竞争战略）层次的问题。',
    },
    {
      id: 'q3',
      chapterId: 'c1',
      type: 'multiple',
      stem: '下列各项中，属于公司战略管理过程主要环节的有（　）。',
      options: [
        'A. 战略分析',
        'B. 战略选择',
        'C. 战略实施',
        'D. 战略控制',
      ],
      answer: [0, 1, 2, 3],
      analysis: '战略管理过程包括战略分析、战略选择、战略实施与战略控制等环节。',
    },
    {
      id: 'q4',
      chapterId: 'c1',
      type: 'judge',
      stem: '使命阐述了公司存在的目的和理由，愿景说明了公司未来想要成为什么样的企业。',
      options: ['正确', '错误'],
      answer: [0],
      analysis: '使命回答"我们为什么存在"，愿景回答"我们想成为什么"。表述正确。',
    },
    {
      id: 'q5',
      chapterId: 'c2',
      type: 'single',
      stem: 'PEST 分析中，人口结构变化属于（　）因素。',
      options: [
        'A. 政治和法律',
        'B. 经济',
        'C. 社会和文化',
        'D. 技术',
      ],
      answer: [2],
      analysis: '人口因素（规模、年龄结构等）属于社会和文化环境因素。',
    },
    {
      id: 'q6',
      chapterId: 'c2',
      type: 'single',
      stem: '波特五力模型中，不包括下列哪种力量？（　）',
      options: [
        'A. 供应者讨价还价能力',
        'B. 购买者讨价还价能力',
        'C. 政府的宏观调控能力',
        'D. 潜在进入者的威胁',
      ],
      answer: [2],
      analysis: '五力包括：潜在进入者威胁、替代品威胁、供应者议价能力、购买者议价能力、同业竞争者的竞争强度。',
    },
    {
      id: 'q7',
      chapterId: 'c2',
      type: 'multiple',
      stem: '下列属于企业内部资源分析中无形资源的有（　）。',
      options: [
        'A. 品牌',
        'B. 商誉',
        'C. 厂房设备',
        'D. 技术专利',
      ],
      answer: [0, 1, 3],
      analysis: '厂房设备属于有形资源；品牌、商誉、技术专利属于无形资源。',
    },
    {
      id: 'q8',
      chapterId: 'c3',
      type: 'single',
      stem: '某企业将资源集中于单一产品线并在全国市场扩大份额，该战略属于（　）。',
      options: [
        'A. 市场渗透战略',
        'B. 多元化战略',
        'C. 一体化战略',
        'D. 收缩战略',
      ],
      answer: [0],
      analysis: '以现有产品在现有市场扩大份额属于市场渗透战略。',
    },
    {
      id: 'q9',
      chapterId: 'c3',
      type: 'single',
      stem: '成本领先战略的主要风险不包括（　）。',
      options: [
        'A. 技术变化使成本优势丧失',
        'B. 竞争对手模仿',
        'C. 顾客需求转向差异化',
        'D. 品牌忠诚度过高',
      ],
      answer: [3],
      analysis: '品牌忠诚度高是差异化战略的优势表现，而非成本领先战略的风险。',
    },
    {
      id: 'q10',
      chapterId: 'c3',
      type: 'judge',
      stem: '蓝海战略强调通过价值创新开辟无人竞争的市场空间。',
      options: ['正确', '错误'],
      answer: [0],
      analysis: '蓝海战略的核心是价值创新，开创新的市场需求。',
    },
    {
      id: 'q11',
      chapterId: 'c4',
      type: 'single',
      stem: '按照钱德勒的观点，战略与组织结构的关系是（　）。',
      options: [
        'A. 结构追随战略',
        'B. 战略追随结构',
        'C. 相互独立',
        'D. 结构决定战略',
      ],
      answer: [0],
      analysis: '钱德勒提出"结构追随战略"的著名论断。',
    },
    {
      id: 'q12',
      chapterId: 'c5',
      type: 'single',
      stem: '下列属于公司内部治理结构组成部分的是（　）。',
      options: [
        'A. 产品市场竞争',
        'B. 董事会',
        'C. 政府监管',
        'D. 新闻媒体监督',
      ],
      answer: [1],
      analysis: '内部治理结构包括股东大会、董事会、监事会与经理层；其余选项属于外部治理机制。',
    },
    {
      id: 'q13',
      chapterId: 'c6',
      type: 'single',
      stem: '按照风险的来源，汇率波动带来的风险属于（　）。',
      options: [
        'A. 战略风险',
        'B. 市场风险',
        'C. 操作风险',
        'D. 法律风险',
      ],
      answer: [1],
      analysis: '汇率、利率、商品价格等波动带来的风险属于市场风险。',
    },
    {
      id: 'q14',
      chapterId: 'c7',
      type: 'multiple',
      stem: '风险管理的基本流程包括（　）。',
      options: [
        'A. 风险辨识',
        'B. 风险评估',
        'C. 风险应对',
        'D. 风险监控',
      ],
      answer: [0, 1, 2, 3],
      analysis: '风险管理流程一般包括目标设定、风险辨识、风险评估、风险应对与监控等环节。',
    },
    {
      id: 'q15',
      chapterId: 'c8',
      type: 'single',
      stem: '企业购买财产保险以转移火灾损失，该风险应对策略属于（　）。',
      options: [
        'A. 风险规避',
        'B. 风险转移',
        'C. 风险自留',
        'D. 风险降低',
      ],
      answer: [1],
      analysis: '通过保险将风险后果转移给保险公司，属于风险转移策略。',
    },
  ]

  return { subjects, chapters, questions }
}
