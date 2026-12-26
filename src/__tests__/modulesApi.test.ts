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

    const explore = await exploreRestApi.getExploreFeed({ tab: 'all' });
    expect(explore.status).toBe(200);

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

    const publish = await creationRestApi.publish({
      postKind: 'post',
      caption: 'Sunset',
      location: 'SF',
      mediaId: 'm1',
    });
    expect(publish.status).toBe(200);

    const notifs = await messagingRestApi.listNotifications();
    expect(notifs.status).toBe(200);

    const notif = await messagingRestApi.respondNotification('n1', true);
    expect(notif.status).toBe(200);

    const settings = await profileRestApi.updateNotifications({ pushLikesComments: true });
    expect(settings.status).toBe(200);
  });

  it('executes full CRUD lifecycle across posts, communities, and profile', async () => {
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

    // 2. Community List & Create
    const createdComm = await communityRestApi.create({ name: 'AI Makers', category: 'Tech' });
    const commId = (createdComm.data as { id: string }).id;
    expect(commId).toBeTruthy();

    // 3. Profile Update & Fetch
    const updatedProfile = await profileRestApi.updateMe({ bio: 'Building INFLIQ worldwide' });
    expect((updatedProfile.data as { bio: string }).bio).toBe('Building INFLIQ worldwide');
    const fetchedProfile = await profileRestApi.getMe();
    expect((fetchedProfile.data as { bio: string }).bio).toBe('Building INFLIQ worldwide');
  });
});
