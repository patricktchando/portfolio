// Coordonnées publiques du site. C'est le SEUL fichier du dépôt qui contient le numéro WhatsApp.
//
// whatsapp : numéro dédié à l'activité (WhatsApp Business), au format international,
//            chiffres uniquement : pas de +, pas d'espaces, pas de tirets.
//            Exemple de forme (numéro fictif) : '237600000000' = 237 (Cameroun) + 9 chiffres.
//            Laisser vide ('') tant que le numéro n'est pas choisi : le bouton WhatsApp sera alors masqué.
export const contact = {
  whatsapp: '237691669685',
  formAccessKey: '',
  formEndpoint: 'https://api.web3forms.com/submit',
  // Message pré-rempli quand le visiteur clique sur le bouton WhatsApp.
  whatsappMessage: {
    fr: 'Bonjour, je vous contacte depuis votre portfolio.',
    en: 'Hello, I am contacting you from your portfolio.',
  },
} as const;

// Construit le lien WhatsApp, ou null si aucun numéro n'est renseigné.
export function whatsappLink(lang: 'fr' | 'en'): string | null {
  const digits = contact.whatsapp.replace(/\D/g, '');
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(contact.whatsappMessage[lang])}`;
}