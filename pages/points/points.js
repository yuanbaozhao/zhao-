const { pointRecords, getState } = require('../../utils/mockData')

Page({
  data: { points: 0, records: [] },
  onShow() {
    this.setData({ points: getState().points, records: pointRecords })
  }
})
