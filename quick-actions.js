document.addEventListener('DOMContentLoaded', () => {
  const actions = document.querySelectorAll('.main-quick-action');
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