import { extractSpecial } from '/src/specialattack.js';

describe('extractSpecial', () => {
  test('извлекает все поля, description присутствует', () => {
    const character = {
      special: [
        {
          id: 1,
          name: 'Атака',
          icon: 'icon1',
          description: 'Сильный удар'
        }
      ]
    };

    const result = extractSpecial(character);
    expect(result).toEqual([
      {
        id: 1,
        name: 'Атака',
        icon: 'icon1',
        description: 'Сильный удар'
      }
    ]);
  });

  test('если description отсутствует — подставляется значение по умолчанию', () => {
    const character = {
      special: [
        {
          id: 2,
          name: 'Удар',
          icon: 'icon2'
          // description нет
        }
      ]
    };

    const result = extractSpecial(character);
    expect(result).toEqual([
      {
        id: 2,
        name: 'Удар',
        icon: 'icon2',
        description: 'Описание недоступно'
      }
    ]);
  });

  test('обрабатывает несколько атак, некоторые без описания', () => {
    const character = {
      special: [
        {
          id: 1,
          name: 'Атака',
          icon: 'icon1',
          description: 'Описание есть'
        },
        {
          id: 2,
          name: 'Без описания',
          icon: 'icon2'
        },
        {
          id: 3,
          name: 'Ещё одна',
          icon: 'icon3',
          description: 'Тоже есть'
        }
      ]
    };

    const result = extractSpecial(character);
    expect(result).toEqual([
      { id: 1, name: 'Атака', icon: 'icon1', description: 'Описание есть' },
      { id: 2, name: 'Без описания', icon: 'icon2', description: 'Описание недоступно' },
      { id: 3, name: 'Ещё одна', icon: 'icon3', description: 'Тоже есть' },
    ]);
  });

  test('возвращает пустой массив, если special — не массив', () => {
    const character = { special: null };
    expect(extractSpecial(character)).toEqual([]);

    const character2 = { special: undefined };
    expect(extractSpecial(character2)).toEqual([]);

    const character3 = { special: 'not array' };
    expect(extractSpecial(character3)).toEqual([]);
  });

  test('возвращает пустой массив, если special — пустой массив', () => {
    const character = { special: [] };
    expect(extractSpecial(character)).toEqual([]);
  });

  test('работает с отсутствующим свойством special', () => {
    const character = {};
    expect(extractSpecial(character)).toEqual([]);
  });
});
