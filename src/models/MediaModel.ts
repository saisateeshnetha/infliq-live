/**
 * @module models/MediaModel.ts
 * Domain models, seed fixtures, and constants for the Media module.
 */
import heroFriends from '../assets/hero-friends.png';
import avatar1 from '../assets/media/avatar-1.png';
import avatar2 from '../assets/media/avatar-2.png';
import avatar3 from '../assets/media/avatar-3.png';
import avatar4 from '../assets/media/avatar-4.png';
import avatar5 from '../assets/media/avatar-5.png';
import avatar6 from '../assets/media/avatar-6.png';
import avatar7 from '../assets/figma/images/avatar-7.png';
import avatar8 from '../assets/figma/images/avatar-8.png';
import rizwanaAvatar from '../assets/media/rizwana-avatar.png';
import johnAvatar from '../assets/media/john-avatar.png';
import jeffAvatar from '../assets/figma/images/jeff-avatar.png';
import feedVidAuthor from '../assets/figma/images/feed-vid-author.png';

import thumbOcean from '../assets/media/thumb-ocean.png';
import thumbBlueStreet from '../assets/media/thumb-blue-street.png';
import thumbAlpine from '../assets/media/thumb-alpine.png';
import thumbStudio from '../assets/media/thumb-studio.png';
import thumbMosaic from '../assets/media/thumb-mosaic.png';
import thumbPasta from '../assets/media/thumb-pasta.png';

import feedNeonSwirl from '../assets/media/feed-neon-swirl.png';
import feedPurpleNebula from '../assets/media/feed-purple-nebula.png';
import feedCottonCandy from '../assets/media/feed-cotton-candy.png';
import feedCoast from '../assets/media/feed-coast.png';
import feedP21 from '../assets/figma/images/feed-p2-1.png';
import feedP22 from '../assets/figma/images/feed-p2-2.png';
import feedP23 from '../assets/figma/images/feed-p2-3.png';
import feedP24 from '../assets/figma/images/feed-p2-4.png';
import feedP31 from '../assets/figma/images/feed-p3-1.png';
import feedP32 from '../assets/figma/images/feed-p3-2.png';
import feedP33 from '../assets/figma/images/feed-p3-3.png';
import feedP41 from '../assets/figma/images/feed-p4-1.png';
import feedP42 from '../assets/figma/images/feed-p4-2.png';
import feedP43 from '../assets/figma/images/feed-p4-3.png';
import feedP44 from '../assets/figma/images/feed-p4-4.png';
import feedVidStill from '../assets/figma/images/feed-vid-still.png';

import story1 from '../assets/media/story-1.png';
import story2 from '../assets/media/story-2.png';
import story3 from '../assets/media/story-3.png';
import story4 from '../assets/media/story-4.png';
import story5 from '../assets/media/story-5.png';
import story6 from '../assets/figma/images/story-tile-6.png';
import story7 from '../assets/figma/images/story-tile-7.png';
import story8 from '../assets/figma/images/story-tile-8.png';
import story9 from '../assets/figma/images/story-tile-9.png';

import charityBg from '../assets/media/charity-bg.png';
import charityChild from '../assets/media/charity-child.png';
import liveHost from '../assets/media/live-host.jpg';

import popVid1 from '../assets/figma/images/pop-vid-1.png';
import popVid2 from '../assets/figma/images/pop-vid-2.png';
import popVid3 from '../assets/figma/images/pop-vid-3.png';
import popVid4 from '../assets/figma/images/pop-vid-4.png';
import popVid5 from '../assets/figma/images/pop-vid-5.png';
import popVid6 from '../assets/figma/images/pop-vid-6.png';

import popProfBg1 from '../assets/figma/images/pop-prof-bg-1.png';
import popProfBg2 from '../assets/figma/images/pop-prof-bg-2.png';
import popProfBg3 from '../assets/figma/images/pop-prof-bg-3.png';
import popProfBg4 from '../assets/figma/images/pop-prof-bg-4.png';
import popProfBg5 from '../assets/figma/images/pop-prof-bg-5.png';
import popProfAv1 from '../assets/figma/images/pop-prof-av-1.png';
import popProfAv2 from '../assets/figma/images/pop-prof-av-2.png';
import popProfAv3 from '../assets/figma/images/pop-prof-av-3.png';
import popProfAv4 from '../assets/figma/images/pop-prof-av-4.png';
import popProfAv5 from '../assets/figma/images/pop-prof-av-5.png';

