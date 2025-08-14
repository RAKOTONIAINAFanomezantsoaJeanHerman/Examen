async function fetchMessages() {
  try {
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = 'Chargement...';

    const response = await fetch(`https://stn-examen-ctd5q6-bfec83-77-237-241-121.traefik.me/messages?limit=${limit}&page=${page}`);

    if (!response.ok) {
      throw new Error('Erreur HTTP : ' + response.status);
    }

    const data = await response.json();

    if (data.messages.length === 0 && page === 1) {
      messagesDiv.textContent = "Aucun message disponible.";
      loadMoreBtn.style.display = 'none';
      return;
    }

    data.messages.forEach(msg => {
      const p = document.createElement('p');
      p.className = 'message';
      p.textContent = `${msg.user.name} : ${msg.content}`;
      messagesDiv.appendChild(p);
    });

    if (data.messages.length < limit) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.disabled = false;
      loadMoreBtn.textContent = 'Charger plus de messages';
      page += 1;
    }
  } catch (error) {
    messagesDiv.textContent = 'Erreur lors du chargement : ' + error.message;
    loadMoreBtn.style.display = 'none';
    console.error(error);
  }
}
