import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  FileCheck2,
  Menu,
  ShieldCheck,
  ShoppingCart,
  X,
} from "lucide-react";
import { Link } from "wouter";
import { PURCHASE_URL } from "@/const";
import { vitalityStories } from "@/lib/vitalityStories";

const logoImage = "/assets/jungnyeokwon-logo.png";
const purchaseUrl = PURCHASE_URL;

export type Story = {
  title: string;
  category: string;
  excerpt: string;
  body: string;
  image?: string;
  imageAlt?: string;
};

export const mensStories: Story[] = [
  {
    title: "예전 같지 않은 자신감, 나만 그런 걸까",
    category: "자신감",
    excerpt: "말로 꺼내기 어렵지만 마음속에 오래 남는 변화에 대하여.",
    body: "나이가 들수록 자신감은 어느 날 갑자기 사라지는 것이 아니라 여러 작은 순간 속에서 흔들립니다. 예전에는 자연스럽던 일이 신경 쓰이고, 괜찮은 척하는 시간이 길어지기도 하지요. 중요한 건 혼자 결론을 내리지 않는 것입니다. 생활 리듬과 건강 상태를 돌아보고, 필요하다면 전문가에게 편하게 상담하는 것부터 시작할 수 있습니다.",
  },
  {
    title: "바쁜 하루 끝에 남는 건 피로뿐일 때",
    category: "과로",
    excerpt: "책임은 늘었는데 회복하는 시간은 줄어든 우리들의 하루.",
    body: "일이 끝났다고 몸이 바로 쉬는 것은 아닙니다. 머릿속에는 내일 할 일이 남아 있고, 집에 돌아와서도 가족과 챙길 일이 이어집니다. 피로가 반복된다면 무조건 참기보다 수면, 식사, 음주 습관을 먼저 점검해 보세요. 오래 지속되는 피로는 생활 습관만의 문제가 아닐 수 있어 의료진과 상의하는 것이 안전합니다.",
  },
  {
    title: "골프 약속 전날, 괜히 마음이 복잡해질 때",
    category: "골프 모임",
    excerpt: "즐거운 약속일수록 컨디션과 마음가짐을 함께 챙기게 됩니다.",
    body: "골프는 운동이면서 관계의 자리입니다. 좋은 스코어도 중요하지만, 동료들과 편하게 웃을 수 있는 컨디션이 더 오래 기억됩니다. 전날 무리한 음주를 줄이고 충분히 쉬며, 평소와 다른 보충제나 의약품은 즉흥적으로 선택하지 않는 것이 좋습니다.",
  },
  {
    title: "회식 자리에서 예전만큼 버티지 못할 때",
    category: "술자리·회식",
    excerpt: "잔을 거절하는 용기와 다음 날을 지키는 선택.",
    body: "예전에는 2차, 3차까지 자연스러웠지만 지금은 다음 날 일정과 몸 상태가 먼저 떠오릅니다. 술의 양을 줄이는 것은 분위기를 깨는 일이 아니라 나를 관리하는 방식입니다. 특히 의약품 성분이 포함된 제품을 복용 중이라면 음주와의 상호작용 가능성을 반드시 확인하고 전문가에게 문의하세요.",
  },
  {
    title: "아침부터 에너지가 바닥난 느낌",
    category: "에너지",
    excerpt: "잠을 잔 것 같은데도 개운하지 않은 날들의 공통점.",
    body: "아침의 무거움은 수면 시간만으로 설명되지 않을 수 있습니다. 늦은 야식, 잦은 음주, 코골이, 스트레스, 운동 부족이 함께 영향을 줄 수 있습니다. 먼저 기상 시간과 취침 시간을 일정하게 맞추고, 몇 주 동안 변화를 기록해 보세요. 개선되지 않거나 일상에 지장이 크면 검진과 상담을 권합니다.",
  },
  {
    title: "괜찮다는 말을 너무 자주 하는 사람에게",
    category: "자신감",
    excerpt: "감정을 숨기는 습관이 몸의 신호까지 가릴 수 있습니다.",
    body: "가족에게도 친구에게도 괜찮다고 말하는 데 익숙해지면, 정작 내가 무엇을 힘들어하는지 알아차리기 어려워집니다. 건강 문제는 체면의 문제가 아니라 관리의 영역입니다. 신뢰할 수 있는 사람이나 전문가에게 현재의 변화를 정확하게 설명해 보세요.",
  },
  {
    title: "일이 많을수록 기본을 놓치게 된다",
    category: "과로",
    excerpt: "업무 능력보다 먼저 지켜야 할 것은 회복할 시간입니다.",
    body: "과로가 길어지면 식사를 건너뛰고, 운동을 미루고, 잠을 줄이는 일이 당연해집니다. 그러나 몸의 회복을 계속 미루면 작은 불편이 큰 부담으로 돌아올 수 있습니다. 하루에 20분이라도 걷고, 물과 식사를 챙기며, 건강 신호를 기록하는 것부터 다시 시작해 보세요.",
  },
  {
    title: "첫 티샷보다 중요한 골프 모임의 준비",
    category: "골프 모임",
    excerpt: "스코어카드에 적히지 않는 준비가 모임의 여유를 만듭니다.",
    body: "라운딩 전에는 장비만 챙길 것이 아니라 컨디션도 살펴야 합니다. 과음과 수면 부족은 집중력과 균형감에 영향을 줄 수 있습니다. 평소 복용하는 약이 있다면 일정과 복용 지침을 임의로 바꾸지 말고 의료진에게 확인하세요.",
  },
  {
    title: "회식 후 집에 돌아와 생각이 많아지는 밤",
    category: "술자리·회식",
    excerpt: "사람들과 함께 있었지만 마음은 혼자였던 날의 기록.",
    body: "회식은 관계를 유지하는 자리이지만, 때로는 말하지 못한 고민을 더 선명하게 만들기도 합니다. 그날의 피로와 감정을 술로만 넘기지 말고, 다음 날 가벼운 산책이나 충분한 수면으로 회복해 보세요. 반복되는 우울감이나 불안은 가까운 의료기관에 상담을 요청하는 것이 좋습니다.",
  },
  {
    title: "예전 사진 속 나와 지금의 나 사이",
    category: "자신감",
    excerpt: "변화를 인정하는 것이 다시 나를 돌보는 첫 단계일 수 있습니다.",
    body: "젊었을 때의 나와 현재의 나를 비교하면 누구나 아쉬움이 생깁니다. 하지만 건강 관리는 과거를 되돌리는 일이 아니라 앞으로의 시간을 편하게 만드는 일입니다. 무리한 선택보다 지금의 건강 상태에 맞는 작은 관리와 정확한 상담이 더 현실적인 출발점입니다.",
  },
  {
    title: "휴일에도 쉬지 못하는 사람의 몸",
    category: "과로",
    excerpt: "몸은 멈췄는데 머리는 계속 일하는 주말.",
    body: "휴일에 누워 있어도 업무 생각이 이어진다면 진짜 휴식이 필요하다는 신호일 수 있습니다. 휴대폰 알림을 줄이고, 가벼운 활동과 햇볕을 의도적으로 넣어 보세요. 피로가 누적될수록 새로운 건강 제품을 여러 개 동시에 시작하기보다 원인을 확인하는 것이 우선입니다.",
  },
  {
    title: "동반자에게 말하지 못한 작은 걱정",
    category: "자신감",
    excerpt: "가까운 사이일수록 어려운 이야기를 꺼내는 연습.",
    body: "부부나 파트너 사이에서도 건강과 성적 자신감에 관한 이야기는 쉽지 않습니다. 문제를 숨기는 대신 ‘요즘 이런 변화가 있어 걱정된다’처럼 자신의 상태를 설명하는 방식으로 시작해 보세요. 서로를 탓하지 않고 필요한 상담을 함께 찾는 것이 관계에도 도움이 됩니다.",
  },
  {
    title: "골프 후 회복이 예전보다 오래 걸릴 때",
    category: "골프 모임",
    excerpt: "운동을 즐기기 위해서는 회복도 일정에 넣어야 합니다.",
    body: "라운딩 다음 날까지 근육통과 피로가 남는 것은 나이가 들며 흔히 느낄 수 있는 변화입니다. 수분 섭취와 가벼운 스트레칭, 충분한 수면을 우선하세요. 통증이 심하거나 흉통·호흡곤란 같은 증상이 있으면 운동을 중단하고 즉시 의료 도움을 받아야 합니다.",
  },
  {
    title: "술자리가 잦아질수록 필요한 자기 기준",
    category: "술자리·회식",
    excerpt: "분위기에 맞추는 것과 내 한계를 아는 것은 다릅니다.",
    body: "회식이 잦은 시기에는 ‘오늘은 여기까지’라는 기준을 미리 정하는 것이 도움이 됩니다. 음주량을 줄이고 물을 함께 마시며, 약물과 술을 함께 복용하지 않도록 주의하세요. 현재 복용 중인 의약품이 있다면 약사에게 음주 가능 여부를 확인하는 것이 안전합니다.",
  },
  {
    title: "주말에만 겨우 되찾는 활력",
    category: "에너지",
    excerpt: "평일의 나를 버텨내느라 주말의 나까지 지치지 않도록.",
    body: "주말에 몰아서 자고 쉬는 방식은 잠깐 도움이 될 수 있지만 평일의 피로 원인을 해결하지는 못합니다. 일정한 수면과 식사, 가벼운 운동을 평일에도 나누어 실천해 보세요. 에너지 저하가 오래 이어진다면 단순한 피곤함으로 단정하지 말고 건강 상태를 확인하세요.",
  },
  {
    title: "내 몸의 신호를 검색만으로 판단할 때",
    category: "정보 가이드",
    excerpt: "정보는 많지만 내 상황에 맞는 답은 따로 있을 수 있습니다.",
    body: "온라인 정보는 방향을 잡는 데 도움이 되지만 개인의 병력과 복용약까지 반영하지는 못합니다. 여러 글을 읽고 스스로 결론을 내리기보다 현재 복용약과 증상을 정리해 의료진에게 질문하세요. 특히 의약품 성분이 포함된 제품은 온라인 정보만으로 복용을 결정하지 않는 것이 원칙입니다.",
  },
  {
    title: "갑자기 떨어진 집중력과 활력",
    category: "에너지",
    excerpt: "나이 탓이라고 넘기기 전에 생활의 변화를 살펴보기.",
    body: "집중력과 활력이 함께 떨어질 때는 수면, 스트레스, 음주, 운동, 복용약 변화가 있었는지 돌아보는 것이 좋습니다. 증상이 갑작스럽거나 지속되고 업무와 일상에 영향을 준다면 의료진과 상담하세요. 원인을 확인하는 과정 자체가 회복의 시작입니다.",
  },
  {
    title: "건강을 챙긴다는 말이 어색한 중년 남성에게",
    category: "정보 가이드",
    excerpt: "관리라는 말 대신, 앞으로의 약속이라고 생각해 보기.",
    body: "건강을 챙기는 일은 약해졌다는 뜻이 아닙니다. 앞으로 가족과 친구를 만나고, 좋아하는 일을 오래 하기 위한 준비입니다. 작은 기록과 정기적인 검진, 필요한 상담을 생활의 일부로 만들어 보세요.",
  },
  {
    title: "오늘의 컨디션을 숫자로만 평가하지 않기",
    category: "자신감",
    excerpt: "성공과 실패 사이에도 충분히 괜찮은 하루가 있습니다.",
    body: "몸의 상태를 하나의 결과나 숫자로만 판단하면 자신감이 더 쉽게 흔들립니다. 수면의 질, 마음의 여유, 관계에서의 편안함도 중요한 건강의 일부입니다. 자신을 평가하기보다 관찰하고, 불편한 변화가 있으면 도움을 요청하세요.",
  },
  {
    title: "다음 달 모임을 위해 지금 할 수 있는 것",
    category: "정보 가이드",
    excerpt: "큰 결심보다 계속할 수 있는 생활 습관 하나.",
    body: "다음 모임에서 더 편안한 나를 만나고 싶다면 오늘부터 수면 시간을 조금 앞당기고, 음주 횟수를 줄이고, 짧게라도 움직여 보세요. 제품을 선택할 때도 광고 문구보다 성분·주의사항·상담 가능 여부를 먼저 확인하는 습관이 중요합니다.",
  },
  {
    title: "라운딩 후에도 남는 피로, 나이 탓만은 아닙니다",
    category: "골프·활력",
    excerpt: "18홀을 즐긴 뒤 회복까지 생각하는 중년 골퍼의 컨디션 관리.",
    body: "라운딩이 끝난 뒤 몸이 무겁고 다음 날까지 피로가 이어지면 수면, 수분 섭취, 전날 음주, 운동량을 함께 돌아볼 필요가 있습니다. 활력이 떨어졌다고 바로 특정 제품을 선택하기보다 생활 패턴과 건강 상태를 먼저 점검하세요. 비닉스·센트립처럼 의약품 성분을 포함할 수 있는 제품은 골프나 회식 전후의 즉흥적인 복용을 피하고, 현재 복용약과 건강 상태를 의료진에게 확인해야 합니다.",
  },
  {
    title: "골프 모임에서 자신감이 흔들리는 순간",
    category: "골프·자신감",
    excerpt: "스코어와 컨디션, 그리고 말하기 어려운 고민 사이에서.",
    body: "동료들과의 라운딩은 즐겁지만 몸의 변화를 의식하게 되는 자리이기도 합니다. 자신감 저하는 단순히 나이의 문제가 아니라 스트레스, 피로, 관계의 부담이 겹쳐 나타날 수 있습니다. 비닉스·센트립 관련 정보를 찾을 때도 광고의 약속보다 성분·주의사항·상담 가능 여부를 먼저 살펴보고, 복용 여부는 전문가와 상의해 결정하는 것이 안전합니다.",
  },
  {
    title: "티오프 전날의 회식, 다음 날 활력까지 생각한다면",
    category: "골프·회식",
    excerpt: "좋은 모임을 위해 음주와 휴식의 균형을 준비하는 방법.",
    body: "골프 전날 회식이 잡히면 분위기와 컨디션 사이에서 고민하게 됩니다. 무리한 음주와 수면 부족은 다음 날 집중력과 체력에 영향을 줄 수 있으므로 물을 함께 마시고 귀가 시간을 정해 두는 것이 좋습니다. 의약품 성분이 포함된 제품과 술을 함께 복용하는 것은 위험할 수 있으니, 비닉스·센트립을 포함한 제품은 음주와의 관계 및 복용 가능 여부를 약사나 의사에게 반드시 확인하세요.",
  },
  {
    title: "예전처럼 즐기고 싶은데 에너지가 따라주지 않을 때",
    category: "골프·에너지",
    excerpt: "좋아하는 골프를 오래 즐기기 위해 몸의 신호를 듣는 시간.",
    body: "골프를 좋아하는 마음은 그대로인데 체력과 에너지가 예전 같지 않다고 느끼는 순간이 있습니다. 무리해서 결과를 만회하기보다 라운딩 간격, 수면, 식사, 음주, 복용약 변화를 기록해 보세요. 비닉스·센트립은 개인의 건강 상태에 따라 적합성이 달라질 수 있는 의약품 계열 제품이므로, 활력 저하를 해결한다고 단정하지 말고 정확한 상담을 거쳐 선택해야 합니다.",
  },
  {
    title: "18홀 후 체력이 급격히 떨어진다면 나이가 아닌 회복 루틴의 문제",
    category: "골프·회복",
    excerpt: "라운딩 후 피로를 단순한 체력 저하로 넘기지 않는 관리법.",
    body: "라운딩 후 피로는 수면 부족, 수분 섭취, 전날 음주, 식사, 운동량이 함께 영향을 줄 수 있습니다. 먼저 컨디션을 기록하고, 피로가 반복되면서 부부생활에도 자신감 저하가 이어진다면 단순한 체력 문제로 넘기지 말고 건강 상태를 상담해 보는 흐름이 자연스럽습니다. 그 과정에서 의약품 계열 제품이나 비닉스·센트립 같은 제품을 바로 선택하기보다 성분과 복용 가능 여부를 먼저 확인하는 것이 중요합니다.",
  },
  {
    title: "부부생활이 부담스러워지는 이유, 체력보다 ‘실패할까 봐’라는 긴장",
    category: "골프·자신감",
    excerpt: "완벽한 라운딩 후에도 집에 돌아오면 생기는 고민에 대하여.",
    body: "라운딩을 잘 마쳤는데도 집에 돌아오면 피로와 긴장이 동시에 올라올 수 있습니다. 이때 무리하게 결과를 만들려 하기보다 충분히 쉬고, 파트너에게 현재 컨디션을 솔직히 말하는 것이 관계 회복의 출발점입니다. 증상이 반복된다면 의료진과 상담하면서 필요한 경우 발기부전 치료제의 종류와 주의사항을 알아보는 방식이 안전합니다.",
  },
  {
    title: "라운딩 후 회복 저하는 부부생활 고민을 점검하는 건강 신호",
    category: "골프·활력",
    excerpt: "지속적이거나 갑작스러운 변화는 상담을 권하는 몸의 메시지.",
    body: "발기 기능의 변화가 피로·스트레스·음주·혈관 건강과 함께 나타난다면 생활 습관만의 문제인지 확인할 필요가 있습니다. 지속적이거나 갑작스러운 변화는 상담을 권할 수 있는 신호입니다. 의약품 계열 제품은 실데나필 성분의 대표적인 처방 치료제이고, 비닉스·센트립은 제품의 허가·유통 경로와 실제 성분을 반드시 확인해야 하므로, 온라인 광고만 보고 같은 제품처럼 판단하지 않도록 주의해야 합니다.",
  },
  {
    title: "골프 전날 식단보다 더 중요한 것은 현재 복용 중인 약물 확인",
    category: "골프·안전",
    excerpt: "라운딩 전후의 안전을 위해 반드시 체크해야 할 약물 상호작용.",
    body: "라운딩 전날 음주, 심혈관 약물, 혈압약, 다른 발기부전 치료제 등을 함께 고려해야 합니다. 특히 질산염 계열 약물이나 니트레이트가 포함된 제품과 PDE5 억제제 계열 약물은 함께 사용하면 위험할 수 있으므로 의료진 확인이 필요합니다. 따라서 비닉스·센트립·의약품 계열 제품을 선택할 때는 효과보다 복용 중인 약, 심혈관 질환, 음주 여부, 정품·허가 여부 확인을 먼저 설명하는 구성이 신뢰도를 높입니다.",
  },
  {
    title: "완벽한 라운딩 후 완벽한 부부생활, 성과보다 편안한 컨디션이 우선",
    category: "골프·관계",
    excerpt: "성과 위주의 강박에서 벗어나 서로가 만족하는 활력을 찾는 법.",
    body: "골프와 부부생활 모두 성과만으로 평가하면 부담이 커집니다. 라운딩 강도와 회복 시간을 조절하고, 파트너와 기대치를 대화하며, 필요할 때 전문 상담을 받는 것이 현실적인 해결책입니다. 의약품 계열 제품이나 비닉스·센트립을 고려하더라도 제품명보다 의료진 상담, 정확한 성분, 개인별 금기사항, 합법적 유통 경로를 먼저 확인해야 한다는 메시지를 기억하세요.",
  },
  ...vitalityStories,
];

