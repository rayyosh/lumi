export const DEFAULT_TELEGRAM_CONFIG = {
  token: '9142149615:AAEqORuJetgNrkV8NEjvYTohT01Nt9tEI_M',
  chatId: '93372553',
};

export function escapeTgHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function sendTelegramMessage(text, config = DEFAULT_TELEGRAM_CONFIG) {
  const token = (config?.token || DEFAULT_TELEGRAM_CONFIG.token).trim();
  const chatId = (config?.chatId || DEFAULT_TELEGRAM_CONFIG.chatId).trim();

  if (!token || !chatId) {
    return { ok: false, error: 'Missing Telegram token or chat ID' };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error: data?.description || `HTTP ${response.status}`,
        data,
      };
    }

    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || 'Network error',
    };
  }
}

export async function testTelegramBot(token = DEFAULT_TELEGRAM_CONFIG.token) {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token.trim()}/getMe`);
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return { ok: false, error: data?.description || `HTTP ${response.status}` };
    }
    return { ok: true, bot: data.result };
  } catch (err) {
    return { ok: false, error: err?.message || 'Network error' };
  }
}
