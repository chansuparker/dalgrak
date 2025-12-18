// src/pages/BoardDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { userState } from '../store/atoms';
import CommentSection from '../components/board/CommentSection';
import { PageTransition } from '../components/animation/PageTransition';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorAlert from '../components/common/ErrorAlert';
import { boardCommentsState } from '../store/comments';

function BoardDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useRecoilValue(userState);
  const setComments = useSetRecoilState(boardCommentsState);
  
  // 목업 상태
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [liked, setLiked] = useState(false);

  // 게시글 목업 데이터
  const mockPosts = [
  {
    id: 1,
    title: '프로그래밍 스터디 모집합니다 (자바스크립트/리액트)',
    author: '코딩왕',
    content: '안녕하세요! 프론트엔드 개발 스터디원을 모집합니다. 매주 토요일 오후 2시에 강남역 근처 스터디카페에서 만나요. 관심 있으신 분은 댓글 남겨주세요!',
    category: 'daily',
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
    createdAt: '2025-05-08T19:20:00',
    viewCount: 210,
    commentCount: 12,
    likeCount: 42,
    tags: ['레시피', '한식', '김치찌개', '요리팁']
  },
  
  // 추가 게시글
  {
    id: 8,
    title: '면접 후기: 네이버 프론트엔드 개발자',
    author: '취준성공자',
    content: '안녕하세요, 지난 주에 네이버 프론트엔드 개발자 면접을 보고 합격한 경험을 공유하고자 합니다.\n\n1차 기술 면접에서는 주로 자바스크립트 기본과 리액트 훅에 관한 질문이 많았어요. 특히 클로저와 이벤트 루프 관련 질문이 까다로웠습니다. 2차 면접에서는 실제 코드 리뷰와 라이브 코딩 테스트가 있었고, 3차는 컬쳐핏 면접이었습니다.\n\n준비하실 분들을 위해 제가 받았던 질문들을 정리해봤어요...',
    category: 'daily',
    createdAt: '2025-05-11T12:50:00',
    viewCount: 312,
    commentCount: 18,
    likeCount: 76,
    tags: ['면접후기', '취업성공', '네이버', '프론트엔드']
  },
  {
    id: 10,
    title: '토스 코딩 테스트 후기 (프론트엔드)',
    author: '코테도전자',
    content: '지난 주 토스의 프론트엔드 개발자 코딩 테스트를 봤습니다. 문제 유형과 난이도를 공유드려요.\n\n총 4문제가 출제되었고, 2시간 동안 진행됐습니다.\n1. 문자열 처리 - 정규식 활용해서 특정 패턴 찾기\n2. API 연동 - 주어진 API로 데이터 가져와서 처리하기\n3. UI 구현 - 주어진 디자인대로 인터랙티브한 컴포넌트 만들기\n4. 알고리즘 - 그래프 탐색 문제\n\n3번 UI 구현이 가장 까다로웠는데, 시간 내에 완벽하게 구현하기는 어려웠습니다. 다들 코딩 테스트 준비 화이팅하세요!',
    category: 'question',
    createdAt: '2025-05-13T20:05:00',
    viewCount: 189,
    commentCount: 11,
    likeCount: 37,
    tags: ['코딩테스트', '토스', '면접준비', '취업준비']
  }
  // 필요한 경우 더 많은 게시글 데이터 추가
];

  // 댓글 목업 데이터
  const mockComments = [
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
    }
  ];

  // 게시글 데이터 가져오기
useEffect(() => {
  setIsLoading(true);
  
  // 목업 데이터로 게시글 찾기
  const postId = parseInt(id);
  console.log("현재 ID:", id, "변환된 ID:", postId, "타입:", typeof postId); // 디버깅용
  
  const foundPost = mockPosts.find(post => post.id === postId);
  console.log("찾은 게시글:", foundPost); // 디버깅용
  
  // 해당 게시글의 댓글만 필터링
  const postComments = mockComments.filter(comment => comment.postId === postId);
  
  // Recoil 상태에 댓글 설정
  setComments(postComments);
  
  setTimeout(() => {
    if (foundPost) {
      setPost(foundPost);
      setLiked(false); // 좋아요 상태 초기화
    } else {
      setError('게시글을 찾을 수 없습니다. ID: ' + postId); // 상세 오류 메시지
    }
    setIsLoading(false);
  }, 300);
  
}, [id, setComments]);
  
  // 좋아요 토글 처리
  const handleLikeToggle = () => {
    if (!user.isLoggedIn) {
      alert('로그인 후 이용해주세요.');
      navigate('/login', { state: { from: `/board/${id}` } });
      return;
    }
    
    setLiked(!liked);
    if (post) {
      setPost({
        ...post,
        likeCount: liked ? post.likeCount - 1 : post.likeCount + 1
      });
    }
  };
  
  // 게시글 수정 페이지로 이동
  const handleEdit = () => {
    navigate(`/board/edit/${id}`);
  };
  
  // 게시글 삭제 처리
  const handleDelete = async () => {
    if (!window.confirm('정말 이 게시글을 삭제하시겠습니까?')) {
      return;
    }
    
    setIsLoading(true);
    
    // 목업 데이터에서 삭제하는 대신 알림만 표시
    setTimeout(() => {
      alert('게시글이 삭제되었습니다.');
      navigate('/board');
      setIsLoading(false);
    }, 500);
  };
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!post) return <ErrorAlert message="게시글을 찾을 수 없습니다." />;
  
  const isAuthor = user.id === post.authorId;
  const formattedDate = new Date(post.createdAt).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto p-4">
        <div className="mb-4">
          <button
            onClick={() => navigate('/board')}
            className="flex items-center text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            목록으로
          </button>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold dark:text-white">{post.title}</h1>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full">
                {post.category}
              </span>
            </div>
            
            <div className="flex justify-between items-center mt-2">
              <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                <span className="mr-4">{post.author}</span>
                <span>{formattedDate}</span>
              </div>
              <div className="flex text-gray-600 dark:text-gray-400 text-sm">
                <span className="mr-3">조회 {post.viewCount}</span>
                <span>댓글 {post.commentCount}</span>
              </div>
            </div>
          </div>
          
          <div className="post-content mb-6">
            {post.images && post.images.length > 0 && (
              <div className="post-images mb-4">
                {post.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`게시글 이미지 ${index + 1}`}
                    className="max-w-full max-h-96 mb-4 rounded-lg"
                  />
                ))}
              </div>
            )}
            
            <div className="prose dark:prose-invert max-w-none">
              {post.content.split('\n').map((paragraph, index) => (
                paragraph ? <p key={index}>{paragraph}</p> : <br key={index} />
              ))}
            </div>
            
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-between border-t border-b border-gray-200 dark:border-gray-700 py-4 mb-6">
            <button
              onClick={handleLikeToggle}
              className={`flex items-center gap-1 ${
                liked 
                  ? 'text-red-500 dark:text-red-400' 
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <svg className="w-5 h-5" fill={liked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
              <span>좋아요 {post.likeCount || 0}</span>
            </button>
            
            {user.name === post.author && (
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="small"
                  onClick={handleEdit}
                >
                  수정
                </Button>
                <Button
                  variant="danger"
                  size="small"
                  onClick={handleDelete}
                >
                  삭제
                </Button>
              </div>
            )}
          </div>
          
          <CommentSection postId={parseInt(id)} />
        </div>
      </div>
    </PageTransition>
  );
}

export default BoardDetail;