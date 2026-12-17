// TailRoom Spirit 演示版：前端关键词匹配的模拟回复，不调用任何外部 AI 服务。
interface CozeMessage { content: string; content_type: 'text'; role: 'user' | 'assistant'; type: 'question' | 'answer' }
interface CozeRequest { bot_id: string; user_id: string; stream: boolean; additional_messages: CozeMessage[]; parameters?: Record<string, unknown> }
interface CozeResponse { id: string; conversation_id: string; bot_id: string; created_at: number; status: 'completed'; }

const QA: Array<{ keys: string[]; answer: string }> = [
  { keys: ['食欲', '不吃', '没胃口'], answer: '（演示回复）毛孩子食欲下降时，先观察精神状态和饮水量：可以少量多餐、把食物微微加热增香；如果超过24小时不吃东西，或伴随呕吐、腹泻、精神萎靡，请尽快带它去宠物医院检查，不要在家硬扛。' },
  { keys: ['呕吐', '吐'], answer: '（演示回复）偶尔吐毛球在猫咪身上比较常见，可以喂化毛膏并增加梳毛频率；但如果一天内多次呕吐、吐黄水或带血，可能是肠胃炎或误食异物，需要立即就医。' },
  { keys: ['疫苗', '驱虫'], answer: '（演示回复）猫三联/犬六联等核心疫苗建议按兽医给的时间表接种，之后每年加强一次；体内外驱虫通常每月一次。把日期记在「生命档案」里，提前一周提醒自己最稳妥。' },
  { keys: ['绝育'], answer: '（演示回复）绝育一般在6个月龄左右、身体健康时进行，能降低生殖系统疾病和走失风险。术前需禁食禁水，术后戴好伊丽莎白圈、限制剧烈活动一周左右，具体听主治兽医的安排。' },
  { keys: ['抓', '咬', '挠'], answer: '（演示回复）抓挠家具多半是磨爪和标记领地的天性：准备猫抓板放在它常抓的位置，抓对了就奖励；不要打骂，越紧张抓得越凶。剪指甲时只剪尖端透明部分，避开粉色血线。' },
  { keys: ['叫', '半夜', '吵'], answer: '（演示回复）半夜叫唤常见原因有发情、饥饿、无聊或身体不适。白天多陪玩消耗精力、睡前喂一小餐、保持作息规律，通常能改善；如果突然叫声异常，先排查疼痛问题。' },
  { keys: ['洗澡', '毛'], answer: '（演示回复）猫咪一般不需要频繁洗澡，2-3个月一次足够，用宠物专用香波并彻底吹干；狗狗可2-4周一次。日常梳毛比洗澡更重要，能减少浮毛和毛球。' },
  { keys: ['流浪', '救助', '领养'], answer: '（演示回复）遇到流浪猫，先观察它是否有主人、是否受伤，不要直接上手抓。可以在「愈见救助」里发布信息，联系本地救助组织协助绝育与领养，让善意有流程地落地。' },
  { keys: ['孤独', '陪伴', '情绪', '难过'], answer: '（演示回复）有时候我们陪宠物，其实也是宠物在陪我们。今晚可以放下手机，陪它玩十分钟逗猫棒，或者只是安静地坐在它旁边。TailRoom 想守护的，就是这种互相治愈的日常。' },
];
const FALLBACK = '（演示回复）我听到了。演示版的我只能回答一些常见养护问题，比如食欲、疫苗、绝育、抓挠、洗澡、流浪救助等，你可以换个说法再问问我。真实产品中这里会接入 AI 助手做更细致的陪伴与咨询。';

class CozeApiService {
  async sendMessage(message: string, _userId?: string, onChunk?: (chunk: string) => void): Promise<string> {
    const hit = QA.find(q => q.keys.some(k => message.includes(k)));
    const answer = hit ? hit.answer : FALLBACK;
    if (onChunk) {
      const step = 6;
      for (let i = 0; i < answer.length; i += step) {
        onChunk(answer.slice(i, i + step));
        await new Promise(r => setTimeout(r, 24));
      }
    }
    return answer;
  }
}

export const cozeApiService = new CozeApiService();
export type { CozeMessage, CozeRequest, CozeResponse };
