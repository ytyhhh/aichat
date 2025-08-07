function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString('zh-CN', { 
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit', 
            minute: '2-digit' 
        });
}

window.getCurrentTime = getCurrentTime;