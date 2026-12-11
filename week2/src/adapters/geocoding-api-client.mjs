export const geocodingApiClient = {
  baseUrl: 'https://geocoding-api.open-meteo.com/v1',

  async findCity(city) {
    const url = new URL(`${this.baseUrl}/search`);
    url.searchParams.set('name', city);
    url.searchParams.set('count', '1');
    url.searchParams.set('language', 'ru');

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Geocoding API request failed');
    }

    const data = await response.json();
    return data.results?.[0] ?? null;
  },
};
