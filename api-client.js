const API_BASE = 'https://api.deepseek.com/v1';
const API_KEY = 'sk-bef471d0bc7043fb9b59722f8371ab5c';

// 全局API函数
window.apiGet = async function(path, params = {}) {
  const url = new URL(API_BASE + path, window.location.origin);
  Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
  const resp = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    }
  });
  if (!resp.ok) throw new Error(`GET ${url} failed: ${resp.status}`);
  return await resp.json();
}

window.apiPost = async function(path, data = {}) {
  const url = API_BASE + path;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  if (!resp.ok) throw new Error(`POST ${url} failed: ${resp.status}`);
  return await resp.json();
}

window.apiUpload = async function(path, formData) {
  const url = API_BASE + path;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`
    },
    body: formData
  });
  if (!resp.ok) throw new Error(`Upload ${url} failed: ${resp.status}`);
  return await resp.json();
}
