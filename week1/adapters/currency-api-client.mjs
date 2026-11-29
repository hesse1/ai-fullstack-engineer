export const currencyApiClient = {
  baseUrl: 'https://api.frankfurter.dev/v2',

  async getUsdRate(currency) {
    const url = new URL(`${this.baseUrl}/rate/${currency}/USD`);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Currency API request failed');
    }

    return response.json();
  },
};
