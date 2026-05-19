# 라우터 프로젝트 🗺️
React Router를 활용해 멀티 페이지 구조를 구현한 프로젝트입니다.

## 📌 프로젝트 소개
공통 레이아웃(Header/Footer)을 유지하며 여러 페이지 간 이동을 구현했습니다.

## ⚙️ 주요 기능
- NavLink 활성 스타일 적용
- 동적 라우팅 및 URL 파라미터 추출
- 홈 Swiper 슬라이더 (자동 재생 등)
- 404 NotFound 페이지 처리

## 📁 페이지 구조
/           → 홈
/about      → 소개 (/about/:id 상세)
/board      → 게시판 (/board/:id 상세)
/company    → 회사 소개
*           → 404 NotFound

## 🛠 사용 기술
- React / React Router DOM
- Swiper
- Vite / CSS