export const storyPath = (index: number) => `/mens-common-ground/${index + 1}`;

type ProductKey = "vinix" | "sentrip";

const products: Record<
  ProductKey,
  {
    name: string;
    english: string;
    ingredient: string;
    dose: string;
    summary: string;
    points: string[];
    note: string;
  }
> = {
  vinix: {
    name: "비닉스",
    english: "VINIX",
    ingredient: "실데나필 계열",
    dose: "표시된 함량 확인",
    summary:
      "얇은 필름을 혀 위에 올려 녹여 먹는 구강붕해 제형으로 소개됩니다. 제형의 편의성보다 성분·함량·허가사항을 먼저 확인하세요.",
    points: [
      "필름형 구강붕해 제형",
      "실데나필 성분·함량 확인",
      "과량·추가 복용 금지",
    ],
    note: "필름이 빨리 녹는다는 사실만으로 효과 발현이나 지속시간을 단정하지 않습니다.",
  },
  sentrip: {
    name: "센트립",
    english: "SENTRIP",
    ingredient: "타다라필 계열",
    dose: "20mg 표기 자료 기준",
    summary:
      "카드형 개별 포장과 물 없이 녹여 먹는 필름 제형으로 소개됩니다. 포장 표시와 용법·용량, 병용 약물을 함께 확인하세요.",
    points: [
      "구강용해필름 제형",
      "타다라필 20mg 표기 확인",
      "보관·정품 표시 점검",
    ],
    note: "제품 표시와 공식 설명서가 현재 안내와 다를 경우 제품 표시와 전문가 안내를 우선합니다.",
  },
};

