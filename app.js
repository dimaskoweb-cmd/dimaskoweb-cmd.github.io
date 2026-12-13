(() => {
  'use strict';

  const LANG_KEY = 'ved_platform_lang_v2';
  const UNLOCK_KEY = 'ved_platform_unlocks_v1';

  const GH_IMP = 'https://dimaskoweb-cmd.github.io/import/';
  const GH_EXP = 'https://dimaskoweb-cmd.github.io/export/';
  const LOCAL_ZAVOD = 'file:///C:/Users/LentaPlus/Documents/private/antigravity/VED-CRM/ved-crm/index.html#/home';
  const WEB_DEMO = './ved-crm-demo/index.html#/home';

  const I18N = {
    ru: {
      'mast.loc': 'Москва, Россия',
      'mast.edition': 'PORTFOLIO EDITION',
      'mast.name': 'Dmitry Skobtsov',
      'mast.role': 'Senior FEA Specialist · Import · Export · Automation',
      'mast.sub1': 'Аналитика, рынки и автоматизация ВЭД',
      'mast.sub2': 'Расчёты движения товара между странами',

      'filter.dirLabel': 'Направление:',
      'filter.all': 'Все',
      'filter.auto': 'Автоматизация ВЭД',
      'filter.import': 'Импорт',
      'filter.export': 'Экспорт',
      'filter.secLabel': 'Отрасль:',
      'filter.b2b': 'Пром. / B2B',
      'filter.fmcg': 'FMCG / Сырьё',
      searchPlaceholder: 'Поиск: аргон, HS 7202, CN...',

      'kpi.projects': 'проектов',
      'kpi.reports': 'документов',
      'kpi.markets': 'рынков',
      'kpi.hs': 'групп ТН ВЭД',

      'sec.matrix': 'Матрица проектов и аналитических пакетов',
      'th.product': 'Отрасль · Продукт · HS Code',
      'th.markets': 'Рынки · Абстракт · Юр. лицо',
      'th.dashboard': 'Дашборд',
      'th.docs': 'Документы (промо-код)',

      'sec.map': 'Визуальная карта компетенций',
      'sec.mapSub': 'Направления ↔ Отрасли ↔ Темы ВЭД',
      'map.hint': 'Клик по узлу фильтрует проекты · клик по строке закрепляет срез',
      'map.reset': 'Сбросить выбор',

      'footer.rights': 'Аналитика ВЭД, расчёты движения товара и автоматизация',

      dirLabels: { auto: 'Автоматизация', import: 'Импорт', export: 'Экспорт' },
      secLabels: { b2b: 'Пром. / B2B', fmcg: 'FMCG / Сырьё' },
      groupLabels: {
        auto: { title: '01 · Автоматизация ВЭД', desc: 'Архитектура сквозного управления сделками и ИИ-инструменты' },
        import: { title: '02 · Импорт (Import Intelligence)', desc: 'Закупочные матрицы, производители CN/IN/Азия, экономика поставки' },
        export: { title: '03 · Экспорт (Export Intelligence)', desc: 'Рынки АТР и MENA, базы импортёров, стратегии выхода' }
      },
      openDashboard: 'Открыть дашборд ↗',
      openSubGh: 'GitHub Pages',
      promoPlaceholder: 'Промо-код',
      promoOk: 'OK',
      promoLockedTitle: 'Введите промо-код для активации скачивания',
      docNames: { markets: 'Рынки', strategy: 'Стратегия', importers: 'Импортёры', factories: 'Заводы', exhib: 'Выставки' },
      sampleNote: 'Каталог образцов для байеров · PDF-заявка',
      demoAdminNote: 'Файлы ИТ (2) и синхронизация: только admin (недоступно в preview / vip)',
      emptyMatrix: 'Нет проектов по заданному фильтру или поиску. Нажмите «Сбросить выбор».',

      mapCols: ['НАПРАВЛЕНИЯ', 'ОТРАСЛИ', 'ТЕМЫ ВЭД'],
      mapDirs: { auto: 'Автоматизация', import: 'Импорт', export: 'Экспорт' },
      mapSecs: { b2b: 'Пром. / B2B', fmcg: 'FMCG / Сырьё' },
      specTitles: {
        markets: 'Рынки',
        counterparties: 'Контрагенты',
        strategy: 'Стратегии',
        hs4: 'Коды ТН ВЭД',
        logistics: 'Логистика'
      },
      insDefaultTitle: 'Спецификация по выборке',
      insBriefLabel: 'Кратко о кейсе:',
      insFocusLabel: 'Фокус портфолио:',
      insFocusText: 'Расчётное движение товара между странами: рыночная разведка, закупочные матрицы, верификация производителей и сквозная автоматизация ВЭД-процессов.',
      insTip: 'Совет: кликните по строке слева, чтобы закрепить параметры проекта и связи на карте.',
      shownWord: 'Показано',
      ofWord: 'из',
      themeWord: 'тема',
      searchWord: 'поиск',
      pinHint: 'клик по строке закрепляет срез справа',
      casesWord: (n) => {
        const m10 = n % 10, m100 = n % 100;
        if (m10 === 1 && m100 !== 11) return 'кейс';
        if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'кейса';
        return 'кейсов';
      },
      marketsWord: (n) => {
        const m10 = n % 10, m100 = n % 100;
        if (m10 === 1 && m100 !== 11) return 'рынок';
        if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'рынка';
        return 'рынков';
      },
      calDows: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      dateLocale: 'ru-RU'
    },

    zh: {
      'mast.loc': '莫斯科，俄罗斯',
      'mast.edition': 'PORTFOLIO EDITION',
      'mast.name': 'Dmitry Skobtsov',
      'mast.role': '高级国际贸易专家 · 进口 · 出口 · 流程自动化',
      'mast.sub1': '外贸数据分析、目标市场与流程自动化',
      'mast.sub2': '规范、可控的跨境货物流通测算',

      'filter.dirLabel': '业务方向:',
      'filter.all': '全部',
      'filter.auto': '外贸自动化',
      'filter.import': '进口',
      'filter.export': '出口',
      'filter.secLabel': '行业:',
      'filter.b2b': '工业 / B2B',
      'filter.fmcg': '消费品 / 原料',
      searchPlaceholder: '搜索: 液氩, HS 7202, CN...',

      'kpi.projects': '个项目',
      'kpi.reports': '份文档',
      'kpi.markets': '个市场',
      'kpi.hs': '类 HS 税号',

      'sec.matrix': '分析项目与实操档案矩阵',
      'th.product': '行业 · 产品 · HS 编码',
      'th.markets': '市场 · 摘要 · 企业实体',
      'th.dashboard': '看板入口',
      'th.docs': '文档下载（激活码）',

      'sec.map': '能力结构可视化图谱',
      'sec.mapSub': '方向 ↔ 行业 ↔ 外贸主题',
      'map.hint': '点击节点可筛选项目 · 点击行可固定右侧拆解',
      'map.reset': '重置筛选',

      'footer.rights': '国际贸易分析、跨境货物流通测算与系统自动化',

      dirLabels: { auto: '外贸自动化', import: '进口', export: '出口' },
      secLabels: { b2b: '工业 / B2B', fmcg: '消费品 / 原料' },
      groupLabels: {
        auto: { title: '01 · 外贸流程自动化', desc: '端到端交易协同架构与 AI 辅助工具' },
        import: { title: '02 · 进口分析 (Import Intelligence)', desc: '采购矩阵、中国/印度直采工厂与落地经济性' },
        export: { title: '03 · 出口分析 (Export Intelligence)', desc: '亚太与中东市场、进口商名录与进入策略' }
      },
      openDashboard: '打开看板 ↗',
      openSubGh: 'GitHub Pages',
      promoPlaceholder: '输入激活码',
      promoOk: 'OK',
      promoLockedTitle: '请输入激活码以启用下载',
      docNames: { markets: '市场', strategy: '策略', importers: '进口商', factories: '工厂', exhib: '展会' },
      sampleNote: '海外采购商样品目录 · 支持生成 PDF 申请单',
      demoAdminNote: 'IT 文件（2份）与公司数据同步：仅限 admin（preview / vip 不可用）',
      emptyMatrix: '当前筛选条件下无匹配项目，请点击“重置筛选”。',

      mapCols: ['业务方向', '所属行业', '核心能力'],
      mapDirs: { auto: '外贸自动化', import: '进口', export: '出口' },
      mapSecs: { b2b: '工业 / B2B', fmcg: '消费品 / 原料' },
      specTitles: {
        markets: '目标市场',
        counterparties: '交易对手行业',
        strategy: '核心策略',
        hs4: 'HS 4位编码',
        logistics: '物流方式'
      },
      insDefaultTitle: '当前筛选结构拆解',
      insBriefLabel: '项目摘要:',
      insFocusLabel: '组合焦点:',
      insFocusText: '围绕跨境货物流通开展的量化测算：市场格局研判、采购矩阵、工厂核验与端到端外贸流程自动化。',
      insTip: '提示：点击左侧项目行，可锁定该项目的细分指标与图谱连线。',
      shownWord: '显示',
      ofWord: '/',
      themeWord: '主题',
      searchWord: '搜索',
      pinHint: '点击行可锁定右侧参数面板',
      casesWord: () => '项',
      marketsWord: () => '个市场',
      calDows: ['一', '二', '三', '四', '五', '六', '日'],
      dateLocale: 'zh-CN'
    },

    en: {
      'mast.loc': 'Moscow, Russia',
      'mast.edition': 'PORTFOLIO EDITION',
      'mast.name': 'Dmitry Skobtsov',
      'mast.role': 'Senior FEA Specialist · Import · Export · Automation',
      'mast.sub1': 'Trade Intelligence, Markets & Automation',
      'mast.sub2': 'Structured cross-border movement of goods',

      'filter.dirLabel': 'Track:',
      'filter.all': 'All',
      'filter.auto': 'Trade Automation',
      'filter.import': 'Import',
      'filter.export': 'Export',
      'filter.secLabel': 'Sector:',
      'filter.b2b': 'Industry / B2B',
      'filter.fmcg': 'FMCG / Raw',
      searchPlaceholder: 'Search: argon, HS 7202, CN...',

      'kpi.projects': 'projects',
      'kpi.reports': 'documents',
      'kpi.markets': 'markets',
      'kpi.hs': 'HS chapters',

      'sec.matrix': 'Analytical Dossiers & Trade Systems Matrix',
      'th.product': 'Sector · Product · HS Code',
      'th.markets': 'Markets · Abstract · Legal Entity',
      'th.dashboard': 'Dashboard',
      'th.docs': 'Documents (Promo Code)',

      'sec.map': 'Visual Competency Map',
      'sec.mapSub': 'Tracks ↔ Sectors ↔ Trade Domains',
      'map.hint': 'Click a node to filter · click a row to pin its breakdown',
      'map.reset': 'Reset filter',

      'footer.rights': 'Foreign trade analytics, supply-flow modeling & automation',

      dirLabels: { auto: 'Automation', import: 'Import', export: 'Export' },
      secLabels: { b2b: 'Industry / B2B', fmcg: 'FMCG / Raw' },
      groupLabels: {
        auto: { title: '01 · Trade Automation', desc: 'End-to-end deal architecture and AI classification tools' },
        import: { title: '02 · Import Intelligence', desc: 'Procurement matrices, CN/IN manufacturers, landed economics' },
        export: { title: '03 · Export Intelligence', desc: 'APAC & MENA markets, verified buyers, GTM strategies' }
      },
      openDashboard: 'Open Dashboard ↗',
      openSubGh: 'GitHub Pages',
      promoPlaceholder: 'Promo code',
      promoOk: 'OK',
      promoLockedTitle: 'Enter promo code to unlock downloads',
      docNames: { markets: 'Markets', strategy: 'Strategy', importers: 'Importers', factories: 'Factories', exhib: 'Exhibitions' },
      sampleNote: 'B2B sample showcase for buyers · PDF request form',
      demoAdminNote: 'IT files (2) & company sync: admin only (unavailable in preview / vip)',
      emptyMatrix: 'No projects match the current filter. Click "Reset filter".',

      mapCols: ['TRACKS', 'SECTORS', 'DOMAINS'],
      mapDirs: { auto: 'Automation', import: 'Import', export: 'Export' },
      mapSecs: { b2b: 'Industry / B2B', fmcg: 'FMCG / Raw' },
      specTitles: {
        markets: 'Markets',
        counterparties: 'Counterparties',
        strategy: 'Strategies',
        hs4: 'HS 4-digit',
        logistics: 'Logistics'
      },
      insDefaultTitle: 'Selection Specification',
      insBriefLabel: 'Case brief:',
      insFocusLabel: 'Portfolio focus:',
      insFocusText: 'Quantitative cross-border trade modeling: market intelligence, sourcing matrices, producer verification, and end-to-end trade workflow automation.',
      insTip: 'Tip: click any project row on the left to pin its specification and graph links.',
      shownWord: 'Showing',
      ofWord: 'of',
      themeWord: 'domain',
      searchWord: 'search',
      pinHint: 'click a row to pin breakdown on the right',
      casesWord: (n) => (n === 1 ? 'case' : 'cases'),
      marketsWord: (n) => (n === 1 ? 'market' : 'markets'),
      calDows: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
      dateLocale: 'en-US'
    }
  };

  const THEMES = [
    { id: 'markets',        color: '#0D7680', label: { ru: 'Анализ рынков',        zh: '市场分析',   en: 'Market Analysis' } },
    { id: 'counterparties', color: '#1D4E89', label: { ru: 'Контрагенты',          zh: '交易对手',   en: 'Counterparties' } },
    { id: 'strategy',       color: '#2D6A4F', label: { ru: 'Стратегия / Выставки', zh: '策略 / 展会', en: 'Strategy / GTM' } },
    { id: 'tnved',          color: '#9A5B13', label: { ru: 'ТН ВЭД / Сертификация',zh: 'HS / 合规',   en: 'HS / Compliance' } },
    { id: 'logistics',      color: '#5B4B8A', label: { ru: 'Логистика / Экономика',zh: '物流 / 成本', en: 'Logistics / Cost' } },
    { id: 'auto',           color: '#990F3D', label: { ru: 'ВЭД-ИТ / ИИ',          zh: '外贸系统 / AI', en: 'Trade IT / AI' } }
  ];

  const PROJECTS = [
    {
      id: 'ved-crm',
      featured: true,
      dir: 'auto',
      sector: 'b2b',
      hsCode: 'SYS · 12 STAGES',
      hs4: ['3901', '8413', '8537', '8544'],
      markets: [
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇷🇺', code: 'RU' }
      ],
      marketCount: 2,
      product: {
        ru: 'Автоматизация импорта · VED-CRM',
        zh: '端到端进口协同系统 · VED-CRM',
        en: 'End-to-End Import Operations · VED-CRM'
      },
      entity: {
        ru: 'Архитектура и прототип ВЭД-системы',
        zh: '原创外贸系统架构与交互原型',
        en: 'Original Trade System Architecture'
      },
      abstract: {
        ru: 'Сквозной контур сделки от заявки производства до склада: 12 этапов, 7 ролей, ИИ-подбор кода ТН ВЭД и тендер перевозчиков.',
        zh: '覆盖从工厂请购到入库的全链路协同：12 阶段、7 类角色、AI 税号归类与运价招标。',
        en: '12-stage import workflow from production request to warehouse: 7 roles, AI HS classification, and freight tender.'
      },
      counterparties: {
        ru: 'Производство · Поставщики КНР · Перевозчики · Брокеры',
        zh: '生产部门 · 中国供应商 · 承运商 · 报关行',
        en: 'Production · CN Suppliers · Carriers · Brokers'
      },
      strategies: {
        ru: 'Автоматизация · Контроль · Тендер',
        zh: '自动化 · 节点管控 · 招投标',
        en: 'Automation · Control · Tender'
      },
      logistics: {
        ru: 'Море · Авто · ЖД · Авиа',
        zh: '海运 · 汽运 · 铁路 · 空运',
        en: 'Sea · Road · Rail · Air'
      },
      serverUrl: LOCAL_ZAVOD,
      demoUrl: WEB_DEMO,
      demoQuick: [
        { label: { ru: 'Реестр', zh: '台账', en: 'Deals' }, url: './ved-crm-demo/index.html#/deals' },
        { label: { ru: 'Сводка', zh: '总览', en: 'Summary' }, url: './ved-crm-demo/index.html#/dash' },
        { label: { ru: 'Тендер', zh: '招标', en: 'Tender' }, url: './ved-crm-demo/index.html#/tenders' },
        { label: { ru: 'ТЗ / ИТ', zh: '规范', en: 'Spec' }, url: './ved-crm-demo/index.html#/it' }
      ],
      themes: ['tnved', 'logistics', 'auto', 'strategy']
    },
    {
      id: 'zemlyakoff',
      dir: 'import',
      sector: 'b2b',
      hsCode: 'HS 29 · 38',
      hs4: ['2918', '2921', '2933', '3808'],
      markets: [
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇮🇳', code: 'IN' }
      ],
      marketCount: 2,
      product: {
        ru: 'Химическое сырьё и компоненты',
        zh: '化工原料与农化组分采购矩阵',
        en: 'Chemical Raw Materials & Components'
      },
      entity: {
        ru: 'ГК «ЗемлякоФФ»',
        zh: 'Zemlyakoff 集团',
        en: 'Zemlyakoff Group'
      },
      abstract: {
        ru: 'Матрица международных закупок по 44 SKU (CAS, IMO/DG) и 30 верифицированным заводам с маршрутизацией доставки.',
        zh: '涵盖 44 个 SKU（CAS / IMO）及 30 家经核验直采工厂的跨国采购与物流路线矩阵。',
        en: 'Procurement matrix across 44 SKUs (CAS, IMO/DG) and 30 verified manufacturers with multi-route logistics.'
      },
      counterparties: {
        ru: 'Химкорпорации · Заводы-производители',
        zh: '大型化工集团 · 原料生产厂',
        en: 'Chemical Corporations · Manufacturers'
      },
      strategies: {
        ru: 'Диверсификация · Прямые · Локализация',
        zh: '多元化 · 直采 · 本土化',
        en: 'Diversification · Direct · Localization'
      },
      logistics: {
        ru: 'Море · ЖД · Авто · Море+ЖД',
        zh: '海运 · 铁路 · 汽运 · 海铁联运',
        en: 'Sea · Rail · Road · Sea+Rail'
      },
      url: GH_IMP + 'Zemlyakoff/',
      reportExt: 'HTML',
      pdfs: {
        markets: GH_IMP + 'Zemlyakoff/reports/markets_final.html',
        strategy: GH_IMP + 'Zemlyakoff/reports/strategy_final.html',
        importers: GH_IMP + 'Zemlyakoff/reports/importers_final.html',
        exhib: GH_IMP + 'Zemlyakoff/reports/exhibitions_final.html'
      },
      codesHash: {
        'b62555140955a19cf126188617748073546c85d1e1d0e1cde5b96f3537defc13': 'preview',
        '00270593784986ce598083fdadcc5d5d7ca872ae889b8d1453ab0cb0ef34fb44': 'vip',
        'f6d9c60a534c26b7afc5039aee1eaed516839941dd07b013c681a2a0867f522f': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'logistics', 'tnved']
    },
    {
      id: 'new-milet-wpc',
      dir: 'import',
      sector: 'fmcg',
      hsCode: 'HS 0404',
      hs4: ['0404'],
      markets: [
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇧🇾', code: 'BY' },
        { flag: '🇳🇿', code: 'NZ' },
        { flag: '🇦🇷', code: 'AR' },
        { flag: '🇹🇷', code: 'TR' }
      ],
      marketCount: 5,
      product: {
        ru: 'Сухие сывороточные концентраты WPC и WPI',
        zh: '浓缩乳清蛋白 WPC 34/35/80 与 WPI',
        en: 'Whey Protein Concentrates WPC & Isolate WPI'
      },
      entity: {
        ru: 'ООО ТПК «Новый Милет»',
        zh: 'Novy Milet 贸易加工公司',
        en: 'Novy Milet Trade & Processing LLC'
      },
      abstract: {
        ru: 'Расчёт импортного потенциала молочных белковых ингредиентов, география поставщиков и тарифная структура.',
        zh: '乳蛋白配料进口可行性测算、全球供应分布与关税结构分析。',
        en: 'Import sourcing analysis for dairy protein ingredients, origin benchmarking, and tariff structure.'
      },
      counterparties: {
        ru: 'Молочные комбинаты · Трейдеры сырья',
        zh: '乳品加工厂 · 原料贸易商',
        en: 'Dairy Processors · Ingredient Traders'
      },
      strategies: {
        ru: 'Замещение · Контрактинг · Спот',
        zh: '替代 · 长协 · 现货',
        en: 'Substitution · Contracting · Spot'
      },
      logistics: {
        ru: 'Море · Авто · Море+ЖД',
        zh: '海运 · 汽运 · 海铁联运',
        en: 'Sea · Road · Sea+Rail'
      },
      url: GH_IMP + 'New_Milet/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_IMP + 'New_Milet/mkt-95e1.pdf',
        strategy: GH_IMP + 'New_Milet/str-95e1.pdf',
        importers: GH_IMP + 'New_Milet/imp-95e1.pdf',
        exhib: GH_IMP + 'New_Milet/cal-95e1.pdf'
      },
      codesHash: {
        '98845a5210b7350a971211872ac816f50ae0e5fbdc2a777ce91d348b4fa01720': 'preview',
        '87ab2f9dd6a57a9d6b592c9450852c252bf3061a84f8f907e8d2e46030e4c103': 'vip',
        'f93518b968b7d2f993156c94b51020f68d9321af1bac541709df17dff41487b0': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'tnved']
    },
    {
      id: 'new-milet-cocoa',
      dir: 'import',
      sector: 'fmcg',
      hsCode: 'HS 0801 · 1805',
      hs4: ['0801', '0804', '1805', '2916'],
      markets: [
        { flag: '🇵🇭', code: 'PH' },
        { flag: '🇮🇩', code: 'ID' },
        { flag: '🇱🇰', code: 'LK' },
        { flag: '🇻🇳', code: 'VN' },
        { flag: '🇮🇷', code: 'IR' },
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇨🇮', code: 'CI' }
      ],
      marketCount: 7,
      product: {
        ru: 'Пищевое сырьё · Кокос, какао, финики, сорбат',
        zh: '食品原料 · 椰子、可可、椰枣与山梨酸钾',
        en: 'Food Ingredients · Coconut, Cocoa, Dates & Sorbate'
      },
      entity: {
        ru: 'ООО ТПК «Новый Милет»',
        zh: 'Novy Milet 贸易加工公司',
        en: 'Novy Milet Trade & Processing LLC'
      },
      abstract: {
        ru: 'Сравнение стран происхождения, ценовых коридоров CIF и прямых поставщиков по четырём линиям снабжения.',
        zh: '四条原料线的产地对比、CIF 价格区间与直采供应商矩阵。',
        en: 'Origin country comparison, CIF price corridors, and direct suppliers across four procurement tracks.'
      },
      counterparties: {
        ru: 'Переработчики · Экспортёры сырья',
        zh: '农产品加工厂 · 原料出口商',
        en: 'Agro Processors · Commodity Exporters'
      },
      strategies: {
        ru: 'Мультисорсинг · Сезонность · Прямые',
        zh: '多源采购 · 季节性 · 直采',
        en: 'Multisourcing · Seasonality · Direct'
      },
      logistics: {
        ru: 'Море · Море+ЖД',
        zh: '海运 · 海铁联运',
        en: 'Sea · Sea+Rail'
      },
      url: GH_IMP + 'New_Milet_cocoa/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_IMP + 'New_Milet_cocoa/mkt-13d5.pdf',
        strategy: GH_IMP + 'New_Milet_cocoa/str-13d5.pdf',
        importers: GH_IMP + 'New_Milet_cocoa/imp-13d5.pdf',
        exhib: GH_IMP + 'New_Milet_cocoa/cal-13d5.pdf'
      },
      codesHash: {
        '98845a5210b7350a971211872ac816f50ae0e5fbdc2a777ce91d348b4fa01720': 'preview',
        '87ab2f9dd6a57a9d6b592c9450852c252bf3061a84f8f907e8d2e46030e4c103': 'vip',
        'f93518b968b7d2f993156c94b51020f68d9321af1bac541709df17dff41487b0': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'tnved']
    },
    {
      id: 'kas-group',
      dir: 'import',
      sector: 'fmcg',
      hsCode: 'HS 0801–0813 · 3923',
      hs4: ['0801', '0802', '0806', '0813', '3923'],
      markets: [
        { flag: '🇺🇿', code: 'UZ' },
        { flag: '🇻🇳', code: 'VN' },
        { flag: '🇹🇳', code: 'TN' },
        { flag: '🇦🇿', code: 'AZ' },
        { flag: '🇰🇬', code: 'KG' },
        { flag: '🇨🇳', code: 'CN' }
      ],
      marketCount: 6,
      product: {
        ru: 'Орехи, сухофрукты и полимерная упаковка',
        zh: '坚果、干果与食品级包装材料',
        en: 'Nuts, Dried Fruit & Polymer Packaging'
      },
      entity: {
        ru: 'ООО «КАС Групп»',
        zh: 'KAS Group 有限责任公司',
        en: 'KAS Group LLC'
      },
      abstract: {
        ru: 'Пакет по импортному снабжению 8 продуктовых линеек с верификацией производителей и выставочным календарём.',
        zh: '8 条产品线的进口供应方案，包含核验生产商库与专业展会排期。',
        en: 'Import sourcing package for 8 product lines with verified manufacturers and trade-fair calendar.'
      },
      counterparties: {
        ru: 'Агропереработка · Производители упаковки',
        zh: '农产品加工企业 · 包装制造商',
        en: 'Agro Processors · Packaging Plants'
      },
      strategies: {
        ru: 'Прямые · Консолидация · СТМ',
        zh: '直采 · 拼柜 · 自有品牌',
        en: 'Direct · Consolidation · PrivateLabel'
      },
      logistics: {
        ru: 'Авто · Море · ЖД',
        zh: '汽运 · 海运 · 铁路',
        en: 'Road · Sea · Rail'
      },
      url: GH_EXP + 'KAS_group/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_EXP + 'KAS_group/mkt-6ccf.pdf',
        strategy: GH_EXP + 'KAS_group/str-6ccf.pdf',
        importers: GH_EXP + 'KAS_group/imp-6ccf.pdf',
        exhib: GH_EXP + 'KAS_group/cal-6ccf.pdf'
      },
      codesHash: {
        'd01b32cfc25b9bbf2a3238a5f718b60d07ad4e99ac2cf2a5820589110812236d': 'preview',
        '59e0a36f994b46087af2daa2a9929f084a05cd6e71cb07fba8a6e543c826b8e4': 'vip',
        '4e4f7fc3aeabe6fe9c81a7584016775539add237c9beb406f65f7355d4b03728': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'tnved']
    },
    {
      id: 'ferroalloys',
      dir: 'export',
      sector: 'b2b',
      hsCode: 'HS 7202',
      hs4: ['7202'],
      markets: [
        { flag: '🇮🇳', code: 'IN' },
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇹🇷', code: 'TR' },
        { flag: '🇻🇳', code: 'VN' }
      ],
      marketCount: 4,
      product: {
        ru: 'Ферросплавы, лигатуры и хромовая продукция',
        zh: '铁合金、中间合金与铬系产品',
        en: 'Ferroalloys, Master Alloys & Chromium Products'
      },
      entity: {
        ru: 'АО «УК «МидЮрал» (КЗФ)',
        zh: 'MidUral 集团（克柳切夫斯基铁合金厂）',
        en: 'MidUral Group (Klyuchevsky Plant)'
      },
      abstract: {
        ru: 'Аналитика промышленного экспорта на основе зеркальной таможенной статистики, дефицита мощностей и профилей металлургов.',
        zh: '基于镜像海关统计、产能缺口与冶金终端客户画像的工业出口测算。',
        en: 'Industrial export study built on mirror customs statistics, capacity gaps, and steelmaker buyer profiles.'
      },
      counterparties: {
        ru: 'Металлургические комбинаты · Литейные заводы',
        zh: '大型钢铁企业 · 铸造厂',
        en: 'Steel Mills · Foundries'
      },
      strategies: {
        ru: 'Ниша · Долгосрочные · Прямые',
        zh: '细分市场 · 长协 · 直供',
        en: 'Niche · LongTerm · Direct'
      },
      logistics: {
        ru: 'Море · ЖД · Море+ЖД',
        zh: '海运 · 铁路 · 海铁联运',
        en: 'Sea · Rail · Sea+Rail'
      },
      url: GH_EXP + 'Ferroalloys/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_EXP + 'Ferroalloys/mkt-8e9c.pdf',
        strategy: GH_EXP + 'Ferroalloys/str-8e9c.pdf',
        importers: GH_EXP + 'Ferroalloys/imp-8e9c.pdf',
        exhib: GH_EXP + 'Ferroalloys/cal-8e9c.pdf'
      },
      codesHash: {
        '2c7ea05d5daaba47ae470a9a9d5b799f1879fdc2af52b5f7df818b69357d0f8d': 'preview',
        '13592b488322bce0f7b8980f45747ee77017d4817330391c7e46edfc502e4509': 'vip',
        '134c4c3efa102c29701ee44ad75fb6b153de9545e15cf86da9aa4a40ed7b600d': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'logistics']
    },
    {
      id: 'argon-02',
      dir: 'export',
      sector: 'b2b',
      hsCode: 'HS 2804.21 · 2804.40',
      hs4: ['2804'],
      markets: [
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇰🇿', code: 'KZ' },
        { flag: '🇯🇵', code: 'JP' },
        { flag: '🇰🇷', code: 'KR' },
        { flag: '🇮🇳', code: 'IN' },
        { flag: '🇹🇼', code: 'TW' },
        { flag: '🇻🇳', code: 'VN' },
        { flag: '🇮🇩', code: 'ID' },
        { flag: '🇲🇾', code: 'MY' },
        { flag: '🇹🇭', code: 'TH' }
      ],
      marketCount: 10,
      product: {
        ru: 'Технические газы · Аргон и Кислород (АТР)',
        zh: '工业气体 · 液氩与液氧（亚太 2027–2031）',
        en: 'Industrial Gases · Argon & Oxygen (APAC)'
      },
      entity: {
        ru: 'ООО «НК Агат»',
        zh: 'NK Agat 有限责任公司',
        en: 'NK Agat LLC'
      },
      abstract: {
        ru: 'Долгосрочная стратегия экспорта криогенных газов на горизонте 2027–2031 с картой 152 покупателей и расчётом ISO-танк логистики.',
        zh: '2027–2031 年低温气体出口战略，覆盖 152 家工业买家与 ISO 槽罐物流测算。',
        en: 'Multi-year cryogenic export roadmap (2027–2031) mapping 152 industrial buyers and ISO-tank logistics.'
      },
      counterparties: {
        ru: 'Газовые корпорации · Полупроводники · Промышленность',
        zh: '工业气体公司 · 半导体制造 · 制造业',
        en: 'Gas Majors · Semiconductors · Industry'
      },
      strategies: {
        ru: 'Экспансия · Криологистика · Офтейк',
        zh: '区域扩张 · 低温物流 · 包销',
        en: 'Expansion · CryoLogistics · Offtake'
      },
      logistics: {
        ru: 'Море · ЖД · Авто · Море+ЖД',
        zh: '海运 · 铁路 · 汽运 · 海铁联运',
        en: 'Sea · Rail · Road · Sea+Rail'
      },
      url: GH_EXP + 'argon-02/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_EXP + 'argon-02/mkt-a84d.pdf',
        strategy: GH_EXP + 'argon-02/str-a84d.pdf',
        importers: GH_EXP + 'argon-02/imp-a84d.pdf',
        exhib: GH_EXP + 'argon-02/cal-a84d.pdf'
      },
      codesHash: {
        '177dd31597230d261d28c1bb94b2c9158babbe797f3ab8d102b6a30bb9d6c9ff': 'preview',
        '79e360efd15f4f656c5d09b4603983e4ef5ff38f49765ecfad09441b9421baa7': 'vip'
      },
      themes: ['markets', 'counterparties', 'strategy', 'logistics']
    },
    {
      id: 'argon',
      dir: 'export',
      sector: 'b2b',
      hsCode: 'HS 2804.21',
      hs4: ['2804'],
      markets: [
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇰🇿', code: 'KZ' },
        { flag: '🇰🇷', code: 'KR' },
        { flag: '🇯🇵', code: 'JP' }
      ],
      marketCount: 4,
      product: {
        ru: 'Технические газы · Аргон жидкий LAr 5N',
        zh: '工业气体 · 高纯液氩 LAr 5N',
        en: 'Industrial Gases · Liquid Argon LAr 5N'
      },
      entity: {
        ru: 'ООО «НК Агат»',
        zh: 'NK Agat 有限责任公司',
        en: 'NK Agat LLC'
      },
      abstract: {
        ru: 'Разбор сегментов промышленного и высокочистого аргона 5N: ценовые коридоры, требования к чистоте и криогенной таре.',
        zh: '工业级与 5N 高纯液氩细分市场解析：价格走廊、纯度标准与低温槽罐要求。',
        en: 'Focused study of industrial and 5N high-purity liquid argon: price corridors, purity specs, and ISO-tanks.'
      },
      counterparties: {
        ru: 'Сварочная отрасль · Электроника · Металлургия',
        zh: '焊接工业 · 电子制造 · 冶金',
        en: 'Welding · Electronics · Metallurgy'
      },
      strategies: {
        ru: 'Премиум · Спецификация · Прямые',
        zh: '高纯定位 · 标准认证 · 直供',
        en: 'HighPurity · SpecCompliance · Direct'
      },
      logistics: {
        ru: 'Авто · ЖД · Море',
        zh: '汽运 · 铁路 · 海运',
        en: 'Road · Rail · Sea'
      },
      url: GH_EXP + 'argon/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_EXP + 'argon/mkt-e206.pdf',
        strategy: GH_EXP + 'argon/str-e206.pdf',
        importers: GH_EXP + 'argon/imp-e206.pdf',
        exhib: GH_EXP + 'argon/cal-e206.pdf'
      },
      codesHash: {
        '9bf81ff99261f8066ee99e5598744869394a2813f58411a73449048a91111d26': 'preview',
        'da71cef7939eeef7c71f96e628c6df75b2d9e3b4808b359ee88381294a9a5349': 'vip',
        'be9221fc410562611c5e8bca8f39339dfd5bb6e589e5faee843f7ba40568033e': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'logistics']
    },
    {
      id: 'sirobogatov',
      dir: 'export',
      sector: 'fmcg',
      hsCode: 'HS 0406 · 0405',
      hs4: ['0405', '0406'],
      markets: [
        { flag: '🇰🇿', code: 'KZ' },
        { flag: '🇦🇪', code: 'AE' },
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇸🇦', code: 'SA' },
        { flag: '🇻🇳', code: 'VN' },
        { flag: '🇰🇷', code: 'KR' },
        { flag: '🇯🇵', code: 'JP' },
        { flag: '🇮🇩', code: 'ID' },
        { flag: '🇲🇾', code: 'MY' },
        { flag: '🇹🇷', code: 'TR' }
      ],
      marketCount: 10,
      product: {
        ru: 'Сыры и сливочное масло',
        zh: '奶酪（半硬质、再制、硬质）与黄油',
        en: 'Cheese & Butter (Dairy Export)'
      },
      entity: {
        ru: 'ГК «Сыробогатов»',
        zh: 'Sirobogatov 乳业集团',
        en: 'Sirobogatov Dairy Group'
      },
      abstract: {
        ru: 'Сравнительный расчёт 10 рынков АТР и MENA: 161 дистрибьютор, требования GACC и Халяль, трёхлетняя финансовая модель.',
        zh: '亚太与中东 10 国出口对比：161 家分销商库、GACC 与清真认证路径及三年财务模型。',
        en: 'Ten-market APAC & MENA dairy study: 161 distributors, GACC & Halal compliance, and 3-year financial model.'
      },
      counterparties: {
        ru: 'FMCG-дистрибьюторы · Ритейл · HoReCa',
        zh: '快消分销商 · 商超零售 · 餐饮渠道',
        en: 'FMCG Distributors · Retail · HoReCa'
      },
      strategies: {
        ru: 'Дистрибуция · Халяль · Ритейл',
        zh: '分销 · 清真认证 · 商超',
        en: 'Distribution · Halal · Retail'
      },
      logistics: {
        ru: 'Авто · Море · Авиа · Море+ЖД',
        zh: '汽运 · 海运 · 空运 · 海铁联运',
        en: 'Road · Sea · Air · Sea+Rail'
      },
      url: GH_EXP + 'sirobogatov/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_EXP + 'sirobogatov/mkt-f1a7.pdf',
        strategy: GH_EXP + 'sirobogatov/str-f1a7.pdf',
        importers: GH_EXP + 'sirobogatov/imp-f1a7.pdf',
        exhib: GH_EXP + 'sirobogatov/cal-f1a7.pdf'
      },
      codesHash: {
        'ffe75334681d4b13283953e7cdcdab1e4a6f391a34f101304609c0a2d7d76942': 'preview',
        '194ce8c7b8486affbd7747ecc5d57ef03cdbe819d71fe080a486f8390e51cc33': 'vip',
        'ba0b0618304141bbbca30319708c2c38c153ac2da04a2606c287ca88dbac2777': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'tnved']
    },
    {
      id: 'yagodazhe',
      dir: 'export',
      sector: 'fmcg',
      hsCode: 'HS 1806.90',
      hs4: ['1806'],
      markets: [
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇦🇪', code: 'AE' },
        { flag: '🇻🇳', code: 'VN' },
        { flag: '🇲🇾', code: 'MY' },
        { flag: '🇹🇷', code: 'TR' },
        { flag: '🇰🇷', code: 'KR' }
      ],
      marketCount: 6,
      product: {
        ru: 'Кондитерские изделия · Шоколадное драже',
        zh: '糖果制品 · 巧克力糖豆（400+ SKU）',
        en: 'Confectionery · Chocolate Dragee (400+ SKUs)'
      },
      entity: {
        ru: 'ПКФ «Ягода Же»',
        zh: 'PKF Yagoda Zhe',
        en: 'PKF Yagoda Zhe'
      },
      abstract: {
        ru: 'Экспортная стратегия по 400+ SKU: отбор приоритетных рынков, 142 импортёра, контракты СТМ и каналы Duty Free.',
        zh: '400+ SKU 糖果出口战略：核心市场筛选、142 家进口商库、OEM 代工与免税渠道。',
        en: 'Export strategy across 400+ SKUs: priority markets, 142 importers, private-label contracts, and Duty Free.'
      },
      counterparties: {
        ru: 'Сетевой ритейл · Кондитерские импортёры · Duty Free',
        zh: '连锁商超 · 糖果进口商 · 免税渠道',
        en: 'Retail Chains · Confectionery Importers · Duty Free'
      },
      strategies: {
        ru: 'Дистрибуция · СТМ · Халяль',
        zh: '分销 · 代工 · 清真',
        en: 'Distribution · PrivateLabel · Halal'
      },
      logistics: {
        ru: 'Море · ЖД · Авто · Авиа',
        zh: '海运 · 铁路 · 汽运 · 空运',
        en: 'Sea · Rail · Road · Air'
      },
      url: GH_EXP + 'yagodazhe/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_EXP + 'yagodazhe/mkt-1f09.pdf',
        strategy: GH_EXP + 'yagodazhe/str-1f09.pdf',
        importers: GH_EXP + 'yagodazhe/imp-1f09.pdf',
        exhib: GH_EXP + 'yagodazhe/cal-1f09.pdf'
      },
      codesHash: {
        '8d3acf5ff913d681f315f0af904a12dc403feac98332e746c62819b5865703ec': 'preview',
        '10ac91d4f47327243d6d8edee3f69d9eb51df29fd35eaf239c79dd0a2fa86809': 'vip'
      },
      themes: ['markets', 'counterparties', 'strategy', 'tnved']
    },
    {
      id: 'seitan',
      dir: 'export',
      sector: 'fmcg',
      hsCode: 'HS 1601 · 2106',
      hs4: ['1601', '2106'],
      markets: [
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇦🇪', code: 'AE' },
        { flag: '🇮🇩', code: 'ID' },
        { flag: '🇮🇳', code: 'IN' }
      ],
      marketCount: 4,
      product: {
        ru: 'Plant-based продукция и сейтан',
        zh: '植物基蛋白肉与面筋制品',
        en: 'Plant-Based Meat & Seitan'
      },
      entity: {
        ru: 'ООО «Высший Вкус»',
        zh: 'Vysshiy Vkus 有限责任公司',
        en: 'Vysshiy Vkus LLC'
      },
      abstract: {
        ru: 'Вывод замороженного растительного белка (-18 °C) на рынки КНР и MENA: план сертификации и расчёт CIF.',
        zh: '冷冻植物蛋白（-18 °C）进入中国与中东市场方案：合规认证规划与 CIF 成本测算。',
        en: 'Frozen plant-protein (-18 °C) entry into China & MENA: certification roadmap and CIF margin model.'
      },
      counterparties: {
        ru: 'Специализированные байеры · HoReCa · Эко-ритейл',
        zh: '植物基专业采购商 · 餐饮 · 健康零售',
        en: 'Specialty Buyers · HoReCa · Health Retail'
      },
      strategies: {
        ru: 'Ниша · Сертификация · Реэкспорт',
        zh: '细分 · 认证 · 转口',
        en: 'Niche · Certification · Reexport'
      },
      logistics: {
        ru: 'Море · Авто · Море+ЖД',
        zh: '海运 · 汽运 · 海铁联运',
        en: 'Sea · Road · Sea+Rail'
      },
      url: GH_EXP + 'seitan/',
      reportExt: 'PDF',
      pdfs: {
        markets: GH_EXP + 'seitan/mkt-dd77.pdf',
        strategy: GH_EXP + 'seitan/str-dd77.pdf',
        importers: GH_EXP + 'seitan/imp-dd77.pdf',
        exhib: GH_EXP + 'seitan/cal-dd77.pdf'
      },
      codesHash: {
        '9797d25d18a14e522d1bbac421ad1905139dfbb835121a73fc8480e377b35410': 'preview',
        '520113ed27db3a347a0f2d18c9dd281a47fee64e24ae6cd9b5b811d23077c175': 'vip',
        'f9b494832841f7271625dc8448f5d6d6e020a8d32e385635f3820f35d35d156b': 'full'
      },
      themes: ['markets', 'counterparties', 'strategy', 'tnved']
    },
    {
      id: 'shop-seitan',
      dir: 'export',
      sector: 'fmcg',
      hsCode: 'HS 1601 · 2106',
      hs4: ['1601', '2106'],
      markets: [
        { flag: '🇦🇪', code: 'AE' },
        { flag: '🇨🇳', code: 'CN' },
        { flag: '🇸🇦', code: 'SA' }
      ],
      marketCount: 3,
      product: {
        ru: 'Экспортная витрина образцов · Сейтан',
        zh: '植物基产品 B2B 样品展示目录',
        en: 'Plant-Based B2B Sample Catalog'
      },
      entity: {
        ru: 'ООО «Высший Вкус»',
        zh: 'Vysshiy Vkus 有限责任公司',
        en: 'Vysshiy Vkus LLC'
      },
      abstract: {
        ru: 'Интерактивный B2B-каталог для выставок (Gulfood / SIAL): сбор корзины образцов со стенда и генерация PDF-заявки.',
        zh: '面向展会（Gulfood / SIAL）的交互式 B2B 样品目录：现场选样并生成 PDF 申请单。',
        en: 'Interactive trade-show B2B catalog (Gulfood / SIAL): sample basket builder and instant PDF request.'
      },
      counterparties: {
        ru: 'Оптовые байеры · Выставочные контакты',
        zh: '批发采购商 · 展会买家',
        en: 'Wholesale Buyers · Trade-Fair Leads'
      },
      strategies: {
        ru: 'Конверсия · Образцы · Выставки',
        zh: '转化 · 样品 · 展会',
        en: 'Conversion · Samples · Exhibitions'
      },
      logistics: {
        ru: 'Авиа · Авто',
        zh: '空运 · 汽运',
        en: 'Air · Road'
      },
      url: GH_EXP + 'shop/Seitan/',
      themes: ['auto', 'counterparties', 'strategy']
    }
  ];

  let currentLang = loadStorage(LANG_KEY, 'ru');
  if (!I18N[currentLang]) currentLang = 'ru';
  let unlockedLevels = loadJsonStorage(UNLOCK_KEY, {});
  let activeFilter = 'all';
  let activeTheme = null;
  let searchQuery = '';
  let hoveredProjId = null;
  let pinnedProjId = null;
  let calDate = new Date();

  function loadStorage(k, fallback) {
    try { return localStorage.getItem(k) || fallback; } catch (_) { return fallback; }
  }

  function loadJsonStorage(k, fallback) {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) { return fallback; }
  }

  function saveUnlock(pid, level) {
    unlockedLevels[pid] = level;
    try { localStorage.setItem(UNLOCK_KEY, JSON.stringify(unlockedLevels)); } catch (_) {}
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || key;
  }

  function levelNum(lvl) {
    if (lvl === 'full') return 3;
    if (lvl === 'vip') return 2;
    if (lvl === 'preview') return 1;
    return 0;
  }

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function projectMatches(p) {
    if (activeFilter.startsWith('dir:') && p.dir !== activeFilter.slice(4)) return false;
    if (activeFilter.startsWith('sec:') && p.sector !== activeFilter.slice(4)) return false;
    if (activeTheme && !p.themes.includes(activeTheme)) return false;
    if (searchQuery) {
      const hay = [
        p.product[currentLang],
        p.product.ru,
        p.product.en,
        p.entity[currentLang],
        p.entity.ru,
        p.hsCode,
        p.hs4.join(' '),
        p.markets.map(m => m.code).join(' '),
        p.abstract[currentLang]
      ].join(' ').toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  }

  function initCounts() {
    const counts = {
      all: PROJECTS.length,
      'dir:auto': PROJECTS.filter(p => p.dir === 'auto').length,
      'dir:import': PROJECTS.filter(p => p.dir === 'import').length,
      'dir:export': PROJECTS.filter(p => p.dir === 'export').length,
      'sec:b2b': PROJECTS.filter(p => p.sector === 'b2b').length,
      'sec:fmcg': PROJECTS.filter(p => p.sector === 'fmcg').length
    };
    document.querySelectorAll('.f-btn').forEach(btn => {
      const sp = btn.querySelector('.cnt');
      const k = btn.dataset.filter;
      if (sp && counts[k] != null) sp.textContent = counts[k];
    });
    const kProj = document.getElementById('kpi-proj');
    const kRep = document.getElementById('kpi-reports');
    if (kProj) kProj.textContent = PROJECTS.length;
    if (kRep) kRep.textContent = PROJECTS.reduce((s, p) => s + (p.pdfs ? 4 : 0), 0);
  }

  function formatMarketsLine(markets) {
    return markets.map(m => `${m.flag} ${m.code}`).join(' · ');
  }

  function renderProjectRow(p) {
    const L = I18N[currentLang];
    const match = projectMatches(p);
    const dirCls = p.dir === 'auto' ? 'auto' : p.dir === 'import' ? 'imp' : 'exp';
    const mktText = `${p.marketCount} ${L.marketsWord(p.marketCount)}`;

    let dashHtml = '';
    if (p.dir === 'auto') {
      dashHtml = `<div class="dash-stack">
        <a class="open-btn primary" href="${p.serverUrl}" target="_blank" rel="noopener">сервер.ЗАВОД О2</a>
        <a class="open-btn demo-btn" href="${p.demoUrl}" target="_blank" rel="noopener">web.DEMO</a>
      </div>`;
    } else {
      const btnCls = p.dir === 'import' ? 'open-btn imp' : 'open-btn';
      dashHtml = `<div class="dash-stack">
        <a class="${btnCls}" href="${p.url}" target="_blank" rel="noopener">${L.openDashboard}</a>
        <span class="open-sub">${L.openSubGh}</span>
      </div>`;
    }

    let docsHtml = '';
    if (p.pdfs) {
      const ext = p.reportExt || 'PDF';
      const unlockedLvl = unlockedLevels[p.id] || null;
      const lNum = levelNum(unlockedLvl);
      const impKey = p.dir === 'import' ? 'factories' : 'importers';

      const docItems = [
        { key: 'markets',   label: L.docNames.markets,   url: p.pdfs.markets,   min: 1 },
        { key: 'strategy',  label: L.docNames.strategy,  url: p.pdfs.strategy,  min: 2 },
        { key: 'importers', label: L.docNames[impKey],   url: p.pdfs.importers, min: 2 },
        { key: 'exhib',     label: L.docNames.exhib,     url: p.pdfs.exhib,     min: 1 }
      ];

      const promoControl = unlockedLvl
        ? `<div class="promo-mini">
             <input class="promo-mini-input is-ok" type="text" data-promo-for="${p.id}" value="${unlockedLvl.toUpperCase()}" readonly aria-label="Promo status">
             <span class="promo-lvl">${unlockedLvl.toUpperCase()}</span>
           </div>`
        : `<div class="promo-mini">
             <input class="promo-mini-input" type="text" data-promo-for="${p.id}" placeholder="${L.promoPlaceholder}" maxlength="28" autocomplete="off" aria-label="${L.promoPlaceholder}">
             <button type="button" class="promo-mini-btn" data-promo-apply="${p.id}">${L.promoOk}</button>
           </div>`;

      const buttonsHtml = docItems.map(d => {
        const active = lNum >= d.min;
        if (active) {
          return `<a class="pdf-btn" data-ext="${ext}" href="${d.url}" target="_blank" rel="noopener">${d.label}</a>`;
        }
        return `<button type="button" class="pdf-btn is-locked" data-locked-for="${p.id}" title="${L.promoLockedTitle}">${d.label}</button>`;
      }).join('');

      docsHtml = `<div class="docs-box">${promoControl}<div class="pdf-group">${buttonsHtml}</div></div>`;
    } else if (p.demoQuick) {
      docsHtml = `<div class="docs-box"><div class="alt-links">${p.demoQuick.map(q =>
        `<a class="mini-link" href="${q.url}" target="_blank" rel="noopener">${q.label[currentLang]}</a>`
      ).join('')}</div><div class="mini-note">🔒 ${L.demoAdminNote}</div></div>`;
    } else {
      docsHtml = `<div class="mini-note">${L.sampleNote}</div>`;
    }

    const rowCls = [
      'proj-row',
      'dir-' + dirCls,
      p.featured ? 'featured' : '',
      !match ? 'dimmed' : '',
      hoveredProjId === p.id ? 'lit' : '',
      pinnedProjId === p.id ? 'pinned' : ''
    ].filter(Boolean).join(' ');

    return `<tr class="${rowCls}" data-pid="${p.id}">
      <td class="c-proj">
        <div class="p-top-meta">
          <span class="tag ${dirCls}">${L.dirLabels[p.dir]}</span>
          <span class="tag hs">${p.hsCode}</span>
        </div>
        <div class="p-title">${p.product[currentLang]}</div>
      </td>
      <td class="c-desc">
        <div class="mkt-line">
          <span class="mkt-flags">${formatMarketsLine(p.markets)}</span>
          <span class="mkt-cnt ${dirCls}">${mktText}</span>
        </div>
        <div class="desc-main">${p.abstract[currentLang]}</div>
        <div class="entity-line">${p.entity[currentLang]}</div>
      </td>
      <td class="c-open">${dashHtml}</td>
      <td class="c-pdfs">${docsHtml}</td>
    </tr>`;
  }

  function renderMatrix() {
    const L = I18N[currentLang];
    const tbody = document.getElementById('matrix-body');
    const visible = PROJECTS.filter(projectMatches);

    const parts = [`${L.shownWord} ${visible.length} ${L.ofWord} ${PROJECTS.length}`];
    if (activeTheme) {
      const th = THEMES.find(x => x.id === activeTheme);
      if (th) parts.push(`${L.themeWord}: ${th.label[currentLang]}`);
    }
    if (searchQuery) parts.push(`${L.searchWord}: «${searchQuery}»`);
    if (!activeTheme && !searchQuery) parts.push(L.pinHint);
    document.getElementById('matrix-counter').textContent = parts.join(' · ');

    const isFiltering = activeFilter !== 'all' || !!activeTheme || !!searchQuery;
    const dirs = ['auto', 'import', 'export'];
    const grpClsMap = { auto: 'g-auto', import: 'g-imp', export: 'g-exp' };

    let html = '';
    for (const d of dirs) {
      const grpProjects = PROJECTS.filter(p => p.dir === d);
      const matchedInGrp = grpProjects.filter(projectMatches);
      if (isFiltering && !matchedInGrp.length) continue;
      const rowsToRender = isFiltering ? matchedInGrp : grpProjects;
      const gInfo = L.groupLabels[d];
      html += `<tr class="group-row ${grpClsMap[d]}">
        <td colspan="4">${gInfo.title} (${rowsToRender.length}) <span class="g-desc">— ${gInfo.desc}</span></td>
      </tr>`;
      html += rowsToRender.map(renderProjectRow).join('');
    }

    if (!html) {
      html = `<tr><td colspan="4" style="text-align:center;padding:24px;color:var(--muted);font-family:var(--mono)">${L.emptyMatrix}</td></tr>`;
    }
    tbody.innerHTML = html;

    tbody.querySelectorAll('tr[data-pid]').forEach(tr => {
      tr.addEventListener('mouseenter', () => {
        hoveredProjId = tr.dataset.pid;
        updateMapHighlight();
        renderInsight();
      });
      tr.addEventListener('mouseleave', () => {
        hoveredProjId = null;
        updateMapHighlight();
        renderInsight();
      });
      tr.addEventListener('click', (e) => {
        if (e.target.closest('a, button, input')) return;
        pinnedProjId = (pinnedProjId === tr.dataset.pid) ? null : tr.dataset.pid;
        renderMatrix();
        updateMapHighlight();
        renderInsight();
      });
    });

    tbody.querySelectorAll('[data-promo-apply]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        verifyPromo(btn.dataset.promoApply);
      });
    });

    tbody.querySelectorAll('input[data-promo-for]').forEach(inp => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          verifyPromo(inp.dataset.promoFor);
        }
      });
    });

    tbody.querySelectorAll('[data-locked-for]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.dataset.lockedFor;
        const inp = tbody.querySelector(`input[data-promo-for="${pid}"]`);
        if (inp) {
          inp.focus();
          inp.classList.add('is-err');
          setTimeout(() => inp.classList.remove('is-err'), 650);
        }
      });
    });
  }

  async function verifyPromo(pid) {
    const proj = PROJECTS.find(p => p.id === pid);
    const inp = document.querySelector(`input[data-promo-for="${pid}"]`);
    if (!proj || !proj.codesHash || !inp) return;

    const raw = (inp.value || '').trim().toUpperCase();
    if (!raw) {
      inp.focus();
      return;
    }

    const digest = await sha256Hex(raw);
    const level = proj.codesHash[digest];
    if (level) {
      saveUnlock(pid, level);
      renderMatrix();
    } else {
      inp.classList.add('is-err');
      setTimeout(() => inp.classList.remove('is-err'), 900);
    }
  }

  function renderSvgMap() {
    const L = I18N[currentLang];
    const box = document.getElementById('svg-box');

    const dirs = [
      { id: 'auto',   label: L.mapDirs.auto,   sub: `1 ${L.casesWord(1)}`, y: 24,  h: 52, color: '#990F3D', fill: '#FCEBF0' },
      { id: 'import', label: L.mapDirs.import, sub: `4 ${L.casesWord(4)}`, y: 100, h: 64, color: '#1D4E89', fill: '#EBF2FA' },
      { id: 'export', label: L.mapDirs.export, sub: `7 ${L.casesWord(7)}`, y: 184, h: 72, color: '#0D7680', fill: '#E7F4F5' }
    ];
    const secs = [
      { id: 'b2b',  label: L.mapSecs.b2b,  sub: 'CRM · CHEM · GAS · FE', y: 44,  h: 76, color: '#262A33', fill: '#F1ECE6' },
      { id: 'fmcg', label: L.mapSecs.fmcg, sub: 'WPC · DAIRY · NUTS · PLANT', y: 150, h: 86, color: '#2D6A4F', fill: '#EAF3EE' }
    ];
    const themeNodes = THEMES.map((th, i) => ({
      ...th,
      y: 12 + i * 42,
      h: 34,
      cnt: PROJECTS.filter(p => p.themes.includes(th.id)).length
    }));

    const dirSecPairs = [];
    for (const d of dirs) {
      for (const s of secs) {
        const ps = PROJECTS.filter(p => p.dir === d.id && p.sector === s.id);
        if (ps.length) dirSecPairs.push({ d, s, pids: ps.map(p => p.id), cnt: ps.length });
      }
    }
    const secThemePairs = [];
    for (const s of secs) {
      for (const th of themeNodes) {
        const ps = PROJECTS.filter(p => p.sector === s.id && p.themes.includes(th.id));
        if (ps.length) secThemePairs.push({ s, th, pids: ps.map(p => p.id), cnt: ps.length });
      }
    }

    const curve = (x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2;
      return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
    };

    let svg = `<svg viewBox="0 0 462 268" role="img" aria-label="${t('sec.map')}">`;
    svg += `
      <text x="68" y="9" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#66605C" letter-spacing="0.8">${L.mapCols[0]}</text>
      <text x="224" y="9" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#66605C" letter-spacing="0.8">${L.mapCols[1]}</text>
      <text x="384" y="9" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#66605C" letter-spacing="0.8">${L.mapCols[2]}</text>
    `;

    for (const l of dirSecPairs) {
      const x1 = 126, y1 = l.d.y + l.d.h / 2, x2 = 166, y2 = l.s.y + l.s.h / 2;
      svg += `<path class="m-link" data-pids="${l.pids.join(',')}" d="${curve(x1, y1, x2, y2)}" style="stroke-width:${1 + l.cnt * 0.45}"/>`;
    }
    for (const l of secThemePairs) {
      const x1 = 282, y1 = l.s.y + l.s.h / 2, x2 = 314, y2 = l.th.y + l.th.h / 2;
      svg += `<path class="m-link" data-pids="${l.pids.join(',')}" d="${curve(x1, y1, x2, y2)}" style="stroke-width:${0.9 + l.cnt * 0.35}"/>`;
    }

    for (const d of dirs) {
      svg += `<g class="m-node" data-kind="dir" data-id="${d.id}">
        <rect x="8" y="${d.y}" width="118" height="${d.h}" rx="2" fill="${d.fill}" stroke="${d.color}" stroke-width="1.2"/>
        <rect x="8" y="${d.y}" width="4" height="${d.h}" fill="${d.color}"/>
        <text x="19" y="${d.y + d.h / 2 - 3}" font-family="Playfair Display, Noto Serif SC, Georgia, serif" font-size="11.5" font-weight="700" fill="#1A1816">${d.label}</text>
        <text x="19" y="${d.y + d.h / 2 + 12}" font-family="IBM Plex Mono, monospace" font-size="9.2" fill="#66605C">${d.sub}</text>
      </g>`;
    }

    for (const s of secs) {
      svg += `<g class="m-node" data-kind="sec" data-id="${s.id}">
        <rect x="166" y="${s.y}" width="116" height="${s.h}" rx="2" fill="${s.fill}" stroke="${s.color}" stroke-width="1.2"/>
        <rect x="166" y="${s.y}" width="4" height="${s.h}" fill="${s.color}"/>
        <text x="177" y="${s.y + s.h / 2 - 4}" font-family="Playfair Display, Noto Serif SC, Georgia, serif" font-size="11.5" font-weight="700" fill="#1A1816">${s.label}</text>
        <text x="177" y="${s.y + s.h / 2 + 11}" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#66605C">${s.sub}</text>
      </g>`;
    }

    for (const th of themeNodes) {
      svg += `<g class="m-node" data-kind="theme" data-id="${th.id}">
        <rect x="314" y="${th.y}" width="142" height="${th.h}" rx="2" fill="#FFFDF9" stroke="${th.color}" stroke-width="1.1"/>
        <rect x="314" y="${th.y}" width="3.5" height="${th.h}" fill="${th.color}"/>
        <text x="323" y="${th.y + 14}" font-family="IBM Plex Sans, Noto Sans SC, sans-serif" font-size="9.8" font-weight="600" fill="#1A1816">${th.label[currentLang]}</text>
        <text x="323" y="${th.y + 26}" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#66605C">${th.cnt} ${L.casesWord(th.cnt)}</text>
      </g>`;
    }

    svg += `</svg>`;
    box.innerHTML = svg;

    box.querySelectorAll('.m-node').forEach(node => {
      node.addEventListener('click', () => {
        const kind = node.dataset.kind, id = node.dataset.id;
        if (kind === 'theme') {
          activeTheme = (activeTheme === id) ? null : id;
        } else if (kind === 'dir') {
          const target = 'dir:' + id;
          activeFilter = (activeFilter === target) ? 'all' : target;
        } else if (kind === 'sec') {
          const target = 'sec:' + id;
          activeFilter = (activeFilter === target) ? 'all' : target;
        }
        syncUI();
      });
    });
  }

  function updateMapHighlight() {
    const box = document.getElementById('svg-box');
    const focusId = hoveredProjId || pinnedProjId;
    const hp = focusId ? PROJECTS.find(p => p.id === focusId) : null;
    const activePids = new Set(hp ? [hp.id] : PROJECTS.filter(projectMatches).map(p => p.id));
    const isFiltered = !!hp || activeFilter !== 'all' || !!activeTheme || !!searchQuery;

    box.querySelectorAll('.m-link').forEach(path => {
      const pids = path.dataset.pids.split(',');
      const hit = pids.some(id => activePids.has(id));
      path.classList.toggle('active', isFiltered && hit);
      path.classList.toggle('dim', isFiltered && !hit);
    });

    box.querySelectorAll('.m-node').forEach(node => {
      const kind = node.dataset.kind, id = node.dataset.id;
      let hit = true;
      if (isFiltered) {
        const activeList = PROJECTS.filter(p => activePids.has(p.id));
        if (kind === 'dir') hit = activeList.some(p => p.dir === id);
        else if (kind === 'sec') hit = activeList.some(p => p.sector === id);
        else if (kind === 'theme') hit = activeList.some(p => p.themes.includes(id));
      }
      const isSel = (kind === 'theme' && activeTheme === id) ||
                    (kind === 'dir' && activeFilter === 'dir:' + id) ||
                    (kind === 'sec' && activeFilter === 'sec:' + id);
      node.classList.toggle('active', isSel || (!!hp && hit));
      node.classList.toggle('dim', isFiltered && !hit);
    });

    const resetBtn = document.getElementById('map-reset');
    resetBtn.classList.toggle('show', activeFilter !== 'all' || !!activeTheme || !!searchQuery || !!pinnedProjId);
  }

  function uniqueTokens(list, separator) {
    const seen = new Set();
    const out = [];
    for (const item of list) {
      item.split(separator).map(s => s.trim()).filter(Boolean).forEach(val => {
        if (!seen.has(val)) {
          seen.add(val);
          out.push(val);
        }
      });
    }
    return out;
  }

  function renderInsight() {
    const L = I18N[currentLang];
    const focusId = hoveredProjId || pinnedProjId;
    const hp = focusId ? PROJECTS.find(p => p.id === focusId) : null;
    const list = hp ? [hp] : PROJECTS.filter(projectMatches);

    document.getElementById('ins-title').textContent = hp ? hp.product[currentLang] : L.insDefaultTitle;
    document.getElementById('ins-badge').textContent = hp
      ? `${pinnedProjId === hp.id && !hoveredProjId ? '📌 ' : ''}${L.dirLabels[hp.dir]} · ${L.secLabels[hp.sector]}`
      : `${list.length} / ${PROJECTS.length}`;

    const mktMap = new Map();
    list.forEach(p => p.markets.forEach(m => {
      if (!mktMap.has(m.code)) mktMap.set(m.code, `${m.flag} ${m.code}`);
    }));
    const marketsStr = Array.from(mktMap.values()).join(' · ') || '—';
    const cpStr = uniqueTokens(list.map(p => p.counterparties[currentLang]), '·').slice(0, 6).join(' · ') || '—';
    const stratStr = uniqueTokens(list.map(p => p.strategies[currentLang]), '·').slice(0, 7).join(' · ') || '—';

    const hsSet = new Set();
    list.forEach(p => p.hs4.forEach(c => hsSet.add(c)));
    const hs4Str = Array.from(hsSet).sort().join(', ') || '—';
    const logStr = uniqueTokens(list.map(p => p.logistics[currentLang]), '·').join(' · ') || '—';

    const rows = [
      { k: L.specTitles.markets,        v: marketsStr, mono: true },
      { k: L.specTitles.counterparties, v: cpStr,      mono: false },
      { k: L.specTitles.strategy,       v: stratStr,   mono: false },
      { k: L.specTitles.hs4,            v: hs4Str,     mono: true },
      { k: L.specTitles.logistics,      v: logStr,     mono: false }
    ];

    document.getElementById('spec-rows').innerHTML = rows.map(r => `
      <div class="spec-row">
        <span class="spec-k">${r.k}</span>
        <span class="spec-v ${r.mono ? 'mono' : ''}">${r.v}</span>
      </div>
    `).join('');

    const focusEl = document.getElementById('ins-focus');
    if (hp) {
      focusEl.innerHTML = `<strong>${L.insBriefLabel}</strong> ${hp.abstract[currentLang]}`;
    } else {
      focusEl.innerHTML = `<strong>${L.insFocusLabel}</strong> ${L.insFocusText}
        <div style="margin-top:3px;color:var(--muted);font-family:var(--mono);font-size:9.5px">${L.insTip}</div>`;
    }
  }

  function applyTranslations() {
    const L = I18N[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hans' : currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (k && typeof L[k] === 'string') el.textContent = L[k];
    });
    const si = document.getElementById('search-input');
    if (si) si.placeholder = L.searchPlaceholder;

    document.querySelectorAll('.lang-btn').forEach(btn => {
      const on = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function syncUI() {
    document.querySelectorAll('.f-btn').forEach(btn => {
      btn.classList.toggle('on', btn.dataset.filter === activeFilter);
    });
    renderMatrix();
    updateMapHighlight();
    renderInsight();
  }

  function setLang(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    applyTranslations();
    renderSvgMap();
    syncUI();
    updateClock();
    if (document.getElementById('cal-pop').classList.contains('open')) renderCalendar();
  }

  function updateClock() {
    const now = new Date();
    const loc = I18N[currentLang].dateLocale;
    const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const shortDate = now.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
    document.getElementById('live-time').textContent = timeStr + ' MSK';
    document.getElementById('header-date').textContent = dateStr;
    document.getElementById('cal-btn-label').textContent = shortDate;
  }

  function renderCalendar() {
    const L = I18N[currentLang];
    const y = calDate.getFullYear(), m = calDate.getMonth();
    const today = new Date();
    const monthName = calDate.toLocaleDateString(L.dateLocale, { month: 'long', year: 'numeric' });
    document.getElementById('cal-month-title').textContent = monthName;

    const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const prevDays = new Date(y, m, 0).getDate();

    let html = L.calDows.map((d, i) => `<div class="cal-dow ${i >= 5 ? 'wknd' : ''}">${d}</div>`).join('');
    for (let i = firstDow - 1; i >= 0; i--) {
      html += `<div class="cal-day dim">${prevDays - i}</div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dow = (firstDow + d - 1) % 7;
      const isToday = y === today.getFullYear() && m === today.getMonth() && d === today.getDate();
      html += `<div class="cal-day ${dow >= 5 ? 'wknd' : ''} ${isToday ? 'today' : ''}">${d}</div>`;
    }
    const rem = (7 - ((firstDow + daysInMonth) % 7)) % 7;
    for (let d = 1; d <= rem; d++) {
      html += `<div class="cal-day dim">${d}</div>`;
    }
    document.getElementById('cal-grid').innerHTML = html;
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  document.getElementById('filter-bar').addEventListener('click', e => {
    const btn = e.target.closest('.f-btn');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    syncUI();
  });

  document.getElementById('search-input').addEventListener('input', e => {
    searchQuery = (e.target.value || '').trim().toLowerCase();
    syncUI();
  });

  document.getElementById('map-reset').addEventListener('click', () => {
    activeFilter = 'all';
    activeTheme = null;
    searchQuery = '';
    pinnedProjId = null;
    const si = document.getElementById('search-input');
    if (si) si.value = '';
    syncUI();
  });

  const calToggle = document.getElementById('cal-toggle');
  const calPop = document.getElementById('cal-pop');
  calToggle.addEventListener('click', e => {
    e.stopPropagation();
    const open = !calPop.classList.contains('open');
    calPop.classList.toggle('open', open);
    calToggle.classList.toggle('on', open);
    calToggle.setAttribute('aria-expanded', String(open));
    if (open) renderCalendar();
  });
  document.getElementById('cal-prev').addEventListener('click', e => { e.stopPropagation(); calDate.setMonth(calDate.getMonth() - 1); renderCalendar(); });
  document.getElementById('cal-next').addEventListener('click', e => { e.stopPropagation(); calDate.setMonth(calDate.getMonth() + 1); renderCalendar(); });
  document.getElementById('cal-today').addEventListener('click', e => { e.stopPropagation(); calDate = new Date(); renderCalendar(); });

  document.addEventListener('click', e => {
    if (calPop.classList.contains('open') && !e.target.closest('#cal-pop') && !e.target.closest('#cal-toggle')) {
      calPop.classList.remove('open');
      calToggle.classList.remove('on');
      calToggle.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && calPop.classList.contains('open')) {
      calPop.classList.remove('open');
      calToggle.classList.remove('on');
      calToggle.setAttribute('aria-expanded', 'false');
    }
  });

  initCounts();
  applyTranslations();
  renderSvgMap();
  syncUI();
  updateClock();
  setInterval(updateClock, 1000);
})();