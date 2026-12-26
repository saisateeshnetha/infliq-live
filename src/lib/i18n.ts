/**
 * @module lib/i18n.ts
 * i18next multi-language initialization, React subscription hook, and document locale synchronization.
 */
import { useCallback, useEffect, useState } from 'react';
import i18n from 'i18next';
import { applyDocumentLocale } from './localeFormatter';

const STORAGE_KEY = 'infliq_language';

function getStoredLanguage(): string {
  try {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    return saved || 'en-us';
  } catch {
    return 'en-us';
  }
}

const resources = {
  'en-us': {
    translation: {
      nav: {
        explore: 'Explore',
        feed: 'Feed',
        videos: 'Videos',
        community: 'Community',
        buzz: 'Buzz',
        messages: 'Messages',
        newChat: 'New Chat',
        uploadVideo: 'Upload video',
      },
      common: {
        newPost: 'New post',
        signOut: 'Sign out',
        saveChanges: 'Save changes',
        cancel: 'Cancel',
        selected: 'Selected',
        settingsPrivacy: 'Settings / Privacy',
        helpSupport: 'Help & Support',
        accessibility: 'Accessibility',
      },
      settings: {
        'personal-info': 'Personal Information',
        'personal-info-sub': 'Manage your profile and keep your personal details up to date.',
        'password-security': 'Password & Security',
        'password-security-sub': 'Keep your account safe and control where you’re logged in.',
        'notifications-pref': 'Notification Preferences',
        'friends-social': 'Friends & Social',
        'following-list': 'Following List',
        language: 'Language',
        'language-sub': 'Choose the language used for menus, buttons and notifications.',
        appLanguage: 'App language',
        searchLanguages: 'Search languages',
        languageNote: 'This changes the app language, not the language of posts in your feed.',
        accessibility: 'Accessibility',
        tools: 'Tools',
        verified: 'Verified',
        faq: 'FAQ',
        help: 'Help',
        about: 'About INFLIQ',
      },
    },
  },
  'en-uk': {
    translation: {
      nav: {
        explore: 'Explore',
        feed: 'Feed',
        videos: 'Videos',
        community: 'Community',
        buzz: 'Buzz',
        messages: 'Messages',
        newChat: 'New Chat',
        uploadVideo: 'Upload video',
      },
      common: {
        newPost: 'New post',
        signOut: 'Sign out',
        saveChanges: 'Save changes',
        cancel: 'Cancel',
        selected: 'Selected',
        settingsPrivacy: 'Settings / Privacy',
        helpSupport: 'Help & Support',
        accessibility: 'Accessibility',
      },
      settings: {
        'personal-info': 'Personal Information',
        'personal-info-sub': 'Manage your profile and keep your personal details up to date.',
        'password-security': 'Password & Security',
        'password-security-sub': 'Keep your account safe and control where you’re logged in.',
        'notifications-pref': 'Notification Preferences',
        'friends-social': 'Friends & Social',
        'following-list': 'Following List',
        language: 'Language',
        'language-sub': 'Choose the language used for menus, buttons and notifications.',
        appLanguage: 'App language',
        searchLanguages: 'Search languages',
        languageNote: 'This changes the app language, not the language of posts in your feed.',
        accessibility: 'Accessibility',
        tools: 'Tools',
        verified: 'Verified',
        faq: 'FAQ',
        help: 'Help',
        about: 'About INFLIQ',
      },
    },
  },
  es: {
    translation: {
      nav: {
        explore: 'Explorar',
        feed: 'Inicio',
        videos: 'Videos',
        community: 'Comunidad',
        buzz: 'Tendencias',
        messages: 'Mensajes',
        newChat: 'Nuevo chat',
        uploadVideo: 'Subir video',
      },
      common: {
        newPost: 'Nueva publicación',
        signOut: 'Cerrar sesión',
        saveChanges: 'Guardar cambios',
        cancel: 'Cancelar',
        selected: 'Seleccionado',
        settingsPrivacy: 'Configuración / Privacidad',
        helpSupport: 'Ayuda y soporte',
        accessibility: 'Accesibilidad',
      },
      settings: {
        'personal-info': 'Información personal',
        'personal-info-sub': 'Administra tu perfil y mantén tus datos al día.',
        'password-security': 'Contraseña y seguridad',
        'password-security-sub': 'Mantén tu cuenta segura y controla tus sesiones.',
        'notifications-pref': 'Preferencias de notificación',
        'friends-social': 'Amigos y social',
        'following-list': 'Lista de seguidos',
        language: 'Idioma',
        'language-sub': 'Elige el idioma de menús, botones y notificaciones.',
        appLanguage: 'Idioma de la app',
        searchLanguages: 'Buscar idiomas',
        languageNote: 'Esto cambia el idioma de la app, no el idioma de las publicaciones.',
        accessibility: 'Accesibilidad',
        tools: 'Herramientas',
        verified: 'Verificado',
        faq: 'Preguntas frecuentes',
        help: 'Ayuda',
        about: 'Acerca de INFLIQ',
      },
    },
  },
  fr: {
    translation: {
      nav: {
        explore: 'Explorer',
        feed: 'Fil',
        videos: 'Vidéos',
        community: 'Communauté',
        buzz: 'Buzz',
        messages: 'Messages',
        newChat: 'Nouveau chat',
        uploadVideo: 'Importer vidéo',
      },
      common: {
        newPost: 'Nouveau post',
        signOut: 'Déconnexion',
        saveChanges: 'Enregistrer',
        cancel: 'Annuler',
        selected: 'Sélectionné',
        settingsPrivacy: 'Paramètres / Confidentialité',
        helpSupport: 'Aide et support',
        accessibility: 'Accessibilité',
      },
      settings: {
        'personal-info': 'Informations personnelles',
        'personal-info-sub': 'Gérez votre profil et gardez vos informations à jour.',
        'password-security': 'Mot de passe et sécurité',
        'password-security-sub': 'Protégez votre compte et gérez vos connexions.',
        'notifications-pref': 'Préférences de notification',
        'friends-social': 'Amis et social',
        'following-list': 'Abonnements',
        language: 'Langue',
        'language-sub': 'Choisissez la langue des menus, boutons et notifications.',
        appLanguage: 'Langue de l’application',
        searchLanguages: 'Rechercher des langues',
        languageNote: 'Cela change la langue de l’interface, pas celle des publications.',
        accessibility: 'Accessibilité',
        tools: 'Outils',
        verified: 'Vérifié',
        faq: 'FAQ',
        help: 'Aide',
        about: 'À propos d’INFLIQ',
      },
    },
  },
  de: {
    translation: {
      nav: {
        explore: 'Entdecken',
        feed: 'Feed',
        videos: 'Videos',
        community: 'Community',
        buzz: 'Trends',
        messages: 'Nachrichten',
        newChat: 'Neuer Chat',
        uploadVideo: 'Video hochladen',
      },
      common: {
        newPost: 'Neuer Beitrag',
        signOut: 'Abmelden',
        saveChanges: 'Änderungen speichern',
        cancel: 'Abbrechen',
        selected: 'Ausgewählt',
        settingsPrivacy: 'Einstellungen / Datenschutz',
        helpSupport: 'Hilfe & Support',
        accessibility: 'Barrierefreiheit',
      },
      settings: {
        'personal-info': 'Persönliche Daten',
        'personal-info-sub': 'Verwalte dein Profil und halte deine Angaben aktuell.',
        'password-security': 'Passwort & Sicherheit',
        'password-security-sub': 'Schütze dein Konto und überprüfe aktive Sitzungen.',
        'notifications-pref': 'Benachrichtigungen',
        'friends-social': 'Freunde & Soziales',
        'following-list': 'Folge ich',
        language: 'Sprache',
        'language-sub': 'Wähle die Sprache für Menüs, Schaltflächen und Hinweise.',
        appLanguage: 'App-Sprache',
        searchLanguages: 'Sprachen suchen',
        languageNote: 'Dies ändert die App-Sprache, nicht die Sprache der Beiträge.',
        accessibility: 'Barrierefreiheit',
        tools: 'Werkzeuge',
        verified: 'Verifiziert',
        faq: 'FAQ',
        help: 'Hilfe',
        about: 'Über INFLIQ',
      },
    },
  },
  'pt-br': {
    translation: {
      nav: {
        explore: 'Explorar',
        feed: 'Feed',
        videos: 'Vídeos',
        community: 'Comunidade',
        buzz: 'Em alta',
        messages: 'Mensagens',
        newChat: 'Novo chat',
        uploadVideo: 'Enviar vídeo',
      },
      common: {
        newPost: 'Novo post',
        signOut: 'Sair',
        saveChanges: 'Salvar alterações',
        cancel: 'Cancelar',
        selected: 'Selecionado',
        settingsPrivacy: 'Configurações / Privacidade',
        helpSupport: 'Ajuda e suporte',
        accessibility: 'Acessibilidade',
      },
      settings: {
        'personal-info': 'Informações pessoais',
        'personal-info-sub': 'Gerencie seu perfil e mantenha seus dados atualizados.',
        'password-security': 'Senha e segurança',
        'password-security-sub': 'Mantenha sua conta segura e controle onde está conectado.',
        'notifications-pref': 'Preferências de notificação',
        'friends-social': 'Amigos e social',
        'following-list': 'Seguindo',
        language: 'Idioma',
        'language-sub': 'Escolha o idioma para menus, botões e notificações.',
        appLanguage: 'Idioma do app',
        searchLanguages: 'Buscar idiomas',
        languageNote: 'Isso altera o idioma do app, não o idioma das postagens.',
        accessibility: 'Acessibilidade',
        tools: 'Ferramentas',
        verified: 'Verificado',
        faq: 'Perguntas frequentes',
        help: 'Ajuda',
        about: 'Sobre o INFLIQ',
      },
    },
  },
  id: {
    translation: {
      nav: {
        explore: 'Jelajahi',
        feed: 'Beranda',
        videos: 'Video',
        community: 'Komunitas',
        buzz: 'Tren',
        messages: 'Pesan',
        newChat: 'Obrolan Baru',
        uploadVideo: 'Unggah video',
      },
      common: {
        newPost: 'Posting baru',
        signOut: 'Keluar',
        saveChanges: 'Simpan perubahan',
        cancel: 'Batal',
        selected: 'Dipilih',
        settingsPrivacy: 'Pengaturan / Privasi',
        helpSupport: 'Bantuan & Dukungan',
        accessibility: 'Aksesibilitas',
      },
      settings: {
        'personal-info': 'Informasi Pribadi',
        'personal-info-sub': 'Kelola profil dan perbarui detail pribadi Anda.',
        'password-security': 'Kata Sandi & Keamanan',
        'password-security-sub': 'Jaga keamanan akun dan kelola sesi aktif.',
        'notifications-pref': 'Preferensi Notifikasi',
        'friends-social': 'Teman & Sosial',
        'following-list': 'Daftar Mengikuti',
        language: 'Bahasa',
        'language-sub': 'Pilih bahasa untuk menu, tombol, dan notifikasi.',
        appLanguage: 'Bahasa aplikasi',
        searchLanguages: 'Cari bahasa',
        languageNote: 'Ini mengubah bahasa aplikasi, bukan bahasa postingan di feed.',
        accessibility: 'Aksesibilitas',
        tools: 'Alat',
        verified: 'Terverifikasi',
        faq: 'FAQ',
        help: 'Bantuan',
        about: 'Tentang INFLIQ',
      },
    },
  },
  it: {
    translation: {
      nav: {
        explore: 'Esplora',
        feed: 'Feed',
        videos: 'Video',
        community: 'Community',
        buzz: 'Tendenze',
        messages: 'Messaggi',
        newChat: 'Nuova chat',
        uploadVideo: 'Carica video',
      },
      common: {
        newPost: 'Nuovo post',
        signOut: 'Esci',
        saveChanges: 'Salva modifiche',
        cancel: 'Annulla',
        selected: 'Selezionato',
        settingsPrivacy: 'Impostazioni / Privacy',
        helpSupport: 'Aiuto e supporto',
        accessibility: 'Accessibilità',
      },
      settings: {
        'personal-info': 'Informazioni personali',
        'personal-info-sub': 'Gestisci il tuo profilo e mantieni aggiornati i tuoi dati.',
        'password-security': 'Password e sicurezza',
        'password-security-sub': 'Proteggi il tuo account e controlla gli accessi.',
        'notifications-pref': 'Preferenze di notifica',
        'friends-social': 'Amici e social',
        'following-list': 'Seguiti',
        language: 'Lingua',
        'language-sub': 'Scegli la lingua per menu, pulsanti e notifiche.',
        appLanguage: 'Lingua dell’app',
        searchLanguages: 'Cerca lingue',
        languageNote: 'Cambia la lingua dell’app, non quella dei post nel feed.',
        accessibility: 'Accessibilità',
        tools: 'Strumenti',
        verified: 'Verificato',
        faq: 'FAQ',
        help: 'Aiuto',
        about: 'Informazioni su INFLIQ',
      },
    },
  },
};

const initialLanguage = getStoredLanguage();

if (!i18n.isInitialized) {
  void i18n.init({
    resources,
    lng: initialLanguage,
    fallbackLng: 'en-us',
    interpolation: { escapeValue: false },
  });
  i18n.on('languageChanged', (lng) => {
    applyDocumentLocale(lng);
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, lng);
      }
    } catch {
      // ignore storage errors
    }
  });
  applyDocumentLocale(initialLanguage);
}

export function useAppTranslation() {
  const [language, setLanguage] = useState(i18n.language || initialLanguage);

  useEffect(() => {
    const onChanged = (lng: string) => setLanguage(lng);
    i18n.on('languageChanged', onChanged);
    return () => {
      i18n.off('languageChanged', onChanged);
    };
  }, []);

  const t = useCallback(
    (key: string, fallback?: string) => i18n.t(key, { lng: language, defaultValue: fallback ?? key }),
    [language]
  );

  return { t, language };
}

export { i18n };
