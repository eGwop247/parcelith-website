export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RETELL_API_KEY;
  const agentId = 'agent_df55bc88ac01c500c8c03dd038';

  if (!apiKey) {
    return res.status(500).json({ error: 'Missing RETELL_API_KEY in Vercel' });
  }

  const { action, chatId, content } = req.body || {};
  const BASE = 'https://api.retellai.com';

  try {
    if (action === 'start') {
      const createRes = await fetch(`${BASE}/create-chat`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ agent_id: agentId }),
      });
      const chatData = await createRes.json();
      if (!createRes.ok) {
        return res.status(createRes.status).json(chatData);
      }

      const initRes = await fetch(`${BASE}/create-chat-completion`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ chat_id: chatData.chat_id, content: '' }),
      });
      const initData = initRes.ok ? await initRes.json() : { messages: [] };

      return res.status(200).json({
        chatId: chatData.chat_id,
        messages: initData.messages || [],
      });
    }

    if (action === 'message') {
      const msgRes = await fetch(`${BASE}/create-chat-completion`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ chat_id: chatId, content }),
      });
      const msgData = await msgRes.json();
      if (!msgRes.ok) {
        return res.status(msgRes.status).json(msgData);
      }

      const statusRes = await fetch(`${BASE}/get-chat/${chatId}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      const statusData = statusRes.ok ? await statusRes.json() : {};

      return res.status(200).json({
        messages: msgData.messages || [],
        chatStatus: statusData.chat_status || 'ongoing',
      });
    }

    if (action === 'end' && chatId) {
      await fetch(`${BASE}/end-chat/${chatId}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      return res.status(200).json({ ended: true });
    }

    return res.status(400).json({ error: 'Invalid action' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}

