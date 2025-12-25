export interface QuizAnswer {
  questionIndex: number;
  answer: number;
}

export interface DiagnosisInput {
  answers: QuizAnswer[];
  birthDate: string;
}

export const QUIZ_QUESTIONS = [
  {
    question: "困難な問題に直面した時、あなたはどうする?",
    options: [
      "即座に行動して解決を試みる",
      "じっくり考えてから動く",
      "周りに相談してから決める",
      "直感を信じて進む"
    ]
  },
  {
    question: "チームでの役割は?",
    options: [
      "リーダーとして引っ張る",
      "戦略を立てる参謀役",
      "みんなをサポートする",
      "新しいアイデアを出す"
    ]
  },
  {
    question: "新しい環境に対して",
    options: [
      "ワクワクして飛び込む",
      "慎重に様子を見る",
      "不安だけど頑張る",
      "自分のペースで適応する"
    ]
  },
  {
    question: "大切にしているものは?",
    options: [
      "正義と勇気",
      "知識と真実",
      "自由と冒険",
      "平和と調和"
    ]
  },
  {
    question: "ストレスを感じる時は?",
    options: [
      "体を動かして発散する",
      "一人で考えを整理する",
      "誰かと話して気分転換",
      "好きなことに没頭する"
    ]
  },
  {
    question: "決断する時に重視するのは?",
    options: [
      "自分の信念",
      "論理的な正しさ",
      "周囲への影響",
      "直感とフィーリング"
    ]
  },
  {
    question: "理想の冒険は?",
    options: [
      "強敵を倒す戦い",
      "謎を解く知的挑戦",
      "未知の世界の探索",
      "仲間との絆を深める旅"
    ]
  },
  {
    question: "失敗した時の反応は?",
    options: [
      "すぐに立ち上がってリベンジ",
      "原因を分析して改善する",
      "次に活かせばいいと前向きに",
      "少し落ち込むけど時間が解決"
    ]
  },
  {
    question: "他人から言われて嬉しい言葉は?",
    options: [
      "頼りになる",
      "頭がいい",
      "一緒にいて楽しい",
      "優しい"
    ]
  },
  {
    question: "あなたの武器は?",
    options: [
      "不屈の精神",
      "冷静な判断力",
      "柔軟な発想",
      "深い共感力"
    ]
  }
];

export function diagnoseType(input: DiagnosisInput): number {
  const scores = [0, 0, 0, 0, 0, 0];

  input.answers.forEach(({ answer }) => {
    switch (answer) {
      case 0:
        scores[0] += 2;
        scores[4] += 1;
        break;
      case 1:
        scores[1] += 2;
        scores[4] += 1;
        break;
      case 2:
        scores[3] += 2;
        scores[5] += 1;
        break;
      case 3:
        scores[2] += 2;
        scores[5] += 1;
        break;
    }
  });

  const birthMonth = new Date(input.birthDate).getMonth() + 1;
  const birthDay = new Date(input.birthDate).getDate();
  const birthSum = (birthMonth + birthDay) % 6;
  scores[birthSum] += 1;

  let maxScore = -1;
  let selectedType = 1;
  scores.forEach((score, index) => {
    if (score > maxScore) {
      maxScore = score;
      selectedType = index + 1;
    }
  });

  return selectedType;
}

export function generateResultId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
