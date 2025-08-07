// AI响应函数
async function generateAIResponse(userMessage) {
  try {
    // 获取历史消息并转换为API格式
    const history = getMessages().map(msg => ({
      role: msg.role === 'ai' ? 'assistant' : 'user', // Deepseek API使用'assistant'而不是'ai'
      content: msg.text
    }));
    
    // 添加当前用户消息
    history.push({
      role: 'user',
      content: userMessage
    });

    // 确保消息不超过API限制
    const limitedHistory = history.slice(-10); // 保留最近10条消息

    const response = await apiPost('/chat/completions', {
      model: 'deepseek-chat',
      messages: history,
      temperature: 0.7
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error('API请求失败:', error);
    return "抱歉，我暂时无法回答这个问题";
  }
}

// 处理追问建议点击
function handleSuggestionClick(text) {
  const textarea = document.querySelector('.main-input-box textarea');
  if (textarea) {
    textarea.value = text;
    textarea.focus();
  }
}

// 登录弹窗逻辑
document.addEventListener('DOMContentLoaded', () => {
  // 监听消息发送
  document.addEventListener('messageSent', (e) => {
    const userMessage = e.detail.text;
    // 模拟AI思考延迟
    // 显示思考状态
    const thinkingId = 'thinking-' + Date.now();
    addMessage({ 
      role: 'ai', 
      text: 'AI正在思考...',
      id: thinkingId,
      isThinking: true
    });

    setTimeout(async () => {
      try {
        const aiResponse = await generateAIResponse(userMessage);
        // 移除思考状态
        const thinkingElement = document.getElementById(thinkingId);
        if (thinkingElement) thinkingElement.remove();
        // 处理空行并显示实际响应
        const processedResponse = aiResponse
          .split('\n')
          .filter(line => line.trim() !== '')
          .join('\n');
        // 转换Markdown并去除多余空行
        const htmlResponse = marked.parse(processedResponse)
          .replace(/(<p><\/p>)+/g, '')  // 去除空段落
          .replace(/(<br>\s*){2,}/g, '<br>')  // 合并多个换行
          .trim();
        addMessage({ role: 'ai', text: htmlResponse });
      } catch (error) {
        // 移除思考状态
        const thinkingElement = document.getElementById(thinkingId);
        if (thinkingElement) thinkingElement.remove();
        addMessage({ role: 'ai', text: "抱歉，AI响应生成失败" });
      }
    }, 1000);
  });

  // 监听追问建议点击
  document.addEventListener('click', (e) => {
    if (e.target.closest('.main-quick-action')) {
      const title = e.target.closest('.main-quick-action').querySelector('.title');
      if (title) {
        handleSuggestionClick(title.textContent);
      }
    }
  });

  const loginPopup = document.getElementById('loginPopup');
  const loginForm = document.getElementById('loginForm');
  const loginName = document.getElementById('loginName');
  const loginEmail = document.getElementById('loginEmail');
  const modal = document.getElementById('modalWelcome');
  const closeBtn = document.getElementById('modalWelcomeClose');
  const welcomeDesc = document.getElementById('welcomeDesc');
  const sidebarUserName = document.querySelector('.sidebar-user-name');
  const sidebarUserEmail = document.querySelector('.sidebar-user-email');
  const newChatBtn = document.getElementById('newchat');
  const sidebarUserMenu = document.getElementById('usermenu');
  const welcomeDescEl = document.querySelector('.main-welcome .desc');
  const quickActions = document.querySelectorAll('.main-quick-action .title');

  // 设置随机欢迎问题
  if (welcomeDescEl) {
    welcomeDescEl.textContent = getRandomQuestion();
  }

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

  // 新建对话按钮
  if (newChatBtn) {
    newChatBtn.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('newChatStarted'));
      // 清空消息容器
      clearMessages();
      // 重置第一次输入标志
      isFirstInput = true;
      // 重置输入框
      const textarea = document.querySelector('.main-input-box textarea');
      if (textarea) {
        textarea.value = '';
        const count = document.querySelector('.main-input-count');
        if (count) count.textContent = '0/200';
        const sendBtn = document.querySelector('.main-input-send');
        if (sendBtn) sendBtn.disabled = true;
      }
      // 刷新欢迎问题和快速操作问题
      if (welcomeDescEl) {
        welcomeDescEl.textContent = getRandomQuestion();
      }
      // 刷新快速操作问题
      document.querySelectorAll('.main-quick-action .title').forEach(el => {
        el.textContent = getRandomQuestion();
      });
    });
  }

  // 用户菜单按钮
  // if (sidebarUserMenu) {
  //     sidebarUserMenu.addEventListener('click', () => {
});
