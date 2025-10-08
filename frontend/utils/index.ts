import { useRouter } from "expo-router";

// formateur de date
export function formatDate(dateString: string | null | undefined) {
  if (!dateString) return '';

  const now = new Date();
  const date = new Date(dateString);

  // Différence en jours
  const diffTime = now.setHours(0, 0, 0, 0) - date.setHours(0, 0, 0, 0);
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  // Si c’est aujourd’hui
  if (diffDays === 0) {
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  // Si c’est hier
  if (diffDays === 1) return 'Hier';

  // Si c’est dans les 7 derniers jours
  if (diffDays < 7) {
    return date.toLocaleDateString('fr-FR', { weekday: 'long' });
  }

  // Sinon
  return date.toLocaleDateString('fr-FR');
}

// fonction de navigation dynamique
export function goToChat(id: string) {
  const router = useRouter();

  return (id: string) => {
    router.push({ pathname: '/chat/[id]', params: { id } });
  };
}
