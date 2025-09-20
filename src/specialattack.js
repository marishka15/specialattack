export const character = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 3,
  attack: 40,
  defence: 10,
  special: [
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон'
    },
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...'
      // описание отсутствует
    }
  ]
};

export function extractSpecial({ special }) {
  if (!Array.isArray(special)) return [];

  const result = [];
  for (const { id, name, icon, description = 'Описание недоступно' } of special) {
    result.push({ id, name, icon, description });
  }

  return result;
}

console.log(extractSpecial(character));
