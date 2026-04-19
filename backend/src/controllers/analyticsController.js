const Transaction = require('../models/Transaction');

exports.getAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;

    const monthlyStats = await Transaction.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: { $month: "$date" },
          totalExpense: {
            $sum: { $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0] }
          },
          totalIncome: {
            $sum: { $cond: [{ $eq: ["$type", "income"] }, "$amount", 0] }
          }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const categoryStats = await Transaction.aggregate([
      { $match: { user: userId, type: "expense" } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      },
      { $sort: { total: -1 } }
    ]);

    res.json({ monthlyStats, categoryStats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
