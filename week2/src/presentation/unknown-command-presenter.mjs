export const unknownCommandPresenter = {
  availableCommands() {
    return [
      'Рад буду помочь, выбери команду:',
      '/start - приветствие',
      '/convert <сумма> <из валюты> <в валюту> - конвертация, например /convert 100 USD EUR',
      '/weather <город> - погода сейчас, например /weather Минск',
      '/time <город> - местное время, например /time Токио',
      '/joke [категория] [twopart] - шутка, /joke help - категории и примеры',
      '/dog - случайное фото собаки',
    ].join('\n');
  },
};
