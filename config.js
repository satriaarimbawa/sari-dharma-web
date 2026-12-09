// Ganti API_BASE_URL dengan URL Cloudflare Tunnel laptopmu (misal: https://xxxx.trycloudflare.com)
window.SARI_DHARMA_CONFIG = {
  DEFAULT_API_URL: 'https://fiction-org-dreams-bowling.trycloudflare.com',
  getApiUrl() {
    return localStorage.getItem('sari_dharma_api_url') || this.DEFAULT_API_URL;
  },
  setApiUrl(url) {
    const clean = (url || '').trim().replace(/\/+$/, '');
    if (clean) localStorage.setItem('sari_dharma_api_url', clean);
  }
};
