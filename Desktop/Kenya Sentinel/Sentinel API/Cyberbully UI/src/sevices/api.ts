import { apidomain } from '../utils/APIdomain';

export const analyzeVideo = async (videoId: string): Promise<string> => {
  const response = await fetch(`${apidomain}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ videoId }),
  });

  if (!response.ok) {
    throw new Error('Failed to analyze video');
  }

  return response.text(); // Assuming the API returns CSV data
};