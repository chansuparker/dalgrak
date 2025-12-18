// src/utils/mockDataUtils.js
import { mockPosts, mockComments } from '../mocks/boardData';

export function getMockPostById(id) {
  return mockPosts.find(post => post.id === parseInt(id)) || null;
}

export function getMockCommentsByPostId(postId) {
  return mockComments.filter(comment => comment.postId === parseInt(postId)) || [];
}