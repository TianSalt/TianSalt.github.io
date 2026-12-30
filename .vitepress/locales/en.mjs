export default {
  title: "Yányǔwū",
  description: "Rationalis, Mitis, Amabilis",
  lang: "en-US",
  label: "English",
  themeConfig: {
    nav: [
      { text: "Home", link: "/en/" },
      { text: "Notes", link: "/en/notes/" },
      { text: "Journal", link: "/en/posts/" },
      { text: "Articles", link: "/en/articles/" },
      { text: "Tutorials", link: "/en/tutorials/" },
      { text: "Guide", link: "/en/accessibility" },
    ],
    sidebar: {
      "/en/notes/": [
        {
          text: "Notes",
          items: [{ text: "Notes Home", link: "/en/notes/" }],
        },
      ],
      "/en/posts/": [
        {
          text: "Journal",
          items: [
            { text: "Journal Index", link: "/en/posts/" },
            { text: "2027 Calendar", link: "/en/posts/calendar-2027" },
          ],
        },
      ],
      "/en/articles/": [
        {
          text: "Articles",
          items: [
            { text: "Articles Home", link: "/en/articles/" },
            { text: "Chenjiao Calendar", link: "/en/articles/chenjiao" },
          ],
        },
      ],
      "/en/tutorials/": [
        {
          text: "Tutorials",
          items: [{ text: "Tutorials Home", link: "/en/tutorials/" }],
        },
        {
          text: "<i>Rīchi</i> Mahjong",
          collapsed: true,
          items: [
            { text: "Introduction", link: "/en/tutorials/riichi-mahjong/" },
            {
              text: "1. Rules",
              collapsed: true,
              items: [
                {
                  text: "1.1 Basic Mechanics",
                  link: "/en/tutorials/riichi-mahjong/chapter-01/1",
                },
                {
                  text: "1.2 <i>Yaku</i>, Calls, and Rounds",
                  link: "/en/tutorials/riichi-mahjong/chapter-01/2",
                },
                {
                  text: "1.3 <i>Rīchi</i>",
                  link: "/en/tutorials/riichi-mahjong/chapter-01/3",
                },
              ],
            },
          ],
        },
        {
          text: "Cryptography",
          collapsed: true,
          items: [
            { text: "Preface", link: "/en/tutorials/cryptography/" },
            {
              text: "1. Introduction",
              collapsed: true,
              items: [
                {
                  text: "1.1 Cryptography in a Nutshell",
                  link: "/en/tutorials/cryptography/chapter-01/1",
                },
                {
                  text: "1.2 A Brief History of Ciphers",
                  link: "/en/tutorials/cryptography/chapter-01/2",
                },
                {
                  text: "1.3 A Discrete Probability Toolbox",
                  link: "/en/tutorials/cryptography/chapter-01/3",
                },
              ],
            },
            {
              text: "2. Perfect Secrecy and Stream Ciphers",
              collapsed: true,
              items: [
                {
                  text: "2.1 Perfect Secrecy and the One-Time Pad",
                  link: "/en/tutorials/cryptography/chapter-02/1",
                },
                {
                  text: "2.2 Stream Ciphers and Pseudorandom Generators",
                  link: "/en/tutorials/cryptography/chapter-02/2",
                },
                {
                  text: "2.3 Attacks on Stream Ciphers and the One-Time Pad",
                  link: "/en/tutorials/cryptography/chapter-02/3",
                },
                {
                  text: "2.4 Real-World Stream Ciphers",
                  link: "/en/tutorials/cryptography/chapter-02/4",
                },
              ],
            },
          ],
        },
      ],
    },
    editLink: {
      text: "Edit this page on GitHub",
      pattern: "https://github.com/TianSalt/TianSalt.github.io/edit/main/:path",
    },
    lastUpdated: {
      text: "Last updated",
      formatOptions: {
        dateStyle: "medium",
        timeStyle: "short",
      },
    },
    docFooter: {
      prev: "Previous",
      next: "Next",
    },
    outline: {
      label: "On this page",
    },
    returnToTopLabel: "Return to top",
    sidebarMenuLabel: "Menu",
    darkModeSwitchLabel: "Theme",
    lightModeSwitchTitle: "Switch to light theme",
    darkModeSwitchTitle: "Switch to dark theme",
    skipToContentLabel: "Skip to main content",
    langMenuLabel: "Change language",
  },
};
