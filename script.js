const filterButtons = document.querySelectorAll('.filter-button');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {

        // Убираем активное состояние со всех кнопок
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // Делаем выбранную кнопку активной
        button.classList.add('active');

        // Получаем выбранную категорию
        const category = button.dataset.category;

        // Показываем подходящие товары
        productCards.forEach(card => {

            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }

        });
    });
});
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

function setMenu(open) {
    navigation.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menuToggle.addEventListener('click', function () {
    setMenu(!navigation.classList.contains('active'));
});

// Закрытие меню после нажатия на ссылку
navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        setMenu(false);
    });
});

// Закрытие по клику вне меню и по Esc
document.addEventListener('click', function (e) {
    if (!navigation.contains(e.target) && !menuToggle.contains(e.target)) {
        setMenu(false);
    }
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navigation.classList.contains('active')) {
        setMenu(false);
        menuToggle.focus();
    }
});

// При переходе на широкий экран сбрасываем состояние
window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false);
});
