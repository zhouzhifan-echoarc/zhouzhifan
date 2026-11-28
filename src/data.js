export const profile = {
  nameCn: "周芝帆",
  nameEn: "Zhou Zhifan",
  school: "汉江师范学院",
  major: "数字媒体艺术",
  status: "大三在读 · 求职中",
  email: "2231675918@qq.com",
  phone: "18635764585",
  location: "十堰 / 太原",
  descriptor: "Visual Designer & Digital Storyteller",
  statement: ["以共情感知生活，", "以视觉建立表达。"],
  intro:
    "我把观察、情绪和文化线索，转译成有节奏的视觉叙事。",
  aboutTitle: ["认真感受，", "也认真把事做完。"],
  about:
    "我是周芝帆，汉江师范学院数字媒体艺术专业大三学生。我的创作从人的感受出发，在平面视觉、影像剪辑与脚本创作之间寻找连接。作为 ENFJ，我习惯先理解人，再回应问题；关注文旅、品牌与年轻文化，擅长把抽象想法整理成有审美、也有执行力的视觉表达。",
  aboutEn:
    "I’m Zhifan, a third-year Digital Media Art student at Hanjiang Normal University. I create across graphic design, video editing and scriptwriting—starting with empathy, then building visual systems that carry both emotion and clear execution.",
  tags: ["认真", "审美", "热爱创意", "规划型"],
  skills: ["平面视觉", "影像剪辑", "脚本创作", "文旅表达", "品牌年轻化"]
};

export const capabilities = [
  {
    number: "01",
    title: "平面视觉",
    english: "Graphic Design",
    body: "从信息层级、字体、色彩与图像关系出发，建立有识别度的视觉语言。",
    short: "信息层级 × 图像关系 × 品牌识别"
  },
  {
    number: "02",
    title: "影像剪辑",
    english: "Video Editing",
    body: "用节奏、镜头与声音组织内容，让画面不仅被看见，也能被感受到。",
    short: "节奏 × 镜头 × 声音 × 叙事"
  },
  {
    number: "03",
    title: "脚本创作",
    english: "Scriptwriting",
    body: "从共情视角梳理叙事，把复杂的想法转译成更容易理解的故事。",
    short: "洞察 × 共情 × 内容转译"
  }
];

export const works = [
  {
    slug: "sound",
    number: "01",
    title: "声域无界",
    english: "Sound in Full",
    category: "Commercial Poster / Visual Design",
    short:
      "以黑金质感与三版海报拆解降噪、双连与可调节结构，让产品卖点形成清晰的视觉声场。",
    image: "/assets/sound.webp",
    alt: "声域无界黑金耳机三版海报作品"
  },
  {
    slug: null,
    number: "02",
    title: "构·影",
    english: "Form Study",
    category: "Visual Experiment / Triptych",
    short:
      "保留椅子的结构识别性，用纯色块、错位透视与几何切割重新解释三维形态。",
    image: "/assets/forms.webp",
    alt: "构·影椅子形态解构三联画作品"
  },
  {
    slug: "tide",
    number: "03",
    title: "潮起新纹",
    english: "Tide in Motion",
    category: "Pattern Design / Cultural Translation",
    short:
      "将水纹、青花与回旋线条重组，一静一动地转译传统纹样在当代语境中的生命力。",
    image: "/assets/tide.webp",
    alt: "潮起新纹青花与水纹当代转译作品"
  },
  {
    slug: "funcore",
    number: "04",
    title: "趣核",
    english: "Fun Core",
    category: "Illustration / Brand Visual",
    short:
      "用拟人化薯条角色和高密度街头涂鸦，把轻松、热烈的年轻能量变成品牌视觉。",
    image: "/assets/funcore.webp",
    alt: "趣核拟人化薯条与高密度涂鸦作品"
  }
];

