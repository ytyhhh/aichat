document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.main-header .menu-btn');
  const sidebar = document.querySelector('.sidebar');
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    // 在 style.css 中添加 .sidebar.collapsed 的样式
  });
});