// 1. 主题切换功能
const themeBtn = document.getElementById('themeBtn');
const body = document.body;

// 初始检查本地存储的主题（记住用户上次选择）
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
    themeBtn.textContent = '切换亮模式';
}

// 点击按钮切换主题
themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
        themeBtn.textContent = '切换亮模式';
        localStorage.setItem('theme', 'dark'); // 保存到本地存储
    } else {
        themeBtn.textContent = '切换暗模式';
        localStorage.setItem('theme', 'light');
    }
});

// 2. 导航栏点击平滑跳转
const navLinks = document.querySelectorAll('nav a[href^="#"]');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // 阻止默认跳转
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        // 平滑滚动到目标区域
        targetElement.scrollIntoView({ behavior: 'smooth' });
    });
});