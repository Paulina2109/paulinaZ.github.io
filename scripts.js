// Функция для подсветки активного раздела при скролле
function setupScrollSpy() {
    const sections = document.querySelectorAll('.section-highlight');
    const navLinks = document.querySelectorAll('.section-nav .nav-link');

    if (sections.length > 0 && navLinks.length > 0) {
        window.addEventListener('scroll', function () {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
        
        // Плавная прокрутка при клике на навигационные ссылки
        document.querySelectorAll('.section-nav .nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 20,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Функция для создания карточек животных (pets)
function createPetCards() {
    const container = document.getElementById('pets-container');
    
    if (!container) return;
    
    const pets = [
        { name: "Барсик", type: "Кот", age: "2 года", description: "Ласковый и игривый", image: "images/cat1.jpg" },
        { name: "Шарик", type: "Собака", age: "3 года", description: "Преданный и умный", image: "images/dog1.jpg" },
        { name: "Мурка", type: "Кошка", age: "1 год", description: "Нежная и спокойная", image: "images/cat2.jpg" },
        { name: "Рекс", type: "Собака", age: "4 года", description: "Активный и дружелюбный", image: "images/dog2.jpg" },
        { name: "Пушинка", type: "Кошка", age: "2 года", description: "Любопытная и ласковая", image: "images/cat3.jpg" },
        { name: "Джек", type: "Собака", age: "5 лет", description: "Взрослый и воспитанный", image: "images/dog3.jpg" },
        { name: "Снежок", type: "Кот", age: "1.5 года", description: "Белый и пушистый", image: "images/cat4.jpg" },
        { name: "Люси", type: "Собака", age: "2 года", description: "Энергичная и веселая", image: "images/dog4.jpg" }
    ];

    pets.forEach(pet => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="card pet-card">
                <img src="${pet.image}" class="card-img-top" alt="${pet.name}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${pet.name}</h5>
                    <p class="card-text"><strong>Вид:</strong> ${pet.type}</p>
                    <p class="card-text"><strong>Возраст:</strong> ${pet.age}</p>
                    <p class="card-text">${pet.description}</p>
                    <a href="./adopt.html" class="btn btn-success">Забрать домой</a>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// Инициализация при загрузке документа
document.addEventListener('DOMContentLoaded', function() {
    setupScrollSpy();
    createPetCards();
});