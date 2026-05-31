const { ranking } = require('../../utils/mockData')

Page({
  data: { ranking: [], topThree: [] },
  onLoad() {
    this.setData({ ranking, topThree: ranking.slice(0, 3) })
  }
})
