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
  
  // 如果是AI回复且不是思考状态，添加追问建议
  if (role === 'ai' && !isThinking) {
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'chat-suggestions';
    suggestionsDiv.innerHTML = `
      <div class="main-quick-actions">
          <div class="main-quick-action">
            <span class="icon">&#128218;</span>
            <div class="title">关于这个问题，我还想了解更多细节</div>
            <div class="desc"></div>
          </div>
          <div class="main-quick-action">
            <span class="icon">&#128196;</span>
            <div class="title">能否简单地解释一下？</div>
            <div class="desc"></div>
          </div>
        </div>
    `;
    container.appendChild(suggestionsDiv);
  }
  
  container.scrollTop = container.scrollHeight;
}

function clearMessages() {
  const container = document.querySelector(MESSAGE_CONTAINER_SELECTOR);
  if (container) {
    // 移除消息和追问建议
    const msgs = container.querySelectorAll('.chat-message, .chat-suggestions');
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

// 工具函数：仅做基本安全处理
function escapeHtml(str) {
  return String(str).replace(/</g, '<');
}

// 挂载到全局
window.addMessage = addMessage;
window.clearMessages = clearMessages;
window.getMessages = getMessages;
