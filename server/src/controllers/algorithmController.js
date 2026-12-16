import Algorithm from '../models/Algorithm.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listAlgorithms = asyncHandler(async (req, res) => {
  const {
    search = '',
    category = '',
    difficulty = '',
    dataStructure = '',
    page = 1,
    limit = 24,
  } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;
  if (dataStructure) filter.dataStructure = new RegExp(dataStructure, 'i');
  if (search) {
    filter.$or = [
      { title: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
      { category: new RegExp(search, 'i') },
    ];
  }

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 24));
  const skip = (pageNum - 1) * limitNum;

  const [algorithms, total] = await Promise.all([
    Algorithm.find(filter)
      .sort({ popularity: -1, title: 1 })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Algorithm.countDocuments(filter),
  ]);

  res.status(200).json(
    new ApiResponse(200, algorithms, 'Algorithms fetched successfully.', {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    })
  );
});

export const getAlgorithmCategories = asyncHandler(async (req, res) => {
  const categories = await Algorithm.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        implementedCount: {
          $sum: { $cond: ['$isImplemented', 1, 0] },
        },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.status(200).json(
    new ApiResponse(
      200,
      categories.map((c) => ({
        category: c._id,
        count: c.count,
        implementedCount: c.implementedCount,
      })),
      'Categories fetched successfully.'
    )
  );
});

export const getAlgorithmBySlug = asyncHandler(async (req, res) => {
  const algorithm = await Algorithm.findOne({ slug: req.params.slug }).lean();
  if (!algorithm) {
    throw new ApiError(404, `Algorithm '${req.params.slug}' not found.`);
  }
  res.status(200).json(new ApiResponse(200, algorithm, 'Algorithm fetched successfully.'));
});
