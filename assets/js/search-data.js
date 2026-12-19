// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "news-sparkles-wavediff-has-been-accepted-to-cvpr-2023",
          title: ':sparkles: WaveDiff has been accepted to CVPR 2023.',
          description: "",
          section: "News",},{id: "news-sparkles-anti-dreambooth-has-been-accepted-to-iccv-2023",
          title: ':sparkles: Anti-DreamBooth has been accepted to ICCV 2023.',
          description: "",
          section: "News",},{id: "news-baby-chick-i-started-my-phd-studies-at-cornell-university",
          title: ':baby_chick: I started my PhD studies at Cornell University.',
          description: "",
          section: "News",},{id: "news-sparkles-dimsum-has-been-accepted-to-neurips-2024",
          title: ':sparkles: DiMSUM has been accepted to NeurIPS 2024.',
          description: "",
          section: "News",},{id: "news-sparkles-self-corrected-flow-distillation-has-been-accepted-to-aaai-2025",
          title: ':sparkles: Self-Corrected Flow Distillation has been accepted to AAAI 2025.',
          description: "",
          section: "News",},{id: "news-sparkles-discrete-diffusion-guidance-has-been-accepted-to-iclr-2025",
          title: ':sparkles: Discrete Diffusion Guidance has been accepted to ICLR 2025.',
          description: "",
          section: "News",},{id: "news-sunny-i-have-joined-apple-aiml-as-a-research-intern-working-with-haoxuan-you",
          title: ':sunny: I have joined Apple AIML as a research intern, working with Haoxuan...',
          description: "",
          section: "News",},{id: "news-sparkles-e2d2-has-been-accepted-to-neurips-2025",
          title: ':sparkles: E2D2 has been accepted to NeurIPS 2025.',
          description: "",
          section: "News",},{id: "news-sparkles-hyperct-has-been-accepted-to-midl-2026",
          title: ':sparkles: HyperCT has been accepted to MIDL 2026.',
          description: "",
          section: "News",},{id: "news-sparkles-raster2seq-and-prox-e-have-been-accepted-to-siggraph-2026",
          title: ':sparkles: Raster2Seq and Prox-E have been accepted to SIGGRAPH 2026.',
          description: "",
          section: "News",},{id: "news-officially-a-phd-candidate-yay",
          title: '🎓 Officially a PhD candidate! Yay!!!',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("https://drive.google.com/file/d/1vEGV4rpggJ3dBl0McjAW7s0-hbYQW59o/view?usp=sharing", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%69%65%6E%68%61%6F%70%68%75%6E%67@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=KxSdvGoAAAAJ&hl=en", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/tienhaophung", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/tienhaophung", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/hao-pt", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