const faqItems = [
  {
    q: "비닉스와 센트립은 무엇이 다른가요?",
    a: "첨부된 제품 소개 자료 기준으로 비닉스는 실데나필 계열, 센트립은 타다라필 계열 필름형 제품으로 소개됩니다. 성분과 함량, 허가사항이 다를 수 있으므로 이름이나 후기로 비교하지 말고 실제 포장과 설명서를 확인하세요.",
  },
  {
    q: "필름형은 어떻게 복용하나요?",
    a: "제품 설명서에 안내된 방법을 우선하세요. 일반적으로 구강붕해필름은 혀 위에 올려 녹이는 제형으로 소개되지만, 물 없이 복용할 수 있다는 편의성만으로 개인별 복용 가능 여부나 효과를 판단해서는 안 됩니다.",
  },
  {
    q: "복용 전에 꼭 알려야 하는 약이 있나요?",
    a: "현재 복용 중인 모든 처방약·일반의약품·건강기능식품을 의료진 또는 약사에게 알려야 합니다. 특히 질산염 계열 약물이나 심혈관 질환 치료와 관련된 약을 복용 중이라면 임의로 선택하지 마세요.",
  },
  {
    q: "정품과 허가 정보는 어디서 확인하나요?",
    a: "제품명·주성분·함량·제조원·사용기한·보관방법을 포장과 설명서에서 대조하세요. 국내 허가 정보는 식품의약품안전처 의약품안전나라에서 제품명을 검색해 확인할 수 있습니다.",
  },
];

