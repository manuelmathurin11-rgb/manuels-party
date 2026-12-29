    let bookings = [];

    // Affiche les 7 tables tout de suite, sans attendre Firebase
    renderGuestView();

    // Ecoute temps reel avec affichage de l'erreur exacte si besoin
    onSnapshot(bookingsCol, (snapshot) => {
      bookings = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      const badge = document.getElementById("syncBadge");
      badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span> En ligne • Synchronisé en temps réel`;
      badge.className = "inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30";
      renderGuestView();
      if (!document.getElementById("viewAdmin").classList.contains("hidden")) {
        window.renderAdminTable();
      }
    }, (error) => {
      console.error("Erreur Firebase:", error);
      const badge = document.getElementById("syncBadge");
      badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-rose-400"></span> Erreur : ${error.code || error.message}`;
      badge.className = "inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30";
    });