import buzzGrid1 from '../assets/figma/images/buzz-grid-1.png';
import buzzGrid2 from '../assets/figma/images/buzz-grid-2.png';
import buzzGrid3 from '../assets/figma/images/buzz-grid-3.png';
import buzzGrid4 from '../assets/figma/images/buzz-grid-4.png';
import buzzGrid5 from '../assets/figma/images/buzz-grid-5.png';
import buzzGrid6 from '../assets/figma/images/buzz-grid-6.png';
import buzzGrid7 from '../assets/figma/images/buzz-grid-7.png';

import exploreMap from '../assets/figma/images/explore-map.jpg';
import explorePin1 from '../assets/figma/images/explore-pin-1.png';
import explorePin2 from '../assets/figma/images/explore-pin-2.png';
import explorePin3 from '../assets/figma/images/explore-pin-3.png';
import explorePin4 from '../assets/figma/images/explore-pin-4.png';
import explorePin5 from '../assets/figma/images/explore-pin-5.png';
import explorePin6 from '../assets/figma/images/explore-pin-6.png';
import explorePin7 from '../assets/figma/images/explore-pin-7.png';
import explorePin8 from '../assets/figma/images/explore-pin-8.png';
import exploreEvent1 from '../assets/figma/images/explore-event-1.png';
import exploreEvent2 from '../assets/figma/images/explore-event-2.png';
import exploreEvent3 from '../assets/figma/images/explore-event-3.png';
import exploreEvent4 from '../assets/figma/images/explore-event-4.png';
import exploreVerifiedHero from '../assets/figma/images/explore-verified-hero.png';
import exploreVerified1 from '../assets/figma/images/explore-verified-1.png';
import exploreVerified2 from '../assets/figma/images/explore-verified-2.png';
import exploreVerified3 from '../assets/figma/images/explore-verified-3.png';
import exploreVerified4 from '../assets/figma/images/explore-verified-4.png';
import exploreVerified5 from '../assets/figma/images/explore-verified-5.png';

import visionThumb1 from '../assets/figma/images/vision-thumb-1.png';
import visionThumb2 from '../assets/figma/images/vision-thumb-2.png';
import visionThumb3 from '../assets/figma/images/vision-thumb-3.png';
import visionThumb4 from '../assets/figma/images/vision-thumb-4.png';
import visionThumb5 from '../assets/figma/images/vision-thumb-5.png';
import visionThumb6 from '../assets/figma/images/vision-thumb-6.png';
import visionAv1 from '../assets/figma/images/vision-av-1.png';
import visionAv2 from '../assets/figma/images/vision-av-2.png';
import visionAv3 from '../assets/figma/images/vision-av-3.png';
import visionAv4 from '../assets/figma/images/vision-av-4.png';
import visionAv5 from '../assets/figma/images/vision-av-5.png';

import commHealthBg from '../assets/figma/images/comm-health-bg.png';
import commEntBg from '../assets/figma/images/comm-ent-bg.png';
import commQuantumBg from '../assets/figma/images/comm-quantum-bg.png';
import commDeepSpaceBg from '../assets/figma/images/comm-deep-space-bg.png';
import commTechBg from '../assets/figma/images/comm-tech-bg.png';
import commAutoBg from '../assets/figma/images/comm-auto-bg.png';
import commGamingBg from '../assets/figma/images/comm-gaming-bg.png';
import commAeroBg from '../assets/figma/images/comm-aero-bg.png';

import studioFilterThumb from '../assets/figma/images/studio-filter-thumb.png';
import studioMedia1 from '../assets/figma/images/studio-media-1.png';
import studioMedia2 from '../assets/figma/images/studio-media-2.png';
import studioMedia3 from '../assets/figma/images/studio-media-3.png';
import studioMedia4 from '../assets/figma/images/studio-media-4.png';
import studioMedia5 from '../assets/figma/images/studio-media-5.png';
import studioMedia6 from '../assets/figma/images/studio-media-6.png';
import studioAudio1 from '../assets/figma/images/studio-audio-1.png';
import studioAudio2 from '../assets/figma/images/studio-audio-2.png';
import studioAudio3 from '../assets/figma/images/studio-audio-3.png';
import studioAudio4 from '../assets/figma/images/studio-audio-4.png';
import studioAudio5 from '../assets/figma/images/studio-audio-5.png';

