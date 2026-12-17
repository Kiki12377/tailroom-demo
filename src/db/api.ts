// TailRoom 演示版数据接口：纯前端内存模拟，接口签名与原版一致
import type { User, PetProfile, CommunityPost, PostComment, StrayCatRescue, PetProfileForm, CommunityPostForm, StrayCatRescueForm } from '@/types/types';
import { mockUsers, mockPets, mockPosts, mockComments, mockRescues } from './mockData';

const delay = <T,>(v: T) => new Promise<T>(r => setTimeout(() => r(v), 120));
let seq = 100;
const id = (p: string) => `${p}-${++seq}`;
const now = () => new Date().toISOString();

export const userApi = {
  async getUsers(): Promise<User[]> { return delay([...mockUsers]); },
  async getUserById(uid: string): Promise<User | null> { return delay(mockUsers.find(u => u.id === uid) ?? null); },
  async createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    const u: User = { ...userData, id: id('u'), created_at: now(), updated_at: now() };
    mockUsers.push(u); return delay(u);
  },
};

export const petApi = {
  async getPetProfiles(): Promise<PetProfile[]> { return delay([...mockPets]); },
  async getPetsByOwnerId(ownerId: string): Promise<PetProfile[]> { return delay(mockPets.filter(p => p.owner_id === ownerId)); },
  async getPetById(pid: string): Promise<PetProfile | null> { return delay(mockPets.find(p => p.id === pid) ?? null); },
  async createPet(petData: PetProfileForm & { owner_id: string }): Promise<PetProfile> {
    const p: PetProfile = { ...petData, id: id('p'), vaccination_records: [], medical_history: [], is_abandoned: false, created_at: now(), updated_at: now() };
    mockPets.unshift(p); return delay(p);
  },
  async updatePet(pid: string, petData: Partial<PetProfileForm>): Promise<PetProfile> {
    const p = mockPets.find(x => x.id === pid)!; Object.assign(p, petData, { updated_at: now() }); return delay(p);
  },
  async deletePet(pid: string): Promise<void> {
    const i = mockPets.findIndex(p => p.id === pid); if (i >= 0) mockPets.splice(i, 1); return delay(undefined);
  },
  async checkMicrochipId(microchipId: string): Promise<boolean> {
    return delay(mockPets.some(p => p.microchip_id === microchipId));
  },
};

export const communityApi = {
  async getPosts(category?: string): Promise<CommunityPost[]> {
    return delay(category && category !== '全部' ? mockPosts.filter(p => p.category === category) : [...mockPosts]);
  },
  async getFeaturedPosts(): Promise<CommunityPost[]> { return delay(mockPosts.filter(p => p.is_featured)); },
  async getPostById(pid: string): Promise<CommunityPost | null> { return delay(mockPosts.find(p => p.id === pid) ?? null); },
  async createPost(postData: CommunityPostForm & { author_id: string }): Promise<CommunityPost> {
    const author = mockUsers.find(u => u.id === postData.author_id);
    const post: CommunityPost = { id: id('post'), author_id: postData.author_id, pet_id: postData.pet_id, title: postData.title, content: postData.content, images: postData.images ?? [], category: postData.category, likes_count: 0, comments_count: 0, is_featured: false, created_at: now(), updated_at: now(), author };
    mockPosts.unshift(post); return delay(post);
  },
  async updatePost(pid: string, postData: Partial<CommunityPostForm>): Promise<CommunityPost> {
    const p = mockPosts.find(x => x.id === pid)!; Object.assign(p, postData, { updated_at: now() }); return delay(p);
  },
  async deletePost(pid: string): Promise<void> {
    const i = mockPosts.findIndex(p => p.id === pid); if (i >= 0) mockPosts.splice(i, 1); return delay(undefined);
  },
  async likePost(pid: string): Promise<void> {
    const p = mockPosts.find(x => x.id === pid); if (p) p.likes_count += 1; return delay(undefined);
  },
};

export const commentApi = {
  async getCommentsByPostId(postId: string): Promise<PostComment[]> {
    return delay(mockComments.filter(c => c.post_id === postId));
  },
  async createComment(commentData: { post_id: string; author_id: string; content: string; parent_id?: string }): Promise<PostComment> {
    const author = mockUsers.find(u => u.id === commentData.author_id);
    const c: PostComment = { id: id('c'), ...commentData, created_at: now(), author };
    mockComments.push(c);
    const post = mockPosts.find(p => p.id === commentData.post_id); if (post) post.comments_count += 1;
    return delay(c);
  },
};

export const rescueApi = {
  async getRescueReports(status?: string): Promise<StrayCatRescue[]> {
    return delay(status && status !== '全部' ? mockRescues.filter(r => r.status === status) : [...mockRescues]);
  },
  async getUrgentRescues(): Promise<StrayCatRescue[]> {
    return delay(mockRescues.filter(r => r.urgency_level === 'high' || r.urgency_level === 'urgent'));
  },
  async getRescueById(rid: string): Promise<StrayCatRescue | null> { return delay(mockRescues.find(r => r.id === rid) ?? null); },
  async createRescueReport(rescueData: StrayCatRescueForm & { reporter_id: string }): Promise<StrayCatRescue> {
    const reporter = mockUsers.find(u => u.id === rescueData.reporter_id);
    const r: StrayCatRescue = { ...rescueData, photos: rescueData.photos ?? [], id: id('r'), status: 'pending', created_at: now(), updated_at: now(), reporter };
    mockRescues.unshift(r); return delay(r);
  },
  async updateRescueStatus(rid: string, status: string, rescueOrganization?: string): Promise<StrayCatRescue> {
    const r = mockRescues.find(x => x.id === rid)!;
    r.status = status as StrayCatRescue['status']; if (rescueOrganization) r.rescue_organization = rescueOrganization;
    r.updated_at = now(); return delay(r);
  },
};
