export interface CharacterType {
  typeId: number;
  typeName: string;
  nickname: string;
  oneLiner: string;
  shortDesc: string;
  longDesc: string;
  accentColor: string;
  accentSoft: string;
  archetypeLabel: string;
  characterImageUrl: string;
}

export const CHARACTER_TYPES: CharacterType[] = [
  {
    typeId: 1,
    typeName: "炎の勇者",
    nickname: "不屈の闘志",
    oneLiner: "困難に立ち向かう情熱の使者",
    shortDesc: "あなたは強い正義感と行動力を持つリーダータイプ。困難な状況でも決して諦めず、仲間を守るために戦い続けます。",
    longDesc: "あなたは情熱的で行動力に溢れる「炎の勇者」です。強い正義感を持ち、困難な状況でも決して諦めることなく立ち向かいます。仲間を守るためなら自らの身を顧みず、先頭に立って戦う勇気を持っています。\n\nあなたの強みは、その揺るぎない意志と高い実行力です。目標を定めたら一直線に進み、周囲を巻き込む力があります。困難に直面した時こそ、あなたの真価が発揮されるでしょう。\n\n注意点として、時には冷静さを欠いて突っ走ってしまうことがあります。仲間の意見に耳を傾け、戦略的に行動することで、さらに強力な存在になれるはずです。",
    accentColor: "#ff4444",
    accentSoft: "#ff6666",
    archetypeLabel: "情熱",
    characterImageUrl: "/mock/character-1.png"
  },
  {
    typeId: 2,
    typeName: "氷の賢者",
    nickname: "冷徹なる知恵者",
    oneLiner: "理性と知識で世界を導く",
    shortDesc: "冷静な判断力と深い洞察力を持つ戦略家。感情に流されず、最適な解決策を見出します。",
    longDesc: "あなたは冷静沈着で知的な「氷の賢者」です。感情に左右されることなく、論理的思考で問題を分析し、最適な解決策を導き出します。深い知識と鋭い洞察力で、チームの頭脳として活躍します。\n\nあなたの強みは、複雑な状況を整理し、本質を見抜く力です。長期的な視点で物事を捉え、リスクを最小限に抑えた戦略を立てることができます。\n\n注意点として、時に冷たく見られてしまうことがあります。論理だけでなく、時には感情にも寄り添うことで、より多くの人から信頼される存在になれるでしょう。",
    accentColor: "#4488ff",
    accentSoft: "#66aaff",
    archetypeLabel: "冷静",
    characterImageUrl: "/mock/character-2.png"
  },
  {
    typeId: 3,
    typeName: "風の冒険者",
    nickname: "自由なる放浪者",
    oneLiner: "風のように自由に世界を駆ける",
    shortDesc: "束縛を嫌い、自由と冒険を愛する探求者。新しい可能性を追い求めます。",
    longDesc: "あなたは自由奔放で好奇心旺盛な「風の冒険者」です。既存の枠組みに縛られることを嫌い、常に新しい可能性を探求します。直感を信じて行動し、予期せぬ発見をもたらすことも多いでしょう。\n\nあなたの強みは、柔軟な発想力と適応力です。変化を恐れず、むしろ楽しむことができます。困難な状況でも、ユニークな視点から新しい道を見つけ出します。\n\n注意点として、一つのことに集中し続けることが苦手な面があります。時には腰を据えて物事に取り組むことで、より大きな成果を得られるはずです。",
    accentColor: "#44ff88",
    accentSoft: "#66ffaa",
    archetypeLabel: "直感",
    characterImageUrl: "/mock/character-3.png"
  },
  {
    typeId: 4,
    typeName: "大地の守護者",
    nickname: "揺るがぬ防壁",
    oneLiner: "仲間を守る不動の盾",
    shortDesc: "忍耐強く信頼できる守護者。安定を重んじ、仲間の支えとなります。",
    longDesc: "あなたは忍耐強く頼りになる「大地の守護者」です。安定と調和を重んじ、仲間を守ることに喜びを感じます。急激な変化よりも、着実な成長を好み、長期的な視点で物事を考えます。\n\nあなたの強みは、その揺るぎない信頼性と粘り強さです。困難な時期でも動じることなく、仲間に安心感を与えます。地道な努力を続けることができる忍耐力も持っています。\n\n注意点として、変化を避けすぎる傾向があります。時には新しいことに挑戦することで、さらなる成長の機会が得られるでしょう。",
    accentColor: "#ff8844",
    accentSoft: "#ffaa66",
    archetypeLabel: "安定",
    characterImageUrl: "/mock/character-4.png"
  },
  {
    typeId: 5,
    typeName: "雷の魔術師",
    nickname: "創造の化身",
    oneLiner: "革新で世界を変える",
    shortDesc: "独創的なアイデアと実行力を持つイノベーター。常識を覆す発想が武器です。",
    longDesc: "あなたは独創的で革新的な「雷の魔術師」です。常識にとらわれない発想で、新しい可能性を切り開きます。論理的思考と創造性を兼ね備え、画期的なアイデアを実現する力があります。\n\nあなたの強みは、問題に対する独自のアプローチと、それを形にする実行力です。既存の方法では解決できない課題に対して、全く新しい解決策を提示できます。\n\n注意点として、革新性を追求するあまり、現実性を欠いてしまうことがあります。実現可能性とのバランスを取ることで、より多くの人に受け入れられるアイデアを生み出せるでしょう。",
    accentColor: "#ff44ff",
    accentSoft: "#ff66ff",
    archetypeLabel: "論理",
    characterImageUrl: "/mock/character-5.png"
  },
  {
    typeId: 6,
    typeName: "光の聖者",
    nickname: "慈愛の導き手",
    oneLiner: "思いやりで世界を癒す",
    shortDesc: "深い共感力と優しさを持つヒーラー。人々の心を癒し、調和をもたらします。",
    longDesc: "あなたは優しく慈愛に満ちた「光の聖者」です。深い共感力を持ち、人々の痛みや喜びを自分のことのように感じます。争いよりも調和を、競争よりも協力を重んじる平和主義者です。\n\nあなたの強みは、人々を癒し、励ます力です。傷ついた心に寄り添い、希望を与えることができます。チームの潤滑油として、人間関係を円滑にする役割も果たします。\n\n注意点として、他者を優先しすぎて自分を犠牲にしてしまうことがあります。自分自身も大切にすることで、より長く人々を支え続けることができるでしょう。",
    accentColor: "#ffdd44",
    accentSoft: "#ffee66",
    archetypeLabel: "自由",
    characterImageUrl: "/mock/character-6.png"
  }
];

export function getTypeById(typeId: number): CharacterType | undefined {
  return CHARACTER_TYPES.find(t => t.typeId === typeId);
}
