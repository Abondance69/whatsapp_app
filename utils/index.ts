export function formatDate(dateString: string | null | undefined) {
  if (!dateString) return '';

  const now = new Date();
  const date = new Date(dateString);

  // 🔹 Différence en jours
  const diffTime = now.setHours(0, 0, 0, 0) - date.setHours(0, 0, 0, 0);
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  // 🔹 Si c’est aujourd’hui
  if (diffDays === 0) {
    // Format heure (ex: 14:05)
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  // 🔹 Si c’est hier
  if (diffDays === 1) {
    return 'Hier';
  }

  // 🔹 Si c’est dans les 7 derniers jours
  if (diffDays < 7) {
    // Format jour de la semaine (Lundi, Mardi, etc.)
    return date.toLocaleDateString('fr-FR', { weekday: 'long' });
  }

  // 🔹 Sinon, format date courte (JJ/MM/AAAA)
  return date.toLocaleDateString('fr-FR');
}