const safetyItems = [
  [
    "01",
    "심혈관 질환",
    "협심증·심근경색 등 심혈관 질환 이력이 있거나 치료 중이라면 먼저 상담하세요.",
  ],
  [
    "02",
    "질산염 계열 약물",
    "니트로글리세린 등 질산염 계열 약물과의 병용 여부를 반드시 확인하세요.",
  ],
  [
    "03",
    "혈압·간·신장 상태",
    "혈압약을 복용하거나 간·신장 기능에 이상이 있다면 전문가에게 알리세요.",
  ],
  [
    "04",
    "이상 반응",
    "흉통·실신감·시야 이상·심한 어지럼이 생기면 복용을 중단하고 즉시 의료기관에 문의하세요.",
  ],
];

function ProductPack({ product }: { product: ProductKey }) {
  const item = products[product];
  return (
    <div
      className={`product-pack product-pack-${product}`}
      aria-label={`${item.name} 필름형 제품 패키지 안내 이미지`}
    >
      <span className="product-pack-top">JUNGNYEOKWON / ODF</span>
      <strong>{item.english}</strong>
      <small>ORAL DISSOLVING FILM</small>
      <b>{item.ingredient}</b>
      <i>{product === "sentrip" ? "20 mg" : "FILM"}</i>
    </div>
  );
}

