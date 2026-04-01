import { useCallback } from 'react';

export const useHttpClient = () => {

  const sendRequest = useCallback(
    async (url, method = 'GET', body = null, headers = {}) => {
      
      let response;

      try {
        response = await fetch(url, {
          method,
          body,
          headers
        });
      } catch (err) {
        // Network error - backend is not running or wrong URL
        throw new Error('Cannot connect to server. Please make sure the backend is running. URL: ' + url);
      }

      let responseData;
      try {
        responseData = await response.json();
      } catch (err) {
        throw new Error('Server returned invalid JSON response.');
      }

      // ✅ Now properly throws error instead of returning it silently
      if (!response.ok) {
        throw new Error(responseData.message || 'Something went wrong. Status: ' + response.status);
      }

      return responseData;
    },
    []
  );

  return { sendRequest };
};