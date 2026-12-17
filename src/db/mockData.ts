// TailRoom 演示版本地模拟数据（纯前端，无后端）
import type { User, PetProfile, CommunityPost, PostComment, StrayCatRescue, VolunteerApplication } from '@/types/types';

const now = new Date().toISOString();
export const demoUser: User = { id: 'demo-user', email: 'demo@tailroom.local', username: 'demo_guardian', created_at: now, updated_at: now };

export const mockUsers: User[] = [
  demoUser,
  { id: 'u2', email: 'momo@tailroom.local', username: '桃子妈妈', created_at: now, updated_at: now },
  { id: 'u3', email: 'doudou@tailroom.local', username: '豆豆的铲屎官', created_at: now, updated_at: now },
  { id: 'u4', email: 'an@tailroom.local', username: '安安', created_at: now, updated_at: now },
];

export const mockPets: PetProfile[] = [
  { id: 'p1', owner_id: 'demo-user', name: '空酱', species: 'cat', breed: '中华田园猫', gender: 'male', birth_date: '2023-05-01', weight: 4.6, color: '橘白', vaccination_records: [{ id: 'v1', vaccine_name: '猫三联', vaccination_date: '2026-03-10', next_due_date: '2027-03-10', veterinarian: '社区宠物医院' }], medical_history: [], is_abandoned: false, created_at: now, updated_at: now, owner: demoUser },
  { id: 'p2', owner_id: 'u2', name: '桃子', species: 'cat', breed: '英短蓝猫', gender: 'female', birth_date: '2022-09-15', weight: 4.1, color: '蓝色', vaccination_records: [], medical_history: [], is_abandoned: false, created_at: now, updated_at: now, owner: mockUsers[1] },
  { id: 'p3', owner_id: 'u3', name: '豆豆', species: 'dog', breed: '柯基', gender: 'male', birth_date: '2021-11-20', weight: 11.2, color: '黄白', vaccination_records: [], medical_history: [], is_abandoned: false, created_at: now, updated_at: now, owner: mockUsers[2] },
];

export const mockPosts: CommunityPost[] = [
  { id: 'post1', author_id: 'u2', pet_id: 'p2', title: '桃子第一次主动蹭我的手', content: '领养桃子三个月了，今天她第一次主动走过来蹭我的手，还发出呼噜声。慢慢来，信任真的是一点点长出来的。', images: [], category: '日常陪伴', likes_count: 42, comments_count: 2, is_featured: true, created_at: now, updated_at: now, author: mockUsers[1], pet: mockPets[1] },
  { id: 'post2', author_id: 'u3', pet_id: 'p3', title: '豆豆的雨天散步小技巧', content: '下雨天遛柯基，肚皮最容易湿。分享一个小办法：穿四脚雨衣加回家后温水擦脚，吹干再奖励一颗小零食，豆豆现在一点都不抗拒了。', images: [], category: '养护经验', likes_count: 28, comments_count: 1, is_featured: false, created_at: now, updated_at: now, author: mockUsers[2], pet: mockPets[2] },
  { id: 'post3', author_id: 'u4', title: '下班回家，猫在门口等我', content: '加班到十点，开门看见小家伙坐在玄关。什么都没说，就陪我坐在沙发上。被一只猫等着的感觉，真的很治愈。', images: [], category: '情绪治愈', likes_count: 67, comments_count: 0, is_featured: true, created_at: now, updated_at: now, author: mockUsers[3] },
  { id: 'post4', author_id: 'demo-user', pet_id: 'p1', title: '空酱的午睡姿势图鉴', content: '记录一下空酱这周的睡姿：蜷成一团、仰面朝天、抱着尾巴。每一张都想存下来。', images: [], category: '日常陪伴', likes_count: 15, comments_count: 0, is_featured: false, created_at: now, updated_at: now, author: demoUser, pet: mockPets[0] },
];

export const mockComments: PostComment[] = [
  { id: 'c1', post_id: 'post1', author_id: 'u4', content: '呼噜声是最好的回报，桃子妈妈辛苦了。', created_at: now, author: mockUsers[3] },
  { id: 'c2', post_id: 'post1', author_id: 'demo-user', content: '三个月等来主动亲近，太值得了。', created_at: now, author: demoUser },
  { id: 'c3', post_id: 'post2', author_id: 'u2', content: '四脚雨衣记下了，猫虽然不用遛，但擦脚的方法通用。', created_at: now, author: mockUsers[1] },
];

export const mockRescues: StrayCatRescue[] = [
  { id: 'r1', reporter_id: 'u4', title: '小区花园里的一窝小奶猫', description: '在小区花园灌木丛发现三只约一个月大的小奶猫，母猫在附近徘徊。已放置水和猫粮，需要有经验的义工协助观察与后续绝育放归。', location: '示例小区花园（演示数据）', photos: [], cat_count: 3, health_status: '精神尚可，眼睛干净', urgency_level: 'medium', contact_phone: '演示数据', status: 'in_progress', created_at: now, updated_at: now, reporter: mockUsers[3] },
  { id: 'r2', reporter_id: 'u2', title: '地下车库的受伤橘猫', description: '一只成年橘猫后腿走路不利索，躲在车库角落。性格温顺可接近，需要协助送医检查。', location: '示例地下车库（演示数据）', photos: [], cat_count: 1, health_status: '后腿疑似受伤', urgency_level: 'high', contact_phone: '演示数据', status: 'pending', created_at: now, updated_at: now, reporter: mockUsers[1] },
  { id: 'r3', reporter_id: 'u3', title: '已完成绝育的社区猫群', description: '小区五只社区猫已完成绝育与耳标，定点投喂中。欢迎加入轮班投喂，一起守护它们。', location: '示例社区投喂点（演示数据）', photos: [], cat_count: 5, health_status: '已绝育，状态稳定', urgency_level: 'low', contact_phone: '演示数据', status: 'rescued', created_at: now, updated_at: now, reporter: mockUsers[2] },
];

export const mockApplications: VolunteerApplication[] = [
  { id: 'a1', applicant_id: 'demo-user', rescue_id: 'r1', name: '演示守护者', phone: '演示数据', availability: '周末', experience: '有两年养猫经验', motivation: '想为社区小猫出一份力', status: 'pending', created_at: now },
];
