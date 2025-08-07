function addHistoryItem(role, content) {
  const historyList = document.getElementById('history-list');
  const item = document.createElement('div');
  item.className = `history-item history-item-${role}`;
  item.innerHTML = `
    <div class="history-item-header">
      <div class="history-item-time">${getCurrentTime()}</div>
    </div>
    <div class="history-item-content">${content}</div>
  `;
  historyList.appendChild(item);
  historyList.scrollTop = historyList.scrollHeight;
}

window.addHistoryItem = addHistoryItem;
