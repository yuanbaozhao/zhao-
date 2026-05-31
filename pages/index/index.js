const { events } = require('../../utils/mockData')

Page({
  data: { greeting: '欢迎回来，张阿姨', events: [] },
  onLoad() {
    this.setData({
      events: events.map((item) => ({
        ...item,
        progress: Math.min(100, Math.round((item.registered / item.quota) * 100))
      }))
    })
  },
  goEvents() { wx.switchTab({ url: '/pages/events/events' }) },
  goRanking() { wx.switchTab({ url: '/pages/ranking/ranking' }) },
  goPoints() { wx.switchTab({ url: '/pages/points/points' }) },
  openDetail(event) {
    wx.navigateTo({ url: `/pages/event-detail/event-detail?id=${event.currentTarget.dataset.id}` })
  }
})