import closeDuotone from '../assets/figma/icons/close-duotone.svg';
import closeRounded from '../assets/figma/icons/close-rounded.svg';
import commentsOutline from '../assets/figma/icons/comments-outline.svg';
import communityAerospace from '../assets/figma/icons/community-aerospace.svg';
import communityCar from '../assets/figma/icons/community-car.svg';
import communityEnterprise from '../assets/figma/icons/community-enterprise.svg';
import communityGaming from '../assets/figma/icons/community-gaming.svg';
import communityHealth from '../assets/figma/icons/community-health.svg';
import communityQuantum from '../assets/figma/icons/community-quantum.svg';
import communityTech from '../assets/figma/icons/community-tech.svg';
import cursorSelect from '../assets/figma/icons/cursor-select.svg';
import dropdownAccessibility from '../assets/figma/icons/dropdown-accessibility.svg';
import dropdownHelp from '../assets/figma/icons/dropdown-help.svg';
import dropdownSettings from '../assets/figma/icons/dropdown-settings.svg';
import dropdownSignout from '../assets/figma/icons/dropdown-signout.svg';
import exploreHashtagSparkle from '../assets/figma/icons/explore-hashtag-sparkle.svg';
import exploreHashtagTab from '../assets/figma/icons/explore-hashtag-tab.svg';
import explorePulseInner from '../assets/figma/icons/explore-pulse-inner.svg';
import explorePulseOuter from '../assets/figma/icons/explore-pulse-outer.svg';
import exploreVerifiedTab from '../assets/figma/icons/explore-verified-tab.svg';
import eyeLogin from '../assets/figma/icons/eye-login.svg';
import filterLines from '../assets/figma/icons/filter-lines.svg';
import filterList from '../assets/figma/icons/filter-list.svg';
import fingerLove from '../assets/figma/icons/finger-love.svg';
import fingerLoveActive from '../assets/figma/icons/finger-love-active.svg';
import fingerLoveLive from '../assets/figma/icons/finger-love-live.svg';
import heartFilledPink from '../assets/figma/icons/heart-filled-pink.svg';
import heartOutline from '../assets/figma/icons/heart-outline.svg';
import navBuzz from '../assets/figma/icons/nav-buzz.svg';
import navBuzzActive from '../assets/figma/icons/nav-buzz-active.svg';
import navCommunity from '../assets/figma/icons/nav-community.svg';
import navExplore from '../assets/figma/icons/nav-explore.svg';
import navExploreActive from '../assets/figma/icons/nav-explore-active.svg';
import navFeed from '../assets/figma/icons/nav-feed.svg';
import navFeedInactive from '../assets/figma/icons/nav-feed-inactive.svg';
import navVideos from '../assets/figma/icons/nav-videos.svg';
import navVideosActive from '../assets/figma/icons/nav-videos-active.svg';
import navVideosPurple from '../assets/figma/icons/nav-videos-purple.svg';
import newChat from '../assets/figma/icons/new-chat.svg';
import notifBell from '../assets/figma/icons/notif-bell.svg';
import notifBellPurple from '../assets/figma/icons/notif-bell-purple.svg';
import plusSolid from '../assets/figma/icons/plus-solid.svg';
import reply from '../assets/figma/icons/reply.svg';
import reshare from '../assets/figma/icons/reshare.svg';
import searchBold from '../assets/figma/icons/search-bold.svg';
import searchSettings from '../assets/figma/icons/search-settings.svg';
import sendFilled from '../assets/figma/icons/send-filled.svg';
import sendOutline from '../assets/figma/icons/send-outline.svg';
import splitRepost from '../assets/figma/icons/split-repost.svg';
import storyNextArrow from '../assets/figma/icons/story-next-arrow.svg';
import studioAudio from '../assets/figma/icons/studio-audio.svg';
import studioAudioHandle from '../assets/figma/icons/studio-audio-handle.svg';
import studioFilters from '../assets/figma/icons/studio-filters.svg';
import studioImageEdit from '../assets/figma/icons/studio-image-edit.svg';
import studioText from '../assets/figma/icons/studio-text.svg';
import trendGlyph1 from '../assets/figma/icons/trend-glyph-1.svg';
import trendGlyph2 from '../assets/figma/icons/trend-glyph-2.svg';
import typeGhost from '../assets/figma/icons/type-ghost.svg';
import typeLive from '../assets/figma/icons/type-live.svg';
import typePost from '../assets/figma/icons/type-post.svg';
import typeShort from '../assets/figma/icons/type-short.svg';
import typeStory from '../assets/figma/icons/type-story.svg';
import typeVerified from '../assets/figma/icons/type-verified.svg';
import verifiedBadgeBlue from '../assets/figma/icons/verified-badge-blue.svg';
import verifiedBadgeInline from '../assets/figma/icons/verified-badge-inline.svg';
import verifiedCheck from '../assets/figma/icons/verified-check.svg';
import verifiedStar from '../assets/figma/icons/verified-star.svg';
import visionChevronBack from '../assets/figma/icons/vision-chevron-back.svg';
import visionSave from '../assets/figma/icons/vision-save.svg';
import visionShare from '../assets/figma/icons/vision-share.svg';

