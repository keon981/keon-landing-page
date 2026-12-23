export const languages = {
  'zh-TW': '中',
  'en': 'EN',
}

export const defaultLang = 'zh-TW'

export const translations = {
  'zh-TW': {
    seo: {
      title: 'Keon Ke',
      description: 'Keon Ke— 網頁前端工程師。3 年 React / TypeScript / Vite 經驗，專注醫療影像系統與高效能後台介面。',
      ogTitle: '柯均翰 Keon Ke｜網頁前端工程師',
      ogDescription: '3 年 React / TypeScript / Vite 經驗，專注醫療影像系統與高效能後台介面。',
    },
    nav: {
      about: '關於',
      skills: '技能',
      experience: '經歷',
      projects: '專案',
      cta: '聯絡我',
      openMenu: '開啟選單',
    },
    hero: {
      greeting: '你好！',
      name: '我是柯均翰',
      roles: [
        '網頁前端工程師',
        'React 開發者',
      ],
      intro: '約 3 年前端開發經驗，能獨立負責專案從需求規劃到上線的完整流程。熟練 React、Next.js 與 TypeScript，專注開發後台管理系統，重視程式的可維護性與載入效能，並具備以 Storybook 建立元件庫與模組化架構的實務經驗。熟悉 Figma 與設計規範，能協助優化互動體驗、銜接產品需求與開發實務；擅長 RESTful API 串接與複雜非同步資料流處理，並善用 Claude Code 等 AI 工具加速開發、檢查程式碼品質，協助 code review 與文件產出。',
      badgeRole: 'Frontend Dev',
      badgeYears: '3+ yrs ✦',
      cta: '聯絡我',
    },
    skills: {
      title: '技能',
    },
    experience: {
      title: '工作經歷',
      present: '現在',
      efai: {
        role: '前端工程師',
        company: '長佳智能股份有限公司',
        bullets: [
          '專案主導與從 0 到 1 交付：獨立主導前端架構規劃、框架選型與模組化設計，負責核心介面實作、複雜互動邏輯開發與 API 串接，推進多項產品從 Prototype 原型驗證、MVP 開發到正式上線。',
          'DICOM 醫療影像系統開發：負責 DICOM 醫療影像系統之迭代開發與維護，實作符合 DICOM 協定之醫療影像顯示、儲存、傳輸，以及影像篩選、數位操作與精準量測等高複雜度互動功能，大幅提升臨床判讀之操作流暢度。',
          'Design System 與元件庫建置：建立並維護跨產品線的共用 UI 元件庫（Component Library）、Design System 與前端開發規範，統一多項產品的視覺與程式碼品質，減少重複開發成本並提升團隊交付效率。',
          '跨領域團隊協作與體驗優化：與 UI/UX 設計師及放射師緊密協作，將專業醫療流程與 AI 模型輸出轉化為直覺的前端視覺化介面，持續迭代多項醫療軟體產品以優化診斷效率與使用者體驗。',
          '系統設計與 API 規格制定：參與前期技術需求分析與可行性評估，與後端工程師共同制定系統架構與 API 串接規格，並撰寫結構化技術文件，確保前後端高效協作與系統可維護性。',
        ],
      },
    },
    projects: {
      title: '專案作品',
      code: '程式碼',
      demo: '展示',
      items: {
        p1: {
          title: '癌症放射治療 AI ',
          desc: '長佳智能公司產品',
        },
        p2: {
          title: 'Kreads 社群平台',
          desc: '以 GitHub Issues 儲存內容的 Threads 風格多人社群，貼文、留言、按讚分別對應 Issue、Comment、Reaction，支援邀請制註冊與 Markdown 發文。',
        },
        p3: {
          title: 'Kreads 管理後台',
          desc: 'Kreads 的管理後台，提供使用者、邀請碼與登入活動的統計圖表，以及使用者與邀請碼管理，並依角色控管可見資料。',
        },
      },
    },
    footer: {
      title: '',
      quickLinks: '快速連結',
      email: '寫信給我',
      copyright: '© {{year}} 柯均翰',
    },
  },
  'en': {
    seo: {
      title: 'Keon Ke',
      description: 'Keon Ke — Front-End Engineer. 3 years of React / TypeScript / Vite experience, focused on medical imaging systems and high-performance admin interfaces.',
      ogTitle: 'Keon Ke | Front-End Engineer',
      ogDescription: '3 years of React / TypeScript / Vite experience, focused on medical imaging systems and high-performance admin interfaces.',
    },
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      cta: 'Get in Touch',
      openMenu: 'Open menu',
    },
    hero: {
      greeting: 'Hello!',
      name: 'I\'m Keon Ke',
      roles: [
        'Front-End Engineer',
        'React Developer',
      ],
      intro: 'Front-end developer with about 3 years of experience owning projects end to end, from requirements planning to launch. Proficient in React, Next.js and TypeScript, I focus on admin systems with an emphasis on maintainability and load performance, and have hands-on experience building component libraries and modular architectures with Storybook. I work with Figma and design systems to refine interactions and bridge product needs with engineering, handle RESTful API integration and complex async data flows, and use AI coding tools like Claude Code to speed up development, improve code quality, and support code reviews and documentation.',
      badgeRole: 'Frontend Dev',
      badgeYears: '3+ yrs ✦',
      cta: 'Get in Touch!',
    },
    skills: {
      title: 'Skills',
    },
    experience: {
      title: 'Work Experience',
      present: 'Present',
      efai: {
        role: 'Front-End Engineer',
        company: 'Ever Fortune.AI Co., Ltd.',
        bullets: [
          'Project Ownership & 0-to-1 Delivery: Independently led front-end architecture planning, framework selection and modular design; implemented core interfaces, complex interaction logic and API integrations, driving multiple products from prototype validation and MVP development to production launch.',
          'DICOM Medical Imaging System: Developed and maintained a DICOM medical imaging system, implementing DICOM-compliant image display, storage and transfer, along with highly interactive features such as image filtering, digital manipulation and precise measurement, significantly improving the smoothness of clinical image reading.',
          'Design System & Component Library: Built and maintained a shared UI component library, design system and front-end development guidelines across product lines, unifying visual and code quality across products, reducing duplicated effort and accelerating team delivery.',
          'Cross-Functional Collaboration & UX Optimization: Worked closely with UI/UX designers and clinical professionals to turn complex medical workflows and AI model outputs into intuitive front-end visualizations, continuously iterating on medical software products to improve diagnostic efficiency and user experience.',
          'System Design & API Specification: Took part in early-stage technical requirement analysis and feasibility assessments, co-defined system architecture and API specifications with back-end engineers, and wrote structured technical documentation to ensure efficient front-end/back-end collaboration and long-term maintainability.',
        ],
      },
    },
    projects: {
      title: 'Projects',
      code: 'Code',
      demo: 'Live Demo',
      items: {
        p1: {
          title: 'Radiotherapy AI',
          desc: 'EFAI Projects',
        },
        p2: {
          title: 'Kreads Social',
          desc: 'A Threads-style multi-user social platform that stores content in GitHub Issues — posts, replies and likes map to Issues, Comments and Reactions, with invite-only sign-up and Markdown posting.',
        },
        p3: {
          title: 'Kreads Dashboard',
          desc: 'Admin dashboard for Kreads with stats and trend charts for users, invites and sign-ins, plus user and invite code management with role-based data access.',
        },
      },
    },
    footer: {
      title: 'Get in Touch!',
      quickLinks: 'Quick Links',
      email: 'Email Me',
      copyright: '© {{year}} Keon Ke',
    },
  },
}
