// The Statistics menu (src/layouts/Base.astro, only shown when signed in to the CMS) and its pages (src/views/Stats.astro).
export const STATS_MENU = {
  en: { articles: 'Article views per month', chats: 'Chat conversations', label: 'Statistics', site: 'Page/visitor statistics', visits: 'Visits (page paths)', security: 'Hack attempts', changes: 'Site changes', contacts: 'Contact requests', subscribers: 'IT4ESM Atlas subscribers' },
  nl: { articles: 'Artikelweergaven per maand', chats: 'Chatgesprekken', label: 'Statistieken', site: 'Pagina-/bezoekersstatistieken', visits: 'Bezoeken (paginapaden)', security: 'Hackpogingen', changes: 'Wijzigingen aan de site', contacts: 'Contactaanvragen', subscribers: 'Abonnees IT4ESM Atlas' },
  fr: { articles: 'Vues des articles par mois', chats: 'Conversations du chatbot', label: 'Statistiques', site: 'Statistiques pages/visiteurs', visits: 'Visites (parcours)', security: 'Tentatives de piratage', changes: 'Modifications du site', contacts: 'Demandes de contact', subscribers: 'Abonnés IT4ESM Atlas' },
  de: { articles: 'Artikelaufrufe pro Monat', chats: 'Chatverläufe', label: 'Statistiken', site: 'Seiten-/Besucherstatistiken', visits: 'Besuche (Seitenpfade)', security: 'Hackversuche', changes: 'Änderungen an der Website', contacts: 'Kontaktanfragen', subscribers: 'IT4ESM-Atlas-Abonnenten' },
};
export const STATS_PARTS = [
  { part: 'site', path: '/stats/' },
  { part: 'visits', path: '/stats/visits/' },
  { part: 'articles', path: '/stats/articles/' },
  { part: 'security', path: '/stats/security/' },
  { part: 'chats', path: '/stats/chats/' },
  { part: 'changes', path: '/stats/changes/' },
  { part: 'contacts', path: '/stats/contacts/' },
  { part: 'subscribers', path: '/stats/subscribers/' },
] as const;
