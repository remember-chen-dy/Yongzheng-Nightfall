export interface Dialogue {
  speaker: string;
  text: string;
}

export interface NightScene {
  id: number;
  title: string;
  subtitle: string;
  hour?: string;
  description: string;
  quote?: string;
  dialogues?: Dialogue[];
  image: string;
  atmosphere: "deep-night" | "candlelight" | "snow" | "dawn" | "throne" | "tension" | "distant";
}

const scenePrompts: Record<number, string> = {
  1: "A cinematic wide shot of Forbidden City at deep night in Qing Dynasty, heavy snow falling, warm lantern glow, misty atmosphere, traditional Chinese ink painting style with dramatic lighting, dark blue and amber color palette, widescreen landscape 4K",
  2: "Emperor Kangxi on his deathbed in a dimly lit Qing Dynasty palace room, candlelight flickering, snow visible through window, melancholic atmosphere, traditional Chinese court painting style, warm amber and deep shadows, cinematic composition",
  3: "Qing Dynasty princes waiting anxiously outside a palace hall at night, snow falling, tense expressions, imperial guards with lanterns, dramatic cinematic lighting, traditional Chinese painting style, dark blue and gold tones",
  4: "Yongzheng Emperor Yin Zhen waiting anxiously in his prince residence at night, Qing Dynasty interior, warm candlelight, snow outside, pensive expression, traditional Chinese painting style, cinematic atmosphere, amber and deep blue",
  5: "Longkedo holding imperial succession edict in a snowy Qing Dynasty palace courtyard at night, dramatic torchlight, official Manchu court robe, solemn expression, traditional Chinese painting style, cinematic lighting",
  6: "Yongzheng Emperor in golden dragon robe ascending throne at dawn, court officials kneeling in snow-covered palace courtyard, first light of morning breaking through mist, grand cinematic composition, traditional Chinese imperial painting style, gold and crimson colors",
  7: "Prince Yinsi the eighth prince plotting secretly in a Qing Dynasty palace room at night, scheming expression, maps and documents on table, candlelight, dark atmosphere, traditional Chinese painting style, cinematic lighting",
  8: "Prince Yinti the fourteenth prince in military tent at frontier, receiving news of succession, angry shocked expression, Qing Dynasty military camp at night, torchlight, dramatic cinematic composition, traditional Chinese painting style",
  9: "Yongzheng Emperor issuing first edicts from throne room, officials kneeling, morning light through windows, imperial seals and scrolls, Qing Dynasty court, traditional Chinese imperial painting style, gold and crimson colors"
};

