const engineManager = require('../services/engineManager');

exports.getCurrentMetrics = (req, res) => {
  const snapshot = engineManager.getEngine(req.user._id.toString()).getSnapshot();
  res.json({
    success: true,
    metrics: snapshot.metrics,
    resources: snapshot.resources,
    currentTick: snapshot.currentTick,
  });
};

exports.getChartData = (req, res) => {
  const snapshot = engineManager.getEngine(req.user._id.toString()).getSnapshot();
  res.json({ success: true, chartData: snapshot.chartData });
};
