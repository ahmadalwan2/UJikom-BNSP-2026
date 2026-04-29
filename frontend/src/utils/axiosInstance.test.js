import { describe, it, expect, vi } from 'vitest';
import axiosInstance from './axiosInstance';

describe('Axios Instance Connectivity', () => {
  it('should have the correct base URL from environment variables', () => {
    const expectedBaseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    expect(axiosInstance.defaults.baseURL).toBe(expectedBaseURL);
  });

  it('should be able to reach the backend health endpoint (if exists)', async () => {
    try {
      // We try to fetch something simple. 
      // If VITE_API_URL is set but invalid, this will fail.
      const response = await axiosInstance.get('/products');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.data)).toBe(true);
    } catch (error) {
      // If it fails, we want to know why.
      // In TDD, if we haven't set the URL yet, this is expected to fail in CI or local test.
      console.log('API reachability test failed as expected for TDD or invalid config.');
      throw error;
    }
  });
});
