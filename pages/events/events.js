const { events } = require('../../utils/mockData')

Page({
  data: {
    filters: [
      { key: 'all', label: '全部' },
      { key: 'open', label: '可报名' },
      { key: 'vote', label: '拉票中' },
      { key: 'end', label: '已结束' }
    ],
    activeFilter: 'all',
    filteredEvents: []
  },
  onLoad() { this.applyFilter('all') },
  changeFilter(event) { this.applyFilter(event.currentTarget.dataset.key) },
  applyFilter(key) {
    this.setData({
      activeFilter: key,
      filteredEvents: key === 'all' ? events : events.filter((item) => item.statusType === key)
    })
  },
  openDetail(event) {
    wx.navigateTo({ url: `/pages/event-detail/event-detail?id=${event.currentTarget.dataset.id}` })
  }
})
