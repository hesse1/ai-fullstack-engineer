export const startMessagePresenter = {
  greeting(firstName) {
    const name = typeof firstName === 'string' ? firstName.trim() : '';
    const greeting = name ? `👋 Привет, ${name}!` : '👋 Привет!';

    return `${greeting} Я умею конвертировать валюты, показывать погоду и время.\n` +
      'Попробуй, например:\n/convert 100 USD EUR\n/weather Минск\n/time Токио';
  },
};
