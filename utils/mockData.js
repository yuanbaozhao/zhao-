const events = [
  {
    id: 'evt-001',
    title: '夕阳红才艺汇演',
    status: '报名中',
    statusType: 'open',
    cover: 'https://dummyimage.com/690x320/f8c7ad/6b2d1c&text=Talent+Show',
    date: '2026-06-18 14:00',
    deadline: '2026-06-10 18:00',
    location: '市文化馆一楼多功能厅',
    quota: 80,
    registered: 46,
    description: '面向 50 岁以上文艺爱好者，节目类型包含合唱、舞蹈、戏曲、乐器和朗诵。',
    rules: ['每个节目不超过 6 分钟', '支持个人或团队报名', '报名后由工作人员电话确认'],
    contact: '李老师 010-88886666'
  },
  {
    id: 'evt-002',
    title: '社区金嗓子线上拉票赛',
    status: '拉票中',
    statusType: 'vote',
    cover: 'https://dummyimage.com/690x320/f4d58d/6b3b00&text=Voting',
    date: '2026-06-26 19:30',
    deadline: '2026-06-20 22:00',
    location: '线上投票 + 社区礼堂决赛',
    quota: 120,
    registered: 96,
    description: '报名节目进入线上投票，前 20 名进入线下总决赛。',
    rules: ['每位用户每天可投 3 票', '严禁刷票，异常票将复核', '前 20 名进入线下决赛'],
    contact: '王老师 010-66668888'
  },
  {
    id: 'evt-003',
    title: '银龄模特风采展',
    status: '已结束',
    statusType: 'end',
    cover: 'https://dummyimage.com/690x320/d8c6f4/3f2b66&text=Fashion+Show',
    date: '2026-05-12 15:00',
    deadline: '2026-05-01 18:00',
    location: '幸福社区广场',
    quota: 60,
    registered: 60,
    description: '展示中老年朋友健康、自信、优雅的精神风貌。',
    rules: ['活动已结束', '获奖积分已发放', '可在排行榜查看结果'],
    contact: '客服 400-100-6688'
  }
]

const ranking = [
  { id: 'rank-001', eventId: 'evt-002', name: '刘阿姨', program: '我的祖国', votes: 3688, reward: 500 },
  { id: 'rank-002', eventId: 'evt-002', name: '赵叔叔', program: '二胡独奏', votes: 3420, reward: 300 },
  { id: 'rank-003', eventId: 'evt-002', name: '夕阳红舞蹈队', program: '最美中国红', votes: 3186, reward: 200 },
  { id: 'rank-004', eventId: 'evt-002', name: '陈阿姨', program: '越剧选段', votes: 2860, reward: 100 },
  { id: 'rank-005', eventId: 'evt-002', name: '李叔叔', program: '太极扇', votes: 2518, reward: 80 }
]

const pointRecords = [
  { id: 'p-001', title: '报名夕阳红才艺汇演', value: 100, time: '2026-05-29 09:12' },
  { id: 'p-002', title: '为赵叔叔投票助力', value: 10, time: '2026-05-29 10:28' },
  { id: 'p-003', title: '每日签到', value: 20, time: '2026-05-30 08:05' },
  { id: 'p-004', title: '线下活动到场奖励', value: 200, time: '2026-05-12 15:40' }
]

function getState() {
  return wx.getStorageSync('seniorActivityState') || {
    registeredEventIds: [],
    votedCandidateIds: [],
    points: 1280
  }
}

function saveState(nextState) {
  wx.setStorageSync('seniorActivityState', nextState)
}

module.exports = {
  events,
  ranking,
  pointRecords,
  getState,
  saveState
}
