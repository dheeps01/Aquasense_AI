import axios from 'axios';
import type { WaterQualityRequest, WaterQualityResponse, ModelMetadata } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const analyzeWater = async (data: WaterQualityRequest): Promise<WaterQualityResponse> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, data);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to analyze water potability. Ensure the backend is running.');
  }
};

export const getModelMetadata = async (): Promise<ModelMetadata> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/model-metadata`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to fetch model metadata.');
  }
};
