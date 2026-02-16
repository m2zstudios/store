import { Product } from '../models/Product.js';
import { Review } from '../models/Review.js';

const buildFilter = (query) => {
  const filter = {};
  if (query.category) filter.category = query.category;
  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
  }
  return filter;
};

export const getProducts = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 12);
  const skip = (page - 1) * limit;
  const sortMap = {
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
    newest: { createdAt: -1 }
  };
  const sort = sortMap[req.query.sort] || { createdAt: -1 };

  const filter = buildFilter(req.query);
  const [products, count] = await Promise.all([
    Product.find(filter).populate('category', 'name slug').sort(sort).skip(skip).limit(limit),
    Product.countDocuments(filter)
  ]);

  res.json({
    items: products,
    pagination: { page, limit, total: count, pages: Math.ceil(count / limit) }
  });
};

export const getFeaturedProducts = async (req, res) => {
  const items = await Product.find({ featured: true }).limit(8).populate('category', 'name slug');
  res.json(items);
};

export const getTrendingProducts = async (req, res) => {
  const items = await Product.find({ trending: true }).limit(8).populate('category', 'name slug');
  res.json(items);
};

export const getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug }).populate('category', 'name slug');
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const reviews = await Review.find({ product: product._id }).populate('user', 'name').sort({ createdAt: -1 });
  const related = await Product.find({
    category: product.category._id,
    _id: { $ne: product._id }
  }).limit(4);

  res.json({ product, reviews, related });
};

export const createProduct = async (req, res) => {
  const payload = { ...req.body };
  if (req.files?.length) payload.images = req.files.map((f) => `/uploads/${f.filename}`);
  const product = await Product.create(payload);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const payload = { ...req.body };
  if (req.files?.length) payload.images = req.files.map((f) => `/uploads/${f.filename}`);
  const product = await Product.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
};

export const createReview = async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  await Review.findOneAndUpdate(
    { user: req.user._id, product: product._id },
    { rating, comment },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const stats = await Review.aggregate([
    { $match: { product: product._id } },
    { $group: { _id: '$product', average: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);

  product.ratingAverage = stats[0]?.average || 0;
  product.ratingCount = stats[0]?.count || 0;
  await product.save();

  res.status(201).json({ message: 'Review saved' });
};
