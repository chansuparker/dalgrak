// src/features/board/hooks/useBoardData.js
import { useState, useCallback, useEffect } from 'react';

export function useBoardData() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // 필터링 상태
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('');
  const [searchType, setSearchType] = useState('title');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [sortType, setSortType] = useState('latest');
  
  // 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // 목업 데이터를 훅 내부에 직접 정의
  const mockPosts = [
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
      content: 'BOJ 1260번 DFS와 BFS 문제를 풀고 있는데, 시간 초과가 계속 발생합니다. 아래 코드 좀 봐주실 분 있을까요?',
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
      content: '안녕하세요! 오늘은 제가 김치찌개를 맛있게 만드는 방법을 공유해드리려고 합니다.',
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
      content: '안녕하세요! 곧 취업 시즌이라 포트폴리오를 만들었는데 피드백 부탁드립니다.',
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
      content: '개발 효율성을 높여주는 VS Code 단축키를 공유합니다!',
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
      content: '데이터베이스 설계 및 구현 프로젝트 팀원을 모집합니다.',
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
      content: '안녕하세요! 이번 달에 열리는 개발자 컨퍼런스 정보를 공유합니다.',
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
      content: '안녕하세요, 지난 주에 네이버 프론트엔드 개발자 면접을 보고 합격한 경험을 공유하고자 합니다.',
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
      content: '자바스크립트에서 비동기 처리를 위한 다양한 방법을 정리해봤습니다.',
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
      content: '지난 주 토스의 프론트엔드 개발자 코딩 테스트를 봤습니다.',
      category: 'question',
      date: '2025-05-13T20:05:00',
      createdAt: '2025-05-13T20:05:00',
      viewCount: 189,
      commentCount: 11,
      likeCount: 37,
      tags: ['코딩테스트', '토스', '면접준비', '취업준비']
    }
  ];

  const fetchPosts = useCallback(() => {
    setLoading(true);
    try {
      // 목업 데이터 사용
      let filteredPosts = [...mockPosts];
      
      // 카테고리 필터링
      if (activeCategory !== 'all') {
        filteredPosts = filteredPosts.filter(post => post.category === activeCategory);
      }
      
      // 태그 필터링
      if (selectedTag) {
        filteredPosts = filteredPosts.filter(post => 
          post.tags && post.tags.includes(selectedTag)
        );
      }
      
      // 검색 필터링
      if (searchKeyword) {
        const keyword = searchKeyword.toLowerCase();
        filteredPosts = filteredPosts.filter(post => {
          if (searchType === 'title') {
            return post.title.toLowerCase().includes(keyword);
          } else if (searchType === 'content') {
            return post.content.toLowerCase().includes(keyword);
          } else if (searchType === 'author') {
            return post.author.toLowerCase().includes(keyword);
          }
          return true;
        });
      }
      
      // 정렬
      filteredPosts = filteredPosts.sort((a, b) => {
        if (sortType === 'latest') {
          return new Date(b.createdAt) - new Date(a.createdAt);
        } else if (sortType === 'views') {
          return b.viewCount - a.viewCount;
        } else if (sortType === 'likes') {
          return b.likeCount - a.likeCount;
        } else if (sortType === 'comments') {
          return b.commentCount - a.commentCount;
        }
        return 0;
      });
      
      // 페이지네이션
      const postsPerPage = 5;
      const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
      const startIndex = (currentPage - 1) * postsPerPage;
      const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);
      
      setPosts(paginatedPosts);
      setTotalPages(totalPages);
      setLoading(false);
    } catch (err) {
      console.error('목업 데이터 처리 중 오류 발생:', err);
      setError('데이터를 불러오는 중 오류가 발생했습니다.');
      setLoading(false);
    }
  }, [activeCategory, selectedTag, searchType, searchKeyword, sortType, currentPage]);
  
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return {
    posts,
    loading,
    error,
    activeCategory, 
    setActiveCategory,
    selectedTag, 
    setSelectedTag,
    searchType,
    setSearchType,
    searchKeyword,
    setSearchKeyword,
    sortType,
    setSortType,
    currentPage, 
    setCurrentPage,
    totalPages
  };
}