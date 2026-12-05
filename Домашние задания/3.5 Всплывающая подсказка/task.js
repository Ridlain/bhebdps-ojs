document.addEventListener('DOMContentLoaded', () => {
    const tooltipTriggers = document.querySelectorAll('.has-tooltip');
    let currentTooltip = null;
    let currentTrigger = null;

    tooltipTriggers.forEach(trigger => {
        trigger.addEventListener('click', (event) => {
            event.preventDefault(); // Предотвращаем стандартный переход по ссылке

            // Повышенный уровень #1: Если кликнули по тому же элементу, скрываем подсказку
            if (currentTooltip && currentTrigger === trigger) {
                currentTooltip.classList.remove('tooltip_active');
                currentTooltip = null;
                currentTrigger = null;
                return;
            }

            // Повышенный уровень #1: Скрываем предыдущую подсказку, если она есть
            if (currentTooltip) {
                currentTooltip.classList.remove('tooltip_active');
            }

            const text = trigger.getAttribute('title');
            if (!text) return;

            // Повышенный уровень #2: Получаем позицию (по умолчанию 'bottom')
            const position = trigger.getAttribute('data-position') || 'bottom';

            // Создаем элемент подсказки, если его еще нет в DOM
            let tooltip = document.querySelector('.tooltip');
            if (!tooltip) {
                tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                document.body.appendChild(tooltip);
            }

            tooltip.textContent = text;
            tooltip.classList.add('tooltip_active');

            // Получаем координаты элемента, на который кликнули
            const rect = trigger.getBoundingClientRect();
            
            let top, left;
            const offset = 5; // Отступ от элемента

            // Вычисляем позицию в зависимости от data-position
            switch (position) {
                case 'top':
                    top = rect.top - tooltip.offsetHeight - offset;
                    left = rect.left + (rect.width - tooltip.offsetWidth) / 2;
                    break;
                case 'left':
                    top = rect.top + (rect.height - tooltip.offsetHeight) / 2;
                    left = rect.left - tooltip.offsetWidth - offset;
                    break;
                case 'right':
                    top = rect.top + (rect.height - tooltip.offsetHeight) / 2;
                    left = rect.right + offset;
                    break;
                case 'bottom':
                default:
                    top = rect.bottom + offset;
                    left = rect.left + (rect.width - tooltip.offsetWidth) / 2;
                    break;
            }

            // Небольшая защита от выхода за границы экрана
            if (top < 0) top = rect.bottom + offset;
            if (left < 0) left = 0;
            if (left + tooltip.offsetWidth > window.innerWidth) {
                left = window.innerWidth - tooltip.offsetWidth;
            }

            tooltip.style.top = `${top}px`;
            tooltip.style.left = `${left}px`;

            currentTooltip = tooltip;
            currentTrigger = trigger;
        });
    });

    // Закрытие подсказки при клике в любом месте вне ссылок
    document.addEventListener('click', (event) => {
        if (currentTooltip && !event.target.closest('.has-tooltip')) {
            currentTooltip.classList.remove('tooltip_active');
            currentTooltip = null;
            currentTrigger = null;
        }
    });
});