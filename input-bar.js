// 自动计数和发送按钮功能
document.addEventListener('DOMContentLoaded', () => {
  const textarea = document.querySelector('.main-input-box textarea');
  const count = document.querySelector('.main-input-count');
  const sendBtn = document.querySelector('.main-input-send');
  textarea.addEventListener('input', () => {
    count.textContent = textarea.value.length + '/200';
    sendBtn.disabled = textarea.value.trim().length === 0;
  });
  // 键盘事件处理
  textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!sendBtn.disabled) {
        // 复用发送按钮的点击逻辑
        sendBtn.click();
      }
    }
  });

  // 发送按钮点击事件
  sendBtn.addEventListener('click', () => {
    if (!sendBtn.disabled) {
      // 发送消息逻辑
      if (typeof addMessage === 'function') {
        addMessage({ role: 'user', text: textarea.value.trim() });
      }
      textarea.value = '';
      count.textContent = '0/200';
      sendBtn.disabled = true;
    }
  });
});
