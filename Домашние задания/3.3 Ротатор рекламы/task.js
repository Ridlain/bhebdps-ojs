document.addEventListener('DOMContentLoaded', () => {
  // Находим все ротаторы на странице
  const rotators = document.querySelectorAll('.rotator');

  rotators.forEach(rotator => {
    const cases = rotator.querySelectorAll('.rotator__case');
    let currentIndex = 0;

    function rotate() {
      // Убираем активный класс у текущего элемента
      const currentCase = cases[currentIndex];
      currentCase.classList.remove('rotator__case_active');
      currentCase.style.color = ''; // сбрасываем цвет

      // Переходим к следующему элементу (зацикливание)
      currentIndex = (currentIndex + 1) % cases.length;

      // Добавляем активный класс новому элементу
      const nextCase = cases[currentIndex];
      nextCase.classList.add('rotator__case_active');

      // Применяем цвет из data-color, если он задан
      if (nextCase.dataset.color) {
        nextCase.style.color = nextCase.dataset.color;
      }

      // Определяем скорость следующего слайда
      const speed = parseInt(nextCase.dataset.speed) || 1000;

      // Запускаем следующий цикл
      setTimeout(rotate, speed);
    }

    // Запускаем ротацию с учётом скорости первого активного элемента
    const firstSpeed = parseInt(cases[currentIndex].dataset.speed) || 1000;
    setTimeout(rotate, firstSpeed);
  });
});