export const caseStudies = {
  sound: {
    slug: "sound",
    next: "tide",
    theme: "light",
    index: "01",
    title: "声域无界",
    english: "SOUND IN FULL",
    eyebrow: "Commercial Poster / 3-Panel Series",
    lead: "MAKE THE INVISIBLE SOUND COME INTO VIEW.",
    intro:
      "面向头戴降噪耳机的电商宣传，以黑金质感、三版海报与清晰的主次层级，让降噪、双连与可调节结构不再停留在参数里。",
    image: "/assets/sound.webp",
    alt: "声域无界黑金耳机三版海报作品",
    meta: [
      ["ROLE", "视觉设计"],
      ["FORMAT", "三版海报"],
      ["STYLE", "黑金轻奢"]
    ],
    challengeTitle: ["让声音的参数，", "变成可见的吸引力。"],
    metrics: [
      ["52 dB", "降噪深度", "用深色肌理和动静对比建立静谧氛围。"],
      ["ONE ↔ TWO", "一机双连", "让双设备切换成为画面中最容易被理解的行动。"],
      ["FOLD & FIT", "伸缩结构", "通过透视与留白呈现耳机的结构自由度。"]
    ],
    processTitle: "从产品卖点，到三种视觉声场。",
    steps: [
      ["01", "建立产品主角", "以黑金背景托住产品高光，先让耳机成为视觉重心。"],
      ["02", "拆解三项卖点", "三版海报各自承担一个功能命题，避免信息拥挤。"],
      ["03", "统一商业语气", "用同一套字体与色温，让系列感与轻奢审美同时成立。"]
    ],
    closing: "03 × KEY VISUALS / ONE COMMERCIAL VOICE"
  },
  tide: {
    slug: "tide",
    next: "funcore",
    theme: "light",
    index: "02",
    title: "潮起新纹",
    english: "TIDE IN MOTION",
    eyebrow: "Cultural Pattern / Visual Experiment",
    lead: "传统纹样，不必停留在过去。",
    intro:
      "把水纹、青花与回旋曲线放进同一套视觉语法：一侧静谧克制，一侧鲜活流动。传统符号被拆解、重组，再以更年轻的节奏回到当代语境。",
    image: "/assets/tide.webp",
    alt: "潮起新纹青花与水纹当代转译作品",
    tags: ["青花意象", "水拱倒影", "当代转译"],
    quote: ["一静一动，", "让传统重新流动。"],
    method:
      "左侧提取青花与水拱倒影的沉静感，右侧用祥瑞纹样、彩色波点和回旋线条制造生命力。对比不是割裂，而是同时保留传统的厚度与当代的轻快。",
    closing: "让传统可辨认，也让它值得被重新观看。",
    closingNote: "国风元素的年轻化转译 / 传统符号的当代视觉实验"
  },
  funcore: {
    slug: "funcore",
    next: "sound",
    theme: "dark",
    index: "03",
    title: "趣核",
    english: "FUN CORE / STREET ENERGY",
    eyebrow: "Illustration / Brand Visual",
    lead: "让品牌先变得好玩。",
    intro:
      "用一个拟人化的薯条角色作为视觉锚点，把潮流涂鸦、鲜艳色块和密集元素组织成年轻、活泼、带一点反差的品牌语气。",
    image: "/assets/funcore.webp",
    alt: "趣核拟人化薯条与高密度涂鸦作品",
    tags: ["角色设计", "涂鸦语言", "年轻品牌"],
    principles: [
      ["01", "识别", "拟人化薯条形成第一眼记忆点。"],
      ["02", "节奏", "密集涂鸦与中心留白形成呼吸感。"],
      ["03", "态度", "街头语言把品牌拉近年轻用户。"]
    ],
    quote: "不是制造噪声，而是让快乐有形状。",
    quoteEn: "MAKE JOY VISIBLE. MAKE THE BRAND PLAYABLE.",
    closing: "一起做点有记忆点的东西。"
  }
};
