const { events, getState } = require('../../utils/mockData')

Page({
  data: { registeredCount: 0, votedCount: 0, points: 0, myEvents: [] },
  onShow() {
    const state = getState()
    this.setData({
      registeredCount: state.registeredEventIds.length,
      votedCount: state.votedCandidateIds.length,
      points: state.points,
      myEvents: events.filter((item) => state.registeredEventIds.includes(item.id))
    })
  }
})