function scrollToId(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeProduct, setActiveProduct] = useState<ProductKey>("vinix");
  const [storyFilter, setStoryFilter] = useState("전체");
  const storyCategories = [
    "전체",
    "골프",
    "피로회복",
    "술자리",
    "자신감",
    "에너지",
    "정보 가이드",
    "활력관리",
  ];
  const filteredStories = mensStories.filter(
    story =>
      storyFilter === "전체" ||
      story.category.includes(storyFilter) ||
      (storyFilter === "피로회복" &&
        (story.category.includes("과로") || story.category.includes("활력"))) ||
      (storyFilter === "활력관리" && story.category.includes("중장년 활력관리"))
  );



  return (
    <div className="product-site-shell">
      <div className="top-alert">
        <div className="container top-alert-inner">
          <span className="alert-dot" />
          <strong>
            필름형 제품 정보 · 구매 전 성분과 복용 가능 여부를 확인하세요
          </strong>
          <span className="top-alert-note">
            40~60대 남성을 위한 읽기 쉬운 안내
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="정력원 홈">
            <img src={logoImage} alt="정력원 로고" className="brand-mark" />
            <span className="brand-copy">
              <strong>정력원</strong>
              <small>VINIX · SENTRIP GUIDE</small>
            </span>
          </a>
          <nav
            className={mobileMenu ? "main-nav open" : "main-nav"}
            aria-label="주요 메뉴"
          >
            <a href="#products" onClick={() => setMobileMenu(false)}>
              제품 안내
            </a>
            <a href="#compare" onClick={() => setMobileMenu(false)}>
              비교
            </a>
            <a href="#safety" onClick={() => setMobileMenu(false)}>
              복용 전 주의
            </a>
            <a href="#faq" onClick={() => setMobileMenu(false)}>
              FAQ
            </a>
            <Link href="/vitality-care" onClick={() => setMobileMenu(false)}>
              활력관리
            </Link>
          </nav>
          <div className="purchase-cta-wrap">
            <span className="purchase-offer-badge">제품 정보 확인 중</span>
            <a
              className="nav-cta nav-purchase"
              href={purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShoppingCart size={18} /> 구매하기 <ArrowRight size={16} />
            </a>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setMobileMenu(value => !value)}
            aria-label="메뉴 열기"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="product-hero">
          <div className="hero-glow" />
          <div className="container product-hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span>JUNGNYEOKWON</span> FILM-TYPE PRODUCT NOTE · 4060 MEN
              </p>
              <h1>
                비닉스와 센트립,
                <br />
                <em>먼저 정확히</em>
                <br />
                확인하세요.
              </h1>
              <p className="hero-lede">
                필름형 구강붕해 제품은 휴대와 복용이 편리하다는 특징이 있습니다.
                하지만 선택의 시작은 광고가 아니라 주성분, 함량, 허가사항, 현재
                복용약을 확인하는 일입니다.
              </p>
              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() => scrollToId("products")}
                >
                  제품 비교 보기 <ArrowRight size={18} />
                </button>
                <button
                  className="text-button"
                  onClick={() => scrollToId("safety")}
                >
                  복용 전 체크 <ArrowDown size={16} />
                </button>
              </div>
              <div className="hero-trust">
                <ShieldCheck size={19} />
                <span>정보 제공 목적 · 의사 또는 약사 상담 권장</span>
              </div>
            </div>
            <div className="hero-product-stage">
              <div className="hero-stage-card">
                <div className="hero-stage-label">ORAL DISSOLVING FILM</div>
                <div className="hero-stage-products">
                  <ProductPack product="vinix" />
                  <ProductPack product="sentrip" />
                </div>
                <div className="hero-stage-foot">
                  <span>01 / TWO FORMULAS</span>
                  <strong>성분부터 확인</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="focus-strip">
          <div className="container focus-grid">
            <div className="focus-intro">
              <span>CHECK FIRST</span>
              <strong>
                필름형 제품을
                <br />볼 때의 네 가지 기준
              </strong>
            </div>
            <div>
              <FileCheck2 size={24} />
              <strong>성분·함량</strong>
              <small>포장 표기와 설명서</small>
            </div>
            <div>
              <ShieldCheck size={24} />
              <strong>복용 가능 여부</strong>
              <small>현재 약·기저질환</small>
            </div>
            <div>
              <CircleAlert size={24} />
              <strong>주의사항</strong>
              <small>금기·이상 반응</small>
            </div>
          </div>
        </section>

        <section className="section product-intro-section" id="products">
          <div className="container">
            <div className="section-heading product-section-heading">
              <p className="eyebrow">PRODUCT OVERVIEW · VINIX / SENTRIP</p>
              <h2>
                같은 필름형이어도
                <br />
                <em>확인할 내용은 다릅니다.</em>
              </h2>
              <p>
                비닉스와 센트립은 첨부된 제품 소개 자료에서 서로 다른 성분의
                필름형 제품으로 설명됩니다. 아래 내용은 구매 전 확인을 돕는
                정보이며, 실제 복용은 제품 표시와 전문가 안내를 우선하세요.
              </p>
            </div>
            <div className="product-tabs" role="tablist" aria-label="제품 선택">
              <button
                className={activeProduct === "vinix" ? "active" : ""}
                onClick={() => setActiveProduct("vinix")}
                role="tab"
                aria-selected={activeProduct === "vinix"}
              >
                비닉스 <span>실데나필 계열</span>
              </button>
              <button
                className={activeProduct === "sentrip" ? "active" : ""}
                onClick={() => setActiveProduct("sentrip")}
                role="tab"
                aria-selected={activeProduct === "sentrip"}
              >
                센트립 <span>타다라필 계열</span>
              </button>
            </div>
            <article className="featured-product">
              <a
                className="featured-product-visual"
                href={purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${products[activeProduct].name} 구매 페이지 열기`}
              >
                <ProductPack product={activeProduct} />
                <span className="click-note">제품 정보·구매 페이지 ↗</span>
              </a>
              <div className="featured-product-copy">
                <p className="card-kicker">
                  {products[activeProduct].english} · ORAL DISSOLVING FILM
                </p>
                <h3>
                  {products[activeProduct].name}
                  <br />
                  <span>{products[activeProduct].ingredient}</span>
                </h3>
                <p>{products[activeProduct].summary}</p>
                <div className="spec-row">
                  <div>
                    <small>주성분</small>
                    <strong>{products[activeProduct].ingredient}</strong>
                  </div>
                  <div>
                    <small>제형</small>
                    <strong>필름형</strong>
                  </div>
                  <div>
                    <small>우선순위</small>
                    <strong>설명서 확인</strong>
                  </div>
                </div>
                <ul className="product-points">
                  {products[activeProduct].points.map(point => (
                    <li key={point}>
                      <Check size={17} />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="product-note">
                  <CircleAlert size={17} />
                  {products[activeProduct].note}
                </p>
                <a
                  className="outline-button"
                  href={purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  제품 정보 확인 <ArrowRight size={16} />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="section compare-product-section" id="compare">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">SIDE-BY-SIDE CHECK</p>
              <h2>
                비교는 이름보다
                <br />
                <em>성분과 주의사항</em>부터.
              </h2>
              <p>
                필름형이라는 공통점은 복용 편의성에 관한 설명입니다. 어느 제품이
                더 좋다고 단정하지 말고, 내 건강 상태에 맞는지 확인하는 순서가
                먼저입니다.
              </p>
            </div>
            <div className="comparison-table">
              <div className="comparison-head">
                <span>확인 항목</span>
                <strong>비닉스</strong>
                <strong>센트립</strong>
              </div>
              <div className="comparison-row">
                <span>소개 자료의 성분</span>
                <b>실데나필 계열</b>
                <b>타다라필 계열</b>
              </div>
              <div className="comparison-row">
                <span>제형</span>
                <b>구강붕해 필름</b>
                <b>구강용해 필름</b>
              </div>
              <div className="comparison-row">
                <span>구매 전 우선 확인</span>
                <b>함량·허가·복용약</b>
                <b>함량·허가·보관법</b>
              </div>
              <div className="comparison-row">
                <span>주의할 점</span>
                <b>임의 추가 복용 금지</b>
                <b>병용 약물 확인</b>
              </div>
            </div>
          </div>
        </section>

        <section className="section safety-section" id="safety">
          <div className="container">
            <div className="section-heading light-heading">
              <p className="eyebrow">BEFORE YOU USE</p>
              <h2>
                복용 전 네 가지를
                <br />
                <em>꼭 확인해 주세요.</em>
              </h2>
              <p>
                제품의 성분이 무엇인지 아는 것만으로 충분하지 않습니다. 현재
                복용 중인 약과 질환, 이상 반응의 신호까지 함께 살펴야 합니다.
              </p>
            </div>
            <div className="safety-grid">
              {safetyItems.map(([no, title, text]) => (
                <article className="safety-box" key={no}>
                  <span>{no}</span>
                  <CircleAlert size={22} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="safety-note">
              <CircleAlert size={20} />
              <p>
                <strong>중요 안내</strong> 이 페이지는 의학적 진단이나 처방을
                대신하지 않습니다. 제품을 함께 복용하거나 용량을 바꾸기 전 의사
                또는 약사에게 제품명과 현재 복용약을 보여 주세요.
              </p>
            </div>
          </div>
        </section>

        <section className="section guide-product-section">
          <div className="container guide-product-grid">
            <div className="section-heading">
              <p className="eyebrow">A PRACTICAL GUIDE</p>
              <h2>
                구매 전에
                <br />
                <em>이 순서대로</em> 확인하세요.
              </h2>
              <p>
                온라인 제품 정보는 서로 다를 수 있습니다. 확인할 내용을 순서대로
                정리하면 불필요한 오해를 줄일 수 있습니다.
              </p>
            </div>
            <div className="guide-steps">
              <article>
                <span>01</span>
                <div>
                  <h3>포장 표기를 읽기</h3>
                  <p>
                    제품명, 주성분, 함량, 제조원, 사용기한, 보관방법을
                    확인합니다.
                  </p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>복용약 목록 준비하기</h3>
                  <p>
                    처방약·일반약·건강기능식품을 적어 두고 병용 가능 여부를
                    질문합니다.
                  </p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <h3>허가 정보와 판매처 점검</h3>
                  <p>
                    <a
                      href="https://nedrug.mfds.go.kr"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      의약품안전나라 ↗
                    </a>
                    에서 공식 정보를 확인하고 과장 광고를 경계합니다.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section mens-story-section" id="mens-story">
          <div className="container mens-story-layout">
            <div className="story-heading">
              <p className="eyebrow">MEN'S COMMON GROUND</p>
              <span className="section-index">07</span>
              <h2>
                중년 남성의 고민을
                <br />
                <em>정보로 풀어봅니다.</em>
              </h2>
              <p>
                자신감, 과로, 골프, 회식, 떨어지는 에너지와 활력관리. 비슷한
                시간을 지나는 남성들을 위한 콘텐츠 아카이브입니다.
              </p>
              <Link className="story-landing-link" href="/vitality-care">
                활력관리 전체 보기 <ArrowRight size={16} />
              </Link>
            </div>
            <div className="story-board">
              <div className="story-filters" aria-label="남성공감 주제 필터">
                {storyCategories.map(category => (
                  <button
                    key={category}
                    className={storyFilter === category ? "active" : ""}
                    onClick={() => setStoryFilter(category)}
                    aria-pressed={storyFilter === category}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <p className="story-result-count">
                {storyFilter === "전체" ? "전체 글" : storyFilter} ·{" "}
                {filteredStories.length}편
              </p>
              <div className="story-grid">
                {filteredStories.slice(0, 12).map(story => {
                  const index = mensStories.indexOf(story);
                  return (
                    <Link
                      className="story-card"
                      href={storyPath(index)}
                      key={story.title}
                    >
                      {story.image && (
                        <img
                          className="story-card-image"
                          src={story.image}
                          alt={story.imageAlt || story.title}
                          loading="lazy"
                        />
                      )}
                      <div className="story-card-meta">
                        <span>{story.category}</span>
                      </div>
                      <h3>{story.title}</h3>
                      <p>{story.excerpt}</p>
                      <b>
                        상세 읽기 <ArrowRight size={15} />
                      </b>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div className="section-side">
              <span className="section-index">08</span>
              <p>
                FAQ
                <br />
                <strong>
                  자주 묻는
                  <br />
                  질문
                </strong>
              </p>
              <span className="side-rule" />
            </div>
            <div className="faq-content">
              <div className="section-heading">
                <p className="eyebrow">CLEAR ANSWERS</p>
                <h2>
                  궁금한 점을
                  <br />
                  <em>차분히 확인하세요.</em>
                </h2>
              </div>
              <div className="faq-list">
                {faqItems.map((item, index) => (
                  <div
                    className={
                      openFaq === index ? "faq-item active" : "faq-item"
                    }
                    key={item.q}
                  >
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      aria-expanded={openFaq === index}
                    >
                      <span>
                        <i>0{index + 1}</i>
                        {item.q}
                      </span>
                      <ChevronDown size={20} />
                    </button>
                    {openFaq === index && <p>{item.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="product-cta-section">
          <div className="container product-cta-inner">
            <div>
              <p className="eyebrow">NEXT STEP</p>
              <h2>
                비닉스·센트립 정보를
                <br />
                <em>확인한 뒤 결정하세요.</em>
              </h2>
              <p>구매 전 제품 표시와 복용 전 주의사항을 다시 확인해 보세요.</p>
            </div>
            <a
              className="primary-button cta-button"
              href={purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShoppingCart size={19} /> 구매하기 <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="brand footer-brand">
            <img src={logoImage} alt="정력원 로고" className="brand-mark" />
            <span className="brand-copy">
              <strong>정력원</strong>
              <small>JUNGNYEOKWON</small>
            </span>
          </div>
          <p>
            비닉스·센트립 필름형 제품의 성분과 복용 전 확인사항을 안내합니다.
            의약품 선택은 의료 전문가와 상의하세요.
          </p>
          <span>© 2026 JUNGNYEOKWON</span>
        </div>
      </footer>
    </div>
  );
}
