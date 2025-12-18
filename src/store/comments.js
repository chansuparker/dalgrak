import { atom } from 'recoil';

const commentAtom = atom({
  key: 'boardCommentsState',
  default: []
});

export const boardCommentsState = commentAtom;
export const commentsState = commentAtom; // 기존 코드와의 호환성 유지