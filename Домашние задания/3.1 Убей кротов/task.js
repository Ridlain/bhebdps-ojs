(() => {
  const WIN_SCORE = 10;   // кротов нужно убить для победы
  const LOSE_SCORE = 5;   // промахов до поражения

  let killed = 0;
  let missed = 0;

  const killedCounter = document.getElementById('dead');
  const missedCounter = document.getElementById('lost');

  // та самая функция из подсказки: лунка по индексу
  const getHole = index => document.getElementById(`hole${index}`);

  const render = () => {
    killedCounter.textContent = killed;
    missedCounter.textContent = missed;
  };

  const reset = () => {
    killed = 0;
    missed = 0;
    render();
  };

  const checkGameOver = () => {
    if (killed >= WIN_SCORE) {
      alert('Победа! Вы убили 10 кротов.');
      reset();
    } else if (missed >= LOSE_SCORE) {
      alert('Поражение! 5 промахов.');
      reset();
    }
  };

  const onHoleClick = hole => {
    if (hole.classList.contains('hole_has-mole')) {
      killed++;
    } else {
      missed++;
    }
    render();
    checkGameOver();
  };

  // регистрируем обработчик для каждой из 9 лунок в цикле
  for (let i = 1; i <= 9; i++) {
    const hole = getHole(i);
    hole.onclick = () => onHoleClick(hole);
  }
})();