// 登录弹窗逻辑
document.addEventListener('DOMContentLoaded', () => {
  const loginPopup = document.getElementById('loginPopup');
  const loginForm = document.getElementById('loginForm');
  const loginName = document.getElementById('loginName');
  const loginEmail = document.getElementById('loginEmail');
  const modal = document.getElementById('modalWelcome');
  const closeBtn = document.getElementById('modalWelcomeClose');
  const welcomeDesc = document.getElementById('welcomeDesc');
  const sidebarUserName = document.querySelector('.sidebar-user-name');
  const sidebarUserEmail = document.querySelector('.sidebar-user-email');

  // 显示登录弹窗
  if (loginPopup) loginPopup.hidden = false;
  if (modal) modal.hidden = true;

  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = loginName.value.trim();
      const email = loginEmail.value.trim();
      if (!name || !email) return;
      // 设置侧边栏用户信息
      if (sidebarUserName) sidebarUserName.textContent = name;
      if (sidebarUserEmail) sidebarUserEmail.textContent = email;
      // 设置欢迎弹窗内容
      if (welcomeDesc) welcomeDesc.textContent = `很高兴见到你，${name}！`;
      // 隐藏登录弹窗，显示欢迎弹窗
      loginPopup.hidden = true;
      if (modal) modal.hidden = false;
    });
  }
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.hidden = true;
    });
    modal.querySelector('.modal-welcome-backdrop').addEventListener('click', () => {
      modal.hidden = true;
    });
  }
});
