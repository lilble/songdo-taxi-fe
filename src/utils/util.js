export function formatKoreanDateTime(isoString, timeZone = "Asia/Seoul") {
  const date = new Date(isoString); // ISO 문자열을 Date 객체로 변환
  return new Intl.DateTimeFormat("ko-KR", {
    // 한국어 로케일 포맷터 생성
    timeZone, // 타임존(기본: 서울)
    year: "numeric", // 연도: 2025년
    month: "long", // 월: 10월
    day: "numeric", // 일: 13일
    weekday: "long", // 요일: 월요일/화요일 등
    hour: "numeric", // 시: 12
    minute: "2-digit", // 분: 45
    hour12: true, // 12시간제(오전/오후 표기)
  }).format(date); // 최종 문자열 반환
}
