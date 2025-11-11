// 添加滚动动画效果
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察所有维生素屏幕
document.addEventListener('DOMContentLoaded', () => {
    const vitaminScreens = document.querySelectorAll('.vitamin-screen');
    vitaminScreens.forEach(screen => {
        screen.style.opacity = '0';
        screen.style.transform = 'translateY(50px)';
        screen.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(screen);
    });

    // 添加角色点击交互
    const characters = document.querySelectorAll('.character');
    characters.forEach(character => {
        character.addEventListener('click', () => {
            character.style.transform = 'scale(1.1) rotate(360deg)';
            setTimeout(() => {
                character.style.transform = '';
            }, 600);
        });
    });

    // 添加平滑滚动到对应部分
    const welcomeCharacters = document.querySelectorAll('.welcome-screen .character');
    welcomeCharacters.forEach((char, index) => {
        char.style.cursor = 'pointer';
        char.addEventListener('click', () => {
            const sections = ['#vitamin-c', '#vitamin-b', '#vitamin-d'];
            if (sections[index]) {
                document.querySelector(sections[index]).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

