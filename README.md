# AIPIA News

Hacker News API를 활용한 React + TypeScript 뉴스 게시판 과제입니다.

## 주요 기능

- Top, New, Best Stories 탭 전환
- Hacker News 목록 및 상세 API 연동
- 뉴스 카드형 목록 UI
- 카드 클릭 시 상세 페이지 이동
- 상세 페이지에서 제목, 작성자, 점수, 작성일, 글 URL 표시
- React Query 기반 API 캐싱 및 중복 호출 최소화
- Zustand persist 기반 탭 상태 localStorage 저장
- 로딩 skeleton, sticky header, responsive grid 적용

## 기술 스택

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn-style components
- React Query
- Zustand
- React Router

## 실행 방법

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## API

- https://github.com/HackerNews/API
- https://hacker-news.firebaseio.com/v0/topstories.json
- https://hacker-news.firebaseio.com/v0/newstories.json
- https://hacker-news.firebaseio.com/v0/beststories.json
- https://hacker-news.firebaseio.com/v0/item/{id}.json
