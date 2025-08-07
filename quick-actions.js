document.addEventListener('DOMContentLoaded', () => {
  // 设置随机快速操作问题
  const actions = document.querySelectorAll('.main-quick-action');
  actions.forEach(action => {
    action.querySelector('.title').textContent = getRandomQuestion();
  });

  // 处理点击事件
  const textarea = document.querySelector('.main-input-box textarea');
  const count = document.querySelector('.main-input-count');
  const sendBtn = document.querySelector('.main-input-send');
  actions.forEach(action => {
    action.addEventListener('click', () => {
      const text = action.querySelector('.title').textContent;
      textarea.value = text;
      count.textContent = text.length + '/200';
      sendBtn.disabled = text.trim().length === 0;
      textarea.focus();
    });
  });
});
