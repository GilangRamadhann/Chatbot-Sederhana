document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chatForm');
  const input = document.getElementById('messageInput');
  const chatWindow = document.getElementById('chatWindow');
  const sendBtn = document.getElementById('sendBtn');
  const typing = document.getElementById('typingIndicator');

  function appendMessage(text, sender = 'user') {
    const wrapper = document.createElement('div');
    wrapper.classList.add('chat-message', sender);

    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    bubble.textContent = text;

    if (sender === 'bot') {
      const avatar = document.createElement('div');
      avatar.classList.add('avatar');
      avatar.textContent = '🤖';
      wrapper.appendChild(avatar);
    }

    wrapper.appendChild(bubble);
    chatWindow.appendChild(wrapper);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    appendMessage(text, 'user');
    input.value = '';
    input.focus();

    sendBtn.disabled = true;
    typing.hidden = false;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: text })
      });

      const data = await res.json();

      if (data.error) {
        appendMessage('Error: ' + data.error, 'bot');
      } else {
        appendMessage(data.reply || '(tidak ada respon)', 'bot');
      }
    } catch (err) {
      console.error(err);
      appendMessage('Terjadi error saat menghubungi server.', 'bot');
    } finally {
      sendBtn.disabled = false;
      typing.hidden = true;
    }
  });
});
