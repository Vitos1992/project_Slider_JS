const downBtn = document.querySelector('.down-button');
const upBtn = document.querySelector('.up-button');
const sidebar = document.querySelector('.sidebar');
const container = document.querySelector('.container');
const mainSlide = document.querySelector('.main-slide');

// отримуємо довжину масив із всіх div з блока mainSlide
const slidesCount = mainSlide.querySelectorAll('div').length;

// отримуємо початковий зсув sidebar
sidebar.style.top = `-${(slidesCount - 1) * 100}vh`;

let activeSlideIndex = 0;


// ===== конопки =====

upBtn.addEventListener('click', () => {
    changeSlide('up');
});

downBtn.addEventListener('click', () => {
    changeSlide('down');
});

// ===== стрілки клавіатури =====

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') changeSlide('up');
    if (event.key === 'ArrowDown') changeSlide('down');
});

function changeSlide(direction) {
    if (direction === 'up') {
        activeSlideIndex++;                        // переходимо до наступного слайдера
        if (activeSlideIndex === slidesCount) {    // перевірка: якщо activeSlideIndex виходе за рамки slidesCount то activeSlideIndex = 0, так як slidesCount в нас 4ре картинки === повертає цтклічний сладер
            activeSlideIndex = 0;
        }
    } else if (direction === 'down') {   
        activeSlideIndex--;
        if (activeSlideIndex < 0) {                
            activeSlideIndex = slidesCount - 1;
        }
    }
    
    // вираховуємо висоту  sidebar та mainSlide  в "px";
    const height = container.clientHeight;  // висота встого блоку container завдяки методу clientHeight, потрібний бо кожний слайд = 100% контейнера;
    const offset = activeSlideIndex * height;
    mainSlide.style.transform = `translateY(-${offset}px)`;

    sidebar.style.transform = `translateY(${offset}px)`;
}
