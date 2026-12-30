export default {
  title: "鹽語屋",
  description: "理性・溫柔・可愛",
  lang: "zh-Hant",
  label: "漢語",
  themeConfig: {
    nav: [
      { text: "首頁", link: "/zh-Hant/" },
      { text: "筆記", link: "/zh-Hant/notes/" },
      { text: "日誌", link: "/zh-Hant/posts/" },
      { text: "文章", link: "/zh-Hant/articles/" },
      { text: "教程", link: "/zh-Hant/tutorials/" },
      { text: "指南", link: "/zh-Hant/accessibility" },
    ],
    sidebar: {
      "/zh-Hant/notes/": [
        {
          text: "筆記",
          items: [{ text: "筆記首頁", link: "/zh-Hant/notes/" }],
        },
      ],
      "/zh-Hant/posts/": [
        {
          text: "日誌",
          items: [
            { text: "日誌目錄", link: "/zh-Hant/posts/" },
            { text: "2027 年曆", link: "/zh-Hant/posts/calendar-2027" },
          ],
        },
      ],
      "/zh-Hant/articles/": [
        {
          text: "文章",
          items: [
            { text: "文章首頁", link: "/zh-Hant/articles/" },
            { text: "辰交曆", link: "/zh-Hant/articles/chenjiao" },
          ],
        },
      ],
      "/zh-Hant/tutorials/": [
        {
          text: "教程",
          items: [{ text: "教程首頁", link: "/zh-Hant/tutorials/" }],
        },
        {
          text: "立直麻雀",
          collapsed: true,
          items: [
            { text: "序", link: "/zh-Hant/tutorials/riichi-mahjong/" },
            {
              text: "1. 規則",
              collapsed: true,
              items: [
                {
                  text: "1.1 基本機制",
                  link: "/zh-Hant/tutorials/riichi-mahjong/chapter-01/1",
                },
                {
                  text: "1.2 役、副露、局的進行",
                  link: "/zh-Hant/tutorials/riichi-mahjong/chapter-01/2",
                },
                {
                  text: "1.3 立直",
                  link: "/zh-Hant/tutorials/riichi-mahjong/chapter-01/3",
                },
              ],
            },
          ],
        },
      ],
    },
    editLink: {
      text: "在 GitHub 上編輯此頁",
      pattern: "https://github.com/TianSalt/TianSalt.github.io/edit/main/:path",
    },
    lastUpdated: {
      text: "最後更新於",
      formatOptions: {
        dateStyle: "medium",
        timeStyle: "short",
      },
    },
    docFooter: {
      prev: "上一頁",
      next: "下一頁",
    },
    outline: {
      label: "頁面導航",
    },
    returnToTopLabel: "返回頂部",
    sidebarMenuLabel: "菜單",
    darkModeSwitchLabel: "主題",
    lightModeSwitchTitle: "切換到淺色模式",
    darkModeSwitchTitle: "切換到深色模式",
    skipToContentLabel: "跳轉到主要內容",
    langMenuLabel: "多語言",
  },
};
