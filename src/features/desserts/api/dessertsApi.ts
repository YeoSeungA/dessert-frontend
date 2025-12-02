import { axiosClient } from '../../../lib/axiosClient';
import type{ Dessert } from '../../../types/dessert';

/** 모든 디저트 목록을 백엔드에서 가져오는 함수 (GET /api/desserts 호출) */
export const fetchAllDesserts = async (): Promise<Dessert[]> => {
  try {
    const response = await axiosClient.get<Dessert[]>('/desserts');
    return response.data;
  } catch (error) {
    console.error("디저트 목록을 불러오는 데 실패했습니다:", error);
    return []; 
  }
};