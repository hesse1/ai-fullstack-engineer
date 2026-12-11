export const startMessagePresenter = {
  greeting(firstName) {
    const name = typeof firstName === 'string' ? firstName.trim() : '';
    const greeting = name ? `👋 Привет, ${name}!` : '👋 Привет!';

    return `${greeting} Я умею конвертировать валюты, показывать погоду и время, шутить и присылать фото собак.\n` +
      'Попробуй, например:\n/convert 100 USD EUR\n/weather Минск\n/time Токио\n/joke programming\n/dog';
  },
};
