const { events, ranking, getState, saveState } = require('../../utils/mockData')

Page({
  data: {
    eventInfo: null,
    ranking: [],
    isRegistered: false,
    form: { name: '张阿姨', phone: '13800006688', program: '' }
  },
  onLoad(options) {
    const eventInfo = events.find((item) => item.id === options.id) || events[0]
    const state = getState()
    this.setData({
      eventInfo,
      ranking: ranking.filter((item) => item.eventId === eventInfo.id),
      isRegistered: state.registeredEventIds.includes(eventInfo.id)
    })
  },
  updateForm(event) {
    const field = event.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: event.detail.value })
  },
  submitRegistration() {
    if (this.data.isRegistered) {
      wx.switchTab({ url: '/pages/profile/profile' })
      return
    }
    if (!this.data.form.name || !this.data.form.phone || !this.data.form.program) {
      wx.showToast({ title: '请补全报名信息', icon: 'none' })
      return
    }
    const state = getState()
    const nextState = {
      ...state,
      registeredEventIds: [...new Set([...state.registeredEventIds, this.data.eventInfo.id])],
      points: state.points + 100
    }
    saveState(nextState)
    this.setData({ isRegistered: true })
    wx.showModal({ title: '报名成功', content: '工作人员会电话确认，请留意来电。已奖励 100 积分。', showCancel: false })
  },
  vote(event) {
    const candidateId = event.currentTarget.dataset.id
    const state = getState()
    if (state.votedCandidateIds.includes(candidateId)) {
      wx.showToast({ title: '今天已为TA投过票', icon: 'none' })
      return
    }
    saveState({
      ...state,
      votedCandidateIds: [...state.votedCandidateIds, candidateId],
      points: state.points + 10
    })
    wx.showToast({ title: '投票成功 +10积分', icon: 'success' })
  }
})
