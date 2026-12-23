import { beforeEach, describe, expect, it } from 'vitest';
import {
  communityRestApi,
  creationRestApi,
  exploreRestApi,
  feedRestApi,
  messagingRestApi,
  profileRestApi,
  videosRestApi,
} from '../api/modulesApi';
import { resetMockCrudStore } from '../services/mockApiRouter';

describe('modulesApi (REST via httpClient mock adapter)', () => {
  beforeEach(() => {
    resetMockCrudStore();
  });
  it('dispatches feed, explore, and video REST endpoints cleanly', async () => {
    const like = await feedRestApi.toggleLike('p1');
    expect(like.status).toBe(200);
    expect((like.data as { ok: boolean }).ok).toBe(true);

    const comment = await feedRestApi.addComment('p1', 'Nice shot!');
    expect(comment.status).toBe(200);

    const book = await exploreRestApi.bookEvent('gp-1');
    expect(book.status).toBe(200);

    const share = await exploreRestApi.sharePost({
      pinId: 'vp-1',
      friendIds: ['sf-1'],
      note: 'Check this out',
    });
    expect(share.status).toBe(200);

    const shortLike = await videosRestApi.likeShort('sh-1');
    expect(shortLike.status).toBe(200);

    const saveVision = await videosRestApi.saveVisionVideo('vv-1');
    expect(saveVision.status).toBe(200);
  });

  it('dispatches community, creation, messaging, and profile REST endpoints cleanly', async () => {
    const join = await communityRestApi.join('comm-health');
    expect(join.status).toBe(200);

    const bookmark = await communityRestApi.bookmark('c1');
    expect(bookmark.status).toBe(200);

    const publish = await creationRestApi.publish({
      postKind: 'post',
      caption: 'Sunset',
      location: 'SF',
      mediaId: 'm1',
    });
    expect(publish.status).toBe(200);

    const liveMsg = await creationRestApi.sendLiveMessage('Hello live!');
    expect(liveMsg.status).toBe(200);

    const msg = await messagingRestApi.sendMessage('chat-1', 'Hey there');
    expect(msg.status).toBe(200);

    const notif = await messagingRestApi.respondNotification('n1', true);
    expect(notif.status).toBe(200);

    const settings = await profileRestApi.updateSettings({ reduceMotion: true });
    expect(settings.status).toBe(200);
  });

  it('executes full CRUD lifecycle across all 7 modules', async () => {
    // 1. Feed Post CRUD
    const createdPost = await feedRestApi.createPost({ caption: 'Initial post' });
    const postId = (createdPost.data as { id: string }).id;
    expect(postId).toBeTruthy();
    const fetchedPost = await feedRestApi.getPost(postId);
    expect((fetchedPost.data as { caption: string }).caption).toBe('Initial post');
    const updatedPost = await feedRestApi.updatePost(postId, { caption: 'Updated post' });
    expect((updatedPost.data as { caption: string }).caption).toBe('Updated post');
    const deletedPost = await feedRestApi.deletePost(postId);
    expect((deletedPost.data as { deleted: boolean }).deleted).toBe(true);
    await expect(feedRestApi.getPost(postId)).rejects.toThrow();

    // 2. Explore Event CRUD
    const createdEvent = await exploreRestApi.createEvent({
      title: 'Design Jam',
      location: 'Berlin',
      date: '2026-12-30',
    });
    const eventId = (createdEvent.data as { id: string }).id;
    const updatedEvent = await exploreRestApi.updateEvent(eventId, { location: 'Tokyo' });
    expect((updatedEvent.data as { location: string }).location).toBe('Tokyo');
    await exploreRestApi.deleteEvent(eventId);
    await expect(exploreRestApi.getEvent(eventId)).rejects.toThrow();

    // 3. Videos Short CRUD
    const createdShort = await videosRestApi.createShort({
      title: 'Clip 1',
      videoUrl: '/clip.mp4',
    });
    const shortId = (createdShort.data as { id: string }).id;
    const updatedShort = await videosRestApi.updateShort(shortId, { title: 'Clip 1 v2' });
    expect((updatedShort.data as { title: string }).title).toBe('Clip 1 v2');
    await videosRestApi.deleteShort(shortId);
    await expect(videosRestApi.getShort(shortId)).rejects.toThrow();

    // 4. Community CRUD
    const createdComm = await communityRestApi.create({ name: 'AI Makers', category: 'Tech' });
    const commId = (createdComm.data as { id: string }).id;
    const updatedComm = await communityRestApi.update(commId, { name: 'AI Builders' });
    expect((updatedComm.data as { name: string }).name).toBe('AI Builders');
    await communityRestApi.remove(commId);
    await expect(communityRestApi.getById(commId)).rejects.toThrow();

    // 5. Creation Draft CRUD
    const createdDraft = await creationRestApi.createDraft({
      postKind: 'post',
      caption: 'Draft 1',
    });
    const draftId = (createdDraft.data as { id: string }).id;
    const updatedDraft = await creationRestApi.updateDraft(draftId, { caption: 'Draft 1 edited' });
    expect((updatedDraft.data as { caption: string }).caption).toBe('Draft 1 edited');
    await creationRestApi.deleteDraft(draftId);
    await expect(creationRestApi.getDraft(draftId)).rejects.toThrow();

    // 6. Messaging Chat & Message CRUD
    const createdChat = await messagingRestApi.createChat({
      participantIds: ['u-1', 'u-3'],
      title: 'Launch Group',
    });
    const chatId = (createdChat.data as { id: string }).id;
    const sentMsg = await messagingRestApi.sendMessage(chatId, 'Hello team');
    const messageId = (sentMsg.data as { id: string }).id;
    const updatedMsg = await messagingRestApi.updateMessage(chatId, messageId, 'Hello team!');
    expect((updatedMsg.data as { text: string }).text).toBe('Hello team!');
    await messagingRestApi.deleteMessage(chatId, messageId);
    await messagingRestApi.deleteChat(chatId);
    await expect(messagingRestApi.getChat(chatId)).rejects.toThrow();

    // 7. Profile & Settings CRUD
    const updatedProfile = await profileRestApi.updateMe({ bio: 'Building INFLIQ worldwide' });
    expect((updatedProfile.data as { bio: string }).bio).toBe('Building INFLIQ worldwide');
    const fetchedProfile = await profileRestApi.getMe();
    expect((fetchedProfile.data as { bio: string }).bio).toBe('Building INFLIQ worldwide');
  });
});
