export const dogApiClient = {
  async getRandomPhotoUrl() {
    const response = await fetch('https://dog.ceo/api/breeds/image/random', {
      signal: AbortSignal.timeout(4000),
    });
    const data = await response.json();

    if (!response.ok || data?.status !== 'success' || typeof data.message !== 'string') {
      throw new Error('Dog CEO photo unavailable');
    }

    const photoUrl = URL.parse(data.message);
    if (!photoUrl || !['http:', 'https:'].includes(photoUrl.protocol)) {
      throw new Error('Dog CEO returned an invalid photo URL');
    }

    return photoUrl.href;
  },
};
