/**
 * @module lib/i18n.ts
 * i18next multi-language initialization and document locale synchronization.
 */
import i18n from 'i18next';
import { applyDocumentLocale } from './localeFormatter';

const resources = {
  'en-us': {
    translation: {
      nav: { explore: 'Explore', feed: 'Feed', videos: 'Videos', community: 'Community', buzz: 'Buzz' },
      common: { newPost: 'New post', signOut: 'Sign out', saveChanges: 'Save changes' },
    },
  },
  'en-uk': {
    translation: {
      nav: { explore: 'Explore', feed: 'Feed', videos: 'Videos', community: 'Community', buzz: 'Buzz' },
      common: { newPost: 'New post', signOut: 'Sign out', saveChanges: 'Save changes' },
    },
  },
  es: {
    translation: {
      nav: { explore: 'Explorar', feed: 'Inicio', videos: 'Videos', community: 'Comunidad', buzz: 'Tendencias' },
      common: { newPost: 'Nueva publicación', signOut: 'Cerrar sesión', saveChanges: 'Guardar cambios' },
    },
  },
  fr: {
    translation: {
      nav: { explore: 'Explorer', feed: 'Fil', videos: 'Vidéos', community: 'Communauté', buzz: 'Buzz' },
      common: { newPost: 'Nouveau post', signOut: 'Déconnexion', saveChanges: 'Enregistrer' },
    },
  },
  de: {
    translation: {
      nav: { explore: 'Entdecken', feed: 'Feed', videos: 'Videos', community: 'Community', buzz: 'Trends' },
      common: { newPost: 'Neuer Beitrag', signOut: 'Abmelden', saveChanges: 'Änderungen speichern' },
    },
  },
  'pt-br': {
    translation: {
      nav: { explore: 'Explorar', feed: 'Feed', videos: 'Vídeos', community: 'Comunidade', buzz: 'Em alta' },
      common: { newPost: 'Novo post', signOut: 'Sair', saveChanges: 'Salvar alterações' },
    },
  },
  id: {
    translation: {
      nav: { explore: 'Jelajahi', feed: 'Beranda', videos: 'Video', community: 'Komunitas', buzz: 'Tren' },
      common: { newPost: 'Posting baru', signOut: 'Keluar', saveChanges: 'Simpan perubahan' },
    },
  },
  it: {
    translation: {
      nav: { explore: 'Esplora', feed: 'Feed', videos: 'Video', community: 'Community', buzz: 'Tendenze' },
      common: { newPost: 'Nuovo post', signOut: 'Esci', saveChanges: 'Salva modifiche' },
    },
  },
};

if (!i18n.isInitialized) {
  void i18n.init({
    resources,
    lng: 'en-us',
    fallbackLng: 'en-us',
    interpolation: { escapeValue: false },
  });
  i18n.on('languageChanged', (lng) => applyDocumentLocale(lng));
  applyDocumentLocale('en-us');
}

export { i18n };
