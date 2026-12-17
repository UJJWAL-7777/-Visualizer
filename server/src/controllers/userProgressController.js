import Algorithm from '../models/Algorithm.js';
import Bookmark from '../models/Bookmark.js';
import LearningHistory from '../models/LearningHistory.js';
import User from '../models/User.js';
import UserProgress from '../models/UserProgress.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function updateStreak(user) {
  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  const lastDate = user.streak?.lastActiveDate
    ? new Date(user.streak.lastActiveDate).toISOString().slice(0, 10)
    : null;

  if (lastDate === todayStr) return false;

  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yesterdayStr = yesterday.toISOString().slice(0, 10);

  const nextCurrent = lastDate === yesterdayStr ? (user.streak?.current || 0) + 1 : 1;
  const nextLongest = Math.max(user.streak?.longest || 0, nextCurrent);

  user.streak = {
    current: nextCurrent,
    longest: nextLongest,
    lastActiveDate: today,
  };
  return true;
}

export const getDashboardData = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [progressList, bookmarks, history] = await Promise.all([
    UserProgress.find({ userId })
      .populate('algorithmId', 'title slug category difficulty complexity')
      .sort({ lastVisitedAt: -1 })
      .lean(),
    Bookmark.find({ userId })
      .populate('algorithmId', 'title slug category difficulty complexity')
      .sort({ createdAt: -1 })
      .lean(),
    LearningHistory.find({ userId })
      .populate('algorithmId', 'title slug category')
      .sort({ updatedAt: -1 })
      .limit(10)
      .lean(),
  ]);

  const completedCount = progressList.filter((p) => p.completionStatus === 'completed').length;
  const inProgressCount = progressList.filter((p) => p.completionStatus === 'in_progress').length;

  // Aggregate progress by category for analytics chart
  const categoryMap = new Map();
  for (const p of progressList) {
    const cat = p.algorithmId?.category;
    if (!cat) continue;
    const entry = categoryMap.get(cat) || { category: cat, explored: 0, completed: 0 };
    entry.explored += 1;
    if (p.completionStatus === 'completed') entry.completed += 1;
    categoryMap.set(cat, entry);
  }

  res.status(200).json(
    new ApiResponse(
      200,
      {
        stats: {
          currentStreak: req.user.streak?.current || 0,
          longestStreak: req.user.streak?.longest || 0,
          completedCount,
          inProgressCount,
          bookmarksCount: bookmarks.length,
        },
        recentlyExplored: progressList.slice(0, 8),
        bookmarks,
        history,
        categoryAnalytics: Array.from(categoryMap.values()),
      },
      'Dashboard data fetched successfully.'
    )
  );
});

export const recordProgress = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { slug, progressPercentage = 25, completionStatus, stepsViewed = 1, timeSpent = 0 } =
    req.body;

  if (!slug) {
    throw new ApiError(400, 'Algorithm slug is required.');
  }

  const algorithm = await Algorithm.findOne({ slug });
  if (!algorithm) {
    throw new ApiError(404, `Algorithm '${slug}' not found.`);
  }

  const pct = Math.max(0, Math.min(100, Number(progressPercentage) || 0));
  const existing = await UserProgress.findOne({ userId, algorithmId: algorithm._id });

  const resolvedStatus =
    completionStatus ||
    (pct >= 100 || existing?.completionStatus === 'completed' ? 'completed' : 'in_progress');
  const resolvedPct =
    resolvedStatus === 'completed' ? 100 : Math.max(existing?.progressPercentage || 0, pct);

  const progress = await UserProgress.findOneAndUpdate(
    { userId, algorithmId: algorithm._id },
    {
      completionStatus: resolvedStatus,
      progressPercentage: resolvedPct,
      lastVisitedAt: new Date(),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  await LearningHistory.create({
    userId,
    algorithmId: algorithm._id,
    stepsViewed: Math.max(0, Number(stepsViewed) || 0),
    timeSpent: Math.max(0, Number(timeSpent) || 0),
    completedAt: resolvedStatus === 'completed' ? new Date() : null,
  });

  const user = await User.findById(userId);
  if (user && updateStreak(user)) {
    await user.save();
  }

  res.status(200).json(new ApiResponse(200, { progress, streak: user?.streak }, 'Progress recorded.'));
});

export const addBookmark = asyncHandler(async (req, res) => {
  const algorithm = await Algorithm.findOne({ slug: req.params.slug });
  if (!algorithm) {
    throw new ApiError(404, `Algorithm '${req.params.slug}' not found.`);
  }

  const bookmark = await Bookmark.findOneAndUpdate(
    { userId: req.user._id, algorithmId: algorithm._id },
    { userId: req.user._id, algorithmId: algorithm._id },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(201).json(new ApiResponse(201, bookmark, 'Algorithm bookmarked.'));
});

export const removeBookmark = asyncHandler(async (req, res) => {
  const algorithm = await Algorithm.findOne({ slug: req.params.slug });
  if (!algorithm) {
    throw new ApiError(404, `Algorithm '${req.params.slug}' not found.`);
  }

  await Bookmark.deleteOne({ userId: req.user._id, algorithmId: algorithm._id });
  res.status(200).json(new ApiResponse(200, null, 'Bookmark removed.'));
});
