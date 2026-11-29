import { WEATHER_API_KEY } from '../../token.mjs';

export const weatherApiClient = {
  baseUrl: 'https://api.weatherapi.com/v1',

  async getCurrentWeather(city) {
    const url = new URL(`${this.baseUrl}/current.json`);
    url.searchParams.set('key', WEATHER_API_KEY);
    url.searchParams.set('q', city);
    url.searchParams.set('lang', 'ru');

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Weather API request failed');
    }

    return response.json();
  },
};
