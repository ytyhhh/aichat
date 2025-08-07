// 自动计数和发送按钮功能
document.addEventListener('DOMContentLoaded', () => {
  const textarea = document.querySelector('.main-input-box textarea');
  const count = document.querySelector('.main-input-count');
  const sendBtn = document.querySelector('.main-input-send');

  let isFirstInput = true;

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
      const messageText = textarea.value.trim();
      if (typeof addMessage === 'function') {
        addMessage({ role: 'user', text: messageText });
      }
      // 触发自定义事件
      document.dispatchEvent(new CustomEvent('messageSent', {
        detail: { text: messageText }
      }));
      textarea.value = '';
      count.textContent = '0/200';
      sendBtn.disabled = true;
      // 如果是第一次输入，添加到历史记录
      if (isFirstInput) {
        isFirstInput = false;
        if (typeof addHistoryItem === 'function') {
          addHistoryItem('user', messageText);
        }
      }
    }
  });
});
