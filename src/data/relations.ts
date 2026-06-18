export interface RelationNode {
  id: string;
  name: string;
  role: string;
  group: "emperor" | "general" | "official" | "advisor";
}

export interface RelationLink {
  source: string;
  target: string;
  type: string;
  description: string;
  sentiment: "positive" | "negative" | "neutral" | "complex";
}

export const relationNodes: RelationNode[] = [
  { id: "yongzheng", name: "雍正帝", role: "皇帝", group: "emperor" },
  { id: "niangengyao", name: "年羹尧", role: "抚远大将军", group: "general" },
  { id: "longkedo", name: "隆科多", role: "步军统领", group: "official" },
  { id: "tianwenjing", name: "田文镜", role: "河东总督", group: "official" },
  { id: "tulichen", name: "图里琛", role: "理藩院尚书", group: "official" },
  { id: "zhangtingyu", name: "张廷玉", role: "军机大臣", group: "official" },
  { id: "liwei", name: "李卫", role: "直隶总督", group: "official" },
  { id: "wusidao", name: "邬思道", role: "谋士", group: "advisor" }
];

export const relationLinks: RelationLink[] = [
  {
    source: "yongzheng",
    target: "niangengyao",
    type: "重用与清算",
    description: "雍正即位初期极度倚重年羹尧，封其为抚远大将军；后因年羹尧骄纵不法，连降十八级，最终赐死。",
    sentiment: "complex"
  },
  {
    source: "yongzheng",
    target: "longkedo",
    type: "拥立与猜忌",
    description: "隆科多以步军统领控制京师，在康熙驾崩后拥立雍正即位，被称“舅舅”；后因擅权被圈禁致死。",
    sentiment: "complex"
  },
  {
    source: "yongzheng",
    target: "tianwenjing",
    type: "改革先锋",
    description: "雍正誉田文镜为“巡抚中之第一”，在河南全面推行摊丁入亩、耗羡归公等新政。",
    sentiment: "positive"
  },
  {
    source: "yongzheng",
    target: "tulichen",
    type: "边疆外交重臣",
    description: "图里琛熟悉边疆事务，历任理藩院尚书，参与处理蒙古、西藏及中俄交涉。",
    sentiment: "positive"
  },
  {
    source: "yongzheng",
    target: "zhangtingyu",
    type: "中枢心腹",
    description: "张廷玉为首批军机大臣，参与创立军机处制度，是雍正最信任的文臣之一，并获准配享太庙。",
    sentiment: "positive"
  },
  {
    source: "yongzheng",
    target: "liwei",
    type: "破格提拔",
    description: "李卫捐资出身，因精明强干被雍正破格提拔为浙江总督、直隶总督，整顿盐政与海防。",
    sentiment: "positive"
  },
  {
    source: "yongzheng",
    target: "wusidao",
    type: "传说谋士",
    description: "野史与文学作品中，邬思道被视为雍正夺嫡的重要谋士；正史记载不详。",
    sentiment: "neutral"
  },
  {
    source: "niangengyao",
    target: "longkedo",
    type: "权力竞争者",
    description: "二人同为雍正初年的权力核心，年羹尧掌西北军权，隆科多掌京师兵权，彼此暗存竞争。",
    sentiment: "negative"
  },
  {
    source: "tianwenjing",
    target: "zhangtingyu",
    type: "改革同僚",
    description: "田文镜在地方推行新政，张廷玉在中央完善制度，共同推动雍正朝的行政改革。",
    sentiment: "positive"
  },
  {
    source: "liwei",
    target: "tianwenjing",
    type: "督抚同僚",
    description: "李卫与田文镜均为雍正朝著名的实干型封疆大吏，以雷厉风行著称。",
    sentiment: "positive"
  },
  {
    source: "wusidao",
    target: "yongzheng",
    type: "传说辅佐",
    description: "文学演绎中，邬思道为胤禛出谋划策，助其在九子夺嫡中胜出。",
    sentiment: "neutral"
  }
];
