// src/mocks/boardData.js
// 새로 만들 파일입니다

export const mockPosts = [
  {
    id: 1,
    title: '프로그래밍 스터디 모집합니다 (자바스크립트/리액트)',
    author: '코딩왕',
    content: '안녕하세요! 프론트엔드 개발 스터디원을 모집합니다. 매주 토요일 오후 2시에 강남역 근처 스터디카페에서 만나요. 관심 있으신 분은 댓글 남겨주세요!',
    category: 'daily',
    date: '2025-05-10T14:35:00',
    createdAt: '2025-05-10T14:35:00',
    viewCount: 128,
    commentCount: 8,
    likeCount: 24,
    tags: ['스터디', '자바스크립트', '리액트', '프론트엔드']
  },
  {
    id: 2,
    title: '알고리즘 문제 해결 방법 좀 도와주세요',
    author: '알고리즘초보',
    content: 'BOJ 1260번 DFS와 BFS 문제를 풀고 있는데, 시간 초과가 계속 발생합니다. 아래 코드 좀 봐주실 분 있을까요?\n\n```python\ndef dfs(start):\n    visited[start] = True\n    print(start, end=" ")\n    \n    for i in range(1, n + 1):\n        if graph[start][i] == 1 and not visited[i]:\n            dfs(i)\n```',
    category: 'question',
    date: '2025-05-12T10:15:00',
    createdAt: '2025-05-12T10:15:00',
    viewCount: 56,
    commentCount: 3,
    likeCount: 5,
    tags: ['알고리즘', '파이썬', '코딩테스트', '도움요청']
  },
  {
    id: 3,
    title: '김치찌개 맛있게 만드는 꿀팁',
    author: '요리왕',
    content: '안녕하세요! 오늘은 제가 김치찌개를 맛있게 만드는 방법을 공유해드리려고 합니다.\n\n1. 김치는 충분히 익은 것으로 사용하세요.\n2. 돼지고기는 목살이나 삼겹살이 가장 맛있어요.\n3. 물 대신 멸치육수를 사용하면 더 깊은 맛이 납니다.\n4. 마지막에 대파와 청양고추를 넣어주세요.\n5. 설탕을 조금 넣으면 감칠맛이 올라갑니다.',
    category: 'recipe',
    date: '2025-05-08T19:20:00',
    createdAt: '2025-05-08T19:20:00',
    viewCount: 210,
    commentCount: 12,
    likeCount: 42,
    tags: ['레시피', '한식', '김치찌개', '요리팁']
  },
  {
    id: 4,
    title: '프론트엔드 개발자 포트폴리오 피드백 부탁드립니다',
    author: '취준생123',
    content: '안녕하세요! 곧 취업 시즌이라 포트폴리오를 만들었는데 피드백 부탁드립니다.\n포트폴리오 링크: https://myfrontend-portfolio.vercel.app\n\n특히 프로젝트 설명 부분과 기술 스택 표현 방식에 대해 조언 주시면 감사하겠습니다.',
    category: 'daily',
    date: '2025-05-13T16:45:00',
    createdAt: '2025-05-13T16:45:00',
    viewCount: 89,
    commentCount: 7,
    likeCount: 15,
    tags: ['취업준비', '포트폴리오', '프론트엔드', '피드백요청']
  },
  {
    id: 5,
    title: 'VS Code 유용한 단축키 모음',
    author: '개발왕',
    content: '개발 효율성을 높여주는 VS Code 단축키를 공유합니다!\n\n- Ctrl+Shift+P: 명령 팔레트 열기\n- Alt+위/아래 화살표: 현재 줄 이동\n- Ctrl+D: 다음 선택 항목 추가\n- F2: 심볼 이름 변경\n- Ctrl+`: 터미널 열기\n- Ctrl+B: 사이드바 토글\n- Ctrl+Tab: 열린 파일 간 전환\n- Ctrl+/: 주석 토글\n\n여러분만의 유용한 단축키가 있다면 댓글로 공유해주세요!',
    category: 'tip',
    date: '2025-05-09T11:25:00',
    createdAt: '2025-05-09T11:25:00',
    viewCount: 175,
    commentCount: 9,
    likeCount: 31,
    tags: ['VS Code', '개발팁', '단축키', '생산성']
  },
  {
    id: 6,
    title: '학교 프로젝트 팀원 모집합니다 (마감 임박)',
    author: '팀장님',
    content: '데이터베이스 설계 및 구현 프로젝트 팀원을 모집합니다.\n프로젝트 기간: 6월 1일 ~ 6월 30일\n필요 인원: 백엔드 개발자 1명, DB 설계자 1명\n\n우리 팀은 이미 프론트엔드 개발자 2명이 있습니다. 관심 있으신 분은 010-1234-5678로 연락주세요!',
    category: 'daily',
    date: '2025-05-14T09:30:00',
    createdAt: '2025-05-14T09:30:00',
    viewCount: 42,
    commentCount: 2,
    likeCount: 7,
    tags: ['팀원모집', '프로젝트', '데이터베이스', '백엔드']
  },
  {
    id: 7,
    title: '이번 달 개발자 컨퍼런스 정보 공유',
    author: '정보통',
    content: '안녕하세요! 이번 달에 열리는 개발자 컨퍼런스 정보를 공유합니다.\n\n1. Seoul JS Conference - 5월 20일, 코엑스\n2. DEVIEW 2025 - 5월 25-26일, 삼성동 그랜드 인터컨티넨탈\n3. 파이콘 한국 2025 - 5월 31일 ~ 6월 2일, 강남 코엑스\n\n사전 등록 중인 행사가 많으니 관심 있는 분들은 서둘러 신청하세요!',
    category: 'info',
    date: '2025-05-05T15:10:00',
    createdAt: '2025-05-05T15:10:00',
    viewCount: 135,
    commentCount: 5,
    likeCount: 28,
    tags: ['컨퍼런스', '개발행사', '네트워킹', '정보공유']
  },
  {
    id: 8,
    title: '면접 후기: 네이버 프론트엔드 개발자',
    author: '취준성공자',
    content: '안녕하세요, 지난 주에 네이버 프론트엔드 개발자 면접을 보고 합격한 경험을 공유하고자 합니다.\n\n1차 기술 면접에서는 주로 자바스크립트 기본과 리액트 훅에 관한 질문이 많았어요. 특히 클로저와 이벤트 루프 관련 질문이 까다로웠습니다. 2차 면접에서는 실제 코드 리뷰와 라이브 코딩 테스트가 있었고, 3차는 컬쳐핏 면접이었습니다.\n\n준비하실 분들을 위해 제가 받았던 질문들을 정리해봤어요...',
    category: 'daily',
    date: '2025-05-11T12:50:00',
    createdAt: '2025-05-11T12:50:00',
    viewCount: 312,
    commentCount: 18,
    likeCount: 76,
    tags: ['면접후기', '취업성공', '네이버', '프론트엔드']
  },
  {
    id: 9,
    title: '자바스크립트에서 비동기 처리 방법 총정리',
    author: 'JS마스터',
    content: '자바스크립트에서 비동기 처리를 위한 다양한 방법을 정리해봤습니다.\n\n1. 콜백 함수\n```javascript\nfunction fetchData(callback) {\n  setTimeout(() => {\n    callback(\'Data received\');\n  }, 1000);\n}\n```\n\n2. Promise\n```javascript\nfunction fetchData() {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      resolve(\'Data received\');\n    }, 1000);\n  });\n}\n```\n\n3. async/await\n```javascript\nasync function getData() {\n  const result = await fetchData();\n  console.log(result);\n}\n```\n\n각 방식의 장단점과 사용 상황에 대해 토론해볼까요?',
    category: 'tip',
    date: '2025-05-07T08:20:00',
    createdAt: '2025-05-07T08:20:00',
    viewCount: 245,
    commentCount: 14,
    likeCount: 52,
    tags: ['자바스크립트', '비동기', 'Promise', 'async/await']
  },
  {
    id: 10,
    title: '토스 코딩 테스트 후기 (프론트엔드)',
    author: '코테도전자',
    content: '지난 주 토스의 프론트엔드 개발자 코딩 테스트를 봤습니다. 문제 유형과 난이도를 공유드려요.\n\n총 4문제가 출제되었고, 2시간 동안 진행됐습니다.\n1. 문자열 처리 - 정규식 활용해서 특정 패턴 찾기\n2. API 연동 - 주어진 API로 데이터 가져와서 처리하기\n3. UI 구현 - 주어진 디자인대로 인터랙티브한 컴포넌트 만들기\n4. 알고리즘 - 그래프 탐색 문제\n\n3번 UI 구현이 가장 까다로웠는데, 시간 내에 완벽하게 구현하기는 어려웠습니다. 다들 코딩 테스트 준비 화이팅하세요!',
    category: 'question',
    date: '2025-05-13T20:05:00',
    createdAt: '2025-05-13T20:05:00',
    viewCount: 189,
    commentCount: 11,
    likeCount: 37,
    tags: ['코딩테스트', '토스', '면접준비', '취업준비']
  }
];

