export type Localized<T> = {
  zh: T;
  en: T;
};

export type Project = {
  title: Localized<string>;
  timeframe: string;
  role: Localized<string>;
  summary: Localized<string>;
  highlights: Localized<string[]>;
  tags: Localized<string[]>;
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: {
      zh: '与五粮液合作的宜宾高粱订单农业研究（国家级立项）',
      en: 'Wuliangye Collaboration: Yibin Sorghum Order-Farming Study'
    },
    timeframe: '2024.04 - 2025.12',
    role: {
      zh: '数据分析、问卷设计负责人',
      en: 'Data Analysis & Survey Design Lead'
    },
    summary: {
      zh: '与五粮液合作推进的国家级大学生创新训练项目，聚焦订单农业中的合同认知、履约行为与治理优化路径。',
      en:
        'A national undergraduate innovation project developed with Wuliangye, focused on contract awareness, fulfillment behavior, and governance optimization in order farming.'
    },
    highlights: {
      zh: [
        '围绕五粮液上游原料协同场景设计并执行问卷+访谈混合研究，完成30份有效问卷并建立题项库。',
        '访谈企业采购负责人、经纪人及种植大户，梳理流程摩擦点与解决方案。',
        '完成数据清洗与可视化分析，输出SWOT量化与SPACE矩阵结论。'
      ],
      en: [
        'Designed a mixed-method survey + interview study around Wuliangye upstream sourcing, completing 30 valid questionnaires and a reusable item bank.',
        'Interviewed procurement leads, brokers, and growers to map process frictions and solutions.',
        'Cleaned and visualized data, producing SWOT scoring and SPACE matrix insights.'
      ]
    },
    tags: {
      zh: ['研究方法', '问卷访谈', '数据分析', '供应链'],
      en: ['Research Methods', 'Survey & Interviews', 'Data Analysis', 'Supply Chain']
    },
    link: '/projects/',
    featured: true
  },
  {
    title: {
      zh: '跨境债券承销定价监测与信用简报体系（中银国际）',
      en: 'Cross-border Bond Pricing Monitoring & Credit Briefing System (BOCI)'
    },
    timeframe: '2024.12 - 2025.02',
    role: {
      zh: '资本市场实习生',
      en: 'Capital Markets Intern'
    },
    summary: {
      zh: '搭建利率曲线与信用利差日常监测机制，沉淀标准化简报框架。',
      en:
        'Built daily monitoring for yield curves and credit spreads, and standardized the briefing workflow.'
    },
    highlights: {
      zh: [
        '跟踪利率曲线、信用利差与政策事件，为定价与发行窗口提供支持。',
        '维护发行人可比数据库，独立完成17份市场与信用简报。',
        '使用结论-证据-风险提示框架，标注来源与假设边界。'
      ],
      en: [
        'Tracked yield curves, credit spreads, and policy events to support pricing and issuance timing.',
        'Maintained peer-issuer databases and produced 17 market and credit briefs.',
        'Applied a conclusion-evidence-risk framework with clear sources and assumptions.'
      ]
    },
    tags: {
      zh: ['资本市场', '信用利差', '研究框架', '数据库'],
      en: ['Capital Markets', 'Credit Spreads', 'Research Framework', 'Database']
    },
    link: '/projects/',
    featured: true
  },
  {
    title: {
      zh: '库存策略优化与供应链指标体系搭建（联合利华）',
      en: 'Inventory Strategy Optimization & Supply Chain KPI System (Unilever)'
    },
    timeframe: '2025.06 - 2025.09',
    role: {
      zh: '供应链实习生',
      en: 'Supply Chain Intern'
    },
    summary: {
      zh: '构建供应链指标体系与周度跟踪机制，推动库存策略优化。',
      en: 'Built a KPI framework and weekly tracking to improve inventory strategies.'
    },
    highlights: {
      zh: [
        '搭建缺货率、交付及时率等指标体系，形成统一口径与周度跟踪机制。',
        '设计缺货与积压归因链路，输出补货与库存优先级清单。',
        '跨部门优化补货参数与安全库存，库存积压减少10%。'
      ],
      en: [
        'Defined core KPIs (stockouts, on-time delivery) with consistent definitions and weekly tracking.',
        'Designed a root-cause chain for shortages and overstock to prioritize replenishment actions.',
        'Aligned replenishment parameters and safety stock with cross-functional teams, reducing overstock by 10%.'
      ]
    },
    tags: {
      zh: ['供应链', '指标体系', '数据分析', '可视化'],
      en: ['Supply Chain', 'KPI System', 'Data Analysis', 'Visualization']
    },
    link: '/projects/',
    featured: true
  }
];
