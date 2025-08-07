const MESSAGE_CONTAINER_SELECTOR = '.main-content';

function addMessage({ role, text, id, isThinking }) {
  const container = document.querySelector(MESSAGE_CONTAINER_SELECTOR);
  if (!container) return;
  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-message chat-message-${role} ${isThinking ? 'chat-message-thinking' : ''}`;
  if (id) msgDiv.id = id;
  msgDiv.innerHTML = `
    <div class="chat-message-role">${role === 'user' ? '你' : 'AI'}</div>
    <div class="chat-message-text">${escapeHtml(text)}</div>
  `;
  container.appendChild(msgDiv);
  container.scrollTop = container.scrollHeight;
}

function clearMessages() {
  const container = document.querySelector(MESSAGE_CONTAINER_SELECTOR);
  if (container) {
    // 只移除消息，不移除欢迎区和快捷入口
    const msgs = container.querySelectorAll('.chat-message');
    msgs.forEach(msg => msg.remove());
  }
}

function getMessages() {
  const container = document.querySelector(MESSAGE_CONTAINER_SELECTOR);
  if (!container) return [];
  return Array.from(container.querySelectorAll('.chat-message')).map(msg => ({
    role: msg.classList.contains('chat-message-user') ? 'user' : 'ai',
    text: msg.querySelector('.chat-message-text')?.textContent || ''
  }));
}

// 工具函数：防止XSS
function escapeHtml(str) {
  return String(str).replace(/[<>&"']/g, c => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// 挂载到全局
window.addMessage = addMessage;
window.clearMessages = clearMessages;
window.getMessages = getMessages;