export function getSceneImageUrl(id: number): string {
  const prompt = scenePrompts[id];
  return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=landscape_16_9`;
}

export const nightScenes: NightScene[] = [
  {
    id: 1,
    title: "畅春园·雪夜",
    subtitle: "康熙六十一年冬",
    hour: "子时",
    description:
      "京城下起了今冬最大的一场雪。畅春园内灯火摇曳，宫墙内外一片肃杀。皇位传承的暗流，在这个雪夜达到了顶点。六十九岁的康熙皇帝已经卧病多日，今夜，他的呼吸格外沉重。",
    quote: "万里江山，终须一人",
    image: getSceneImageUrl(1),
    atmosphere: "deep-night"
  },
  {
    id: 2,
    title: "龙榻之前",
    subtitle: "寅时三刻",
    hour: "寅时",
    description:
      "康熙帝躺在龙榻之上，气息奄奄。烛火将他的面容映得忽明忽暗。六十九年的帝王生涯，终于走到了尽头。他要在最后一刻，为大清选定继承人。殿外，皇子们被召来见最后一面，却无人敢出声。",
    quote: "朕把这万里河山，交给你了",
    image: getSceneImageUrl(2),
    atmosphere: "candlelight"
  },
  {
    id: 3,
    title: "皇子侯门",
    subtitle: "诸王屏息",
    hour: "寅时末",
    description:
      "殿外，众皇子或坐或立，各怀心思。三阿哥胤祉沉默不语；八阿哥胤禩面色阴沉，眼底藏着不甘；九阿哥胤禟、十阿哥胤䄉交头接耳；十四阿哥胤禵远在西北，他的支持者们却躁动不安。他们知道，今夜之后，兄弟之间将分出君臣。",
    quote: "成者王侯，败者寇",
    image: getSceneImageUrl(3),
    atmosphere: "snow"
  },
  {
    id: 4,
    title: "雍王府·灯下",
    subtitle: "胤禛的等待",
    hour: "卯时初",
    description:
      "雍亲王府内，胤禛闭目静坐，佛珠在手中缓缓转动。门客邬思道在旁低语，分析局势。这一夜，他没有去畅春园，却在府中布下了最缜密的后手。年羹尧握有西北兵权，隆科多掌控京师防务，只要遗诏一出，大局可定。",
    quote: "不争，乃大争",
    dialogues: [
      { speaker: "邬思道", text: "王爷，今夜之后，要么君临天下，要么万劫不复。" },
      { speaker: "胤禛", text: "朕若得位，必以天下苍生为念。" }
    ],
    image: getSceneImageUrl(4),
    atmosphere: "candlelight"
  },
  {
    id: 5,
    title: "遗诏现身",
    subtitle: "隆科多持诏",
    hour: "卯时正",
    description:
      "步军统领隆科多自内廷而出，手捧黄绫遗诏。在众人屏息之中，他高声宣读康熙遗命——皇四子胤禛，著继朕登基，即皇帝位。殿内殿外，有人跪伏，有人愕然，有人暗中咬牙。这一纸诏书，结束了长达十余年的储位之争。",
    quote: "皇四子人品贵重，深肖朕躬",
    dialogues: [
      { speaker: "隆科多", text: "皇四子胤禛，人品贵重，深肖朕躬，必能克承大统。著继朕登基，即皇帝位。" },
      { speaker: "众皇子", text: "臣等谨遵遗诏……" }
    ],
    image: getSceneImageUrl(5),
    atmosphere: "snow"
  },
  {
    id: 6,
    title: "新君即位",
    subtitle: "天光破晓",
    hour: "辰时",
    description:
      "雪停了。第一缕晨光洒在金銮殿上。胤禛身着龙袍，在群臣跪拜山呼之中，正式成为大清入关后的第三位皇帝——雍正。他望着阶下群臣，目光冷峻。他知道，真正的斗争才刚刚开始。",
    quote: "朕即国家",
    image: getSceneImageUrl(6),
    atmosphere: "throne"
  },
  {
    id: 7,
    title: "八爷党·暗流",
    subtitle: "胤禩的执念",
    hour: "即位当夜",
    description:
      "八阿哥胤禩回到府中，将茶盏狠狠摔碎。他经营多年，朝野上下交口称誉\"八贤王\"，却在一夜之间败给了那个看似不争不抢的四哥。他不服，却不得不俯首称臣。然而，雍正帝心知肚明，这个八弟，是他皇位上最大的阴影。",
    quote: "贤王之名，终成枷锁",
    dialogues: [
      { speaker: "胤禩", text: "老四……他凭什么？" },
      { speaker: "胤禟", text: "八哥，来日方长。" }
    ],
    image: getSceneImageUrl(7),
    atmosphere: "tension"
  },
  {
    id: 8,
    title: "西北军帐",
    subtitle: "胤禵的怒吼",
    hour: "数日后",
    description:
      "远在西北的十四阿哥胤禵，是康熙晚年最宠爱的皇子，也是八爷党最重要的军事支柱。当他得知继位的不是他，而是四哥胤禛时，军帐中传来怒吼。他是先帝之子，手握重兵，却在千里之外的冰天雪地中，被一道诏书剥夺了全部希望。",
    quote: "同是额娘生，为何是他",
    dialogues: [
      { speaker: "胤禵", text: "我才是皇阿玛属意之人！老四他篡位！" },
      { speaker: "副将", text: "大将军，京师已变，不可轻动啊……" }
    ],
    image: getSceneImageUrl(8),
    atmosphere: "distant"
  },
  {
    id: 9,
    title: "乾清宫·新政",
    subtitle: "雍正的第一道旨意",
    hour: "登基次日",
    description:
      "乾清宫上，雍正帝颁发了即位后的第一批旨意：封八阿哥胤禩为廉亲王，表面尊崇，实则软禁；召十四阿哥胤禵回京守陵；擢升年羹尧、隆科多，同时密令控制京师防务。他以迅雷不及掩耳之势，将潜在的反对力量一一拆解。雍正王朝，就此拉开序幕。",
    quote: "治大国如烹小鲜",
    dialogues: [
      { speaker: "雍正", text: "朕无意与诸位兄弟为难，但国法不可废。" },
      { speaker: "张廷玉", text: "皇上圣明。" }
    ],
    image: getSceneImageUrl(9),
    atmosphere: "throne"
  }
];
