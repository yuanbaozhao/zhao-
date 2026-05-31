App({
  globalData: {
    user: {
      nickName: '张阿姨',
      phone: '138****6688',
      points: 1280,
      level: '银龄达人'
    }
  },
  onLaunch() {
    const saved = wx.getStorageSync('seniorActivityState')
    if (!saved) {
      wx.setStorageSync('seniorActivityState', {
        registeredEventIds: ['evt-001'],
        votedCandidateIds: ['rank-002'],
        points: 1280
      })
    }
  }
})
