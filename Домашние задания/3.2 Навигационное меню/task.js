// 1. Находим все ссылки меню на странице (подходит для случая с несколькими меню)
const menuLinks = document.querySelectorAll('.menu__link');

// 2. Преобразуем NodeList в массив для удобства навигации (используем Array.from)
const menuLinksArray = Array.from(menuLinks);

// 3. Используем цикл для регистрации обработчиков на каждой ссылке
menuLinksArray.forEach(link => {
  link.addEventListener('click', function(event) {
    // Находим ближайший родительский пункт меню (li) относительно нажатой ссылки
    const menuItem = this.closest('.menu__item');
    
    // Ищем вложенное меню (ul) внутри этого пункта
    const subMenu = menuItem.querySelector('.menu_sub');
    
    // Проверяем, есть ли у этого пункта вложенное меню
    if (subMenu) {
      // Запрещаем переход по ссылке (предотвращаем действие по умолчанию)
      event.preventDefault();
      
      // --- Повышенный уровень сложности ---
      // Находим все открытые подменю на странице (даже если меню несколько)
      const allActiveSubMenus = document.querySelectorAll('.menu_sub.menu_active');
      
      // Закрываем их все, кроме того, на которое только что кликнули
      allActiveSubMenus.forEach(activeMenu => {
        if (activeMenu !== subMenu) {
          activeMenu.classList.remove('menu_active');
        }
      });
      // ------------------------------------

      // Переключаем класс menu_active у текущего подменю (открыть/закрыть)
      subMenu.classList.toggle('menu_active');
    }
    // Если вложенного меню нет, код ничего не делает, и браузер спокойно 
    // переходит по ссылке из атрибута href (как и требовалось в задании).
  });
});