export const FIGMA_ICONS = {
  closeDuotone,
  closeRounded,
  commentsOutline,
  communityAerospace,
  communityCar,
  communityEnterprise,
  communityGaming,
  communityHealth,
  communityQuantum,
  communityTech,
  cursorSelect,
  dropdownAccessibility,
  dropdownHelp,
  dropdownSettings,
  dropdownSignout,
  exploreHashtagSparkle,
  exploreHashtagTab,
  explorePulseInner,
  explorePulseOuter,
  exploreVerifiedTab,
  eyeLogin,
  filterLines,
  filterList,
  fingerLove,
  fingerLoveActive,
  fingerLoveLive,
  heartFilledPink,
  heartOutline,
  navBuzz,
  navBuzzActive,
  navCommunity,
  navExplore,
  navExploreActive,
  navFeed,
  navFeedInactive,
  navVideos,
  navVideosActive,
  navVideosPurple,
  newChat,
  notifBell,
  notifBellPurple,
  plusSolid,
  reply,
  reshare,
  searchBold,
  searchSettings,
  sendFilled,
  sendOutline,
  splitRepost,
  storyNextArrow,
  studioAudio,
  studioAudioHandle,
  studioFilters,
  studioImageEdit,
  studioText,
  trendGlyph1,
  trendGlyph2,
  typeGhost,
  typeLive,
  typePost,
  typeShort,
  typeStory,
  typeVerified,
  verifiedBadgeBlue,
  verifiedBadgeInline,
  verifiedCheck,
  verifiedStar,
  visionChevronBack,
  visionSave,
  visionShare,
};

export const MEDIA = {
  heroFriends,
  johnAvatar,
  rizwanaAvatar,
  jeffAvatar,
  feedVidAuthor,
  avatars: [avatar1, avatar2, avatar3, avatar4, avatar5, avatar6, avatar7, avatar8],
  thumbs: {
    ocean: thumbOcean,
    blueStreet: thumbBlueStreet,
    alpine: thumbAlpine,
    studio: thumbStudio,
    mosaic: thumbMosaic,
    pasta: thumbPasta,
  },
  feed: {
    blueStreet: thumbBlueStreet,
    neonSwirl: feedNeonSwirl,
    purpleNebula: feedPurpleNebula,
    cottonCandy: feedCottonCandy,
    coast: feedCoast,
    p2: [feedP21, feedP22, feedP23, feedP24],
    p3: [feedP31, feedP32, feedP33],
    p4: [feedP41, feedP42, feedP43, feedP44],
    vidStill: feedVidStill,
  },
  stories: [story1, story2, story3, story4, story5, story6, story7, story8, story9],
  charityBg,
  charityChild,
  liveHost,
  popVids: [popVid1, popVid2, popVid3, popVid4, popVid5, popVid6],
  popProfiles: [
    { bg: popProfBg1, avatar: popProfAv1 },
    { bg: popProfBg2, avatar: popProfAv2 },
    { bg: popProfBg3, avatar: popProfAv3 },
    { bg: popProfBg4, avatar: popProfAv4 },
    { bg: popProfBg5, avatar: popProfAv5 },
  ],
  buzzGrid: [buzzGrid1, buzzGrid2, buzzGrid3, buzzGrid4, buzzGrid5, buzzGrid6, buzzGrid7],
  explore: {
    map: exploreMap,
    pins: [
      explorePin1,
      explorePin2,
      explorePin3,
      explorePin4,
      explorePin5,
      explorePin6,
      explorePin7,
      explorePin8,
    ],
    events: [exploreEvent1, exploreEvent2, exploreEvent3, exploreEvent4],
    verifiedHero: exploreVerifiedHero,
    verified: [
      exploreVerified1,
      exploreVerified2,
      exploreVerified3,
      exploreVerified4,
      exploreVerified5,
    ],
  },
  vision: {
    thumbs: [visionThumb1, visionThumb2, visionThumb3, visionThumb4, visionThumb5, visionThumb6],
    avatars: [visionAv1, visionAv2, visionAv3, visionAv4, visionAv5],
  },
  community: {
    healthBg: commHealthBg,
    enterpriseBg: commEntBg,
    quantumBg: commQuantumBg,
    deepSpaceBg: commDeepSpaceBg,
    techBg: commTechBg,
    autoBg: commAutoBg,
    gamingBg: commGamingBg,
    aerospaceBg: commAeroBg,
  },
  studio: {
    filterThumb: studioFilterThumb,
    media: [studioMedia1, studioMedia2, studioMedia3, studioMedia4, studioMedia5, studioMedia6],
    audio: [studioAudio1, studioAudio2, studioAudio3, studioAudio4, studioAudio5],
  },
};
