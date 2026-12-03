/* =====================================================
 *  쿠키샵 설정 파일 — 기념일마다 여기만 고치면 됩니다.
 * ===================================================== */
window.SHOP_CONFIG = {
  // 가게 / 시즌 정보
  shopName: "오븐 쿠키샵",
  seasonTitle: "Christmas Cookie Box",
  seasonSubtitle: "따뜻한 오븐에서 구운 크리스마스 한정 쿠키 🎄",
  orderPeriod: "12/3(목) ~ 12/18(금) 주문 마감 · 12/21(월)부터 순차 발송",

  // Google Apps Script 웹앱 URL (README 2단계 참고)
  // 비워두면 '데모 모드'로 동작합니다 (주문이 내 브라우저에만 저장됨).
  API_URL: "https://script.google.com/macros/s/AKfycbzZUKfZkR3Des-A2mR8QX90iEFnXgfncHDz5uK_AQ_lC9eLG2AdbSDOMif9CCprwRLK/exec",

  // 입금 계좌
  bank: {
    name: "카카오뱅크",
    number: "3333-00-0000000",
    holder: "홍길동",
  },

  // 배송비 정책
  shipping: {
    base: 3500,       // 기본 배송비
    jeju: 4500,       // 제주도 배송비
    freeOver: 100000, // 이 금액 이상이면 무료 배송
  },

  // 입금 기한 (시간)
  depositHours: 1,

  // 로젠택배 배송조회
  trackingUrl: "https://www.ilogen.com/web/personal/tkSearch",

  // 상품 목록
  //  - id: 영문/숫자 고유값 (apps-script/Code.gs 의 PRODUCTS 와 id·가격을 똑같이 맞춰주세요)
  //  - image: 사진 주소(비우면 emoji 표시). 예: "images/gingerbread.jpg"
  //  - soldOut: true 로 바꾸면 품절 표시
  products: [
    { id: "gingerbread", name: "진저브레드맨 쿠키", desc: "시나몬·생강 향이 가득한 크리스마스 대표 쿠키", price: 3500, emoji: "🍪", image: "", soldOut: false },
    { id: "tree",        name: "트리 아이싱 쿠키",   desc: "초록 아이싱과 스프링클로 꾸민 트리 쿠키",       price: 4000, emoji: "🎄", image: "", soldOut: false },
    { id: "snowman",     name: "눈사람 쿠키",        desc: "바닐라 버터 쿠키 위에 하얀 눈사람",             price: 4000, emoji: "⛄", image: "", soldOut: false },
    { id: "santa",       name: "산타 쿠키",          desc: "딸기 아이싱으로 그린 산타 얼굴",                 price: 4500, emoji: "🎅", image: "", soldOut: false },
    { id: "snowball",    name: "스노우볼 쿠키 (6개입)", desc: "슈가파우더를 듬뿍 입힌 호두 스노우볼",       price: 6500, emoji: "❄️", image: "", soldOut: false },
    { id: "giftbox",     name: "크리스마스 선물 박스", desc: "인기 쿠키 8종 + 리본 포장 + 메시지 카드",     price: 28000, emoji: "🎁", image: "", soldOut: false },
  ],
};