export const mockComments = [
  // 1번 게시글 댓글
  {
    id: 1,
    postId: 1,
    author: '리액트러버',
    content: '저도 참여하고 싶어요! 이메일 주소 남깁니다 - react_lover@gmail.com',
    createdAt: '2025-05-10T15:20:00'
  },
  {
    id: 2,
    postId: 1,
    author: '자바스크린이',
    content: '초보자도 참여 가능한가요?',
    createdAt: '2025-05-10T16:05:00'
  },
  {
    id: 3,
    postId: 1,
    author: '코딩왕',
    content: '네 초보자도 환영합니다!',
    createdAt: '2025-05-10T16:15:00'
  },
  
  // 2번 게시글 댓글
  {
    id: 4,
    postId: 2,
    author: '알고리즘고수',
    content: '인접 행렬 대신 인접 리스트를 사용해보세요. 시간 복잡도가 O(n²)에서 O(n+e)로 줄어듭니다.',
    createdAt: '2025-05-12T11:30:00'
  },
  
  // 3번 게시글 댓글
  {
    id: 5,
    postId: 3,
    author: '먹방중독자',
    content: '어제 이 레시피대로 해봤는데 정말 맛있었어요! 감사합니다~',
    createdAt: '2025-05-09T10:15:00'
  },
  {
    id: 6,
    postId: 3,
    author: '요리초보',
    content: '청양고추 대신 다른 걸로 대체할 수 있을까요?',
    createdAt: '2025-05-09T12:40:00'
  },
  {
    id: 7,
    postId: 3,
    author: '요리왕',
    content: '청양고추 대신 일반 풋고추나 홍고추로 대체해도 좋습니다. 매운맛이 덜하겠지만 비슷한 향은 느낄 수 있어요.',
    createdAt: '2025-05-09T13:05:00'
  },
  
  // 다른 게시글 댓글들
  {
    id: 8,
    postId: 4,
    author: '프론트개발자',
    content: '포트폴리오 잘 봤습니다. 프로젝트 설명에 기술적 도전과 해결 방법을 더 자세히 적으시면 좋을 것 같아요!',
    createdAt: '2025-05-13T18:20:00'
  },
  {
    id: 9,
    postId: 5,
    author: '단축키마스터',
    content: 'Ctrl+Shift+L도 유용해요! 현재 선택한 모든 항목을 한 번에 선택할 수 있습니다.',
    createdAt: '2025-05-09T14:30:00'
  },
  {
    id: 10,
    postId: 8,
    author: '곧면접자',
    content: '정말 유익한 정보 감사합니다! 혹시 기술 면접에서 가장 어려웠던 질문이 무엇이었나요?',
    createdAt: '2025-05-11T15:40:00'
  }
];