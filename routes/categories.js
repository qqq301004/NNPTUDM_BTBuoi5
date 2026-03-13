var express = require('express');
var router = express.Router();
let { data } = require('../utils/data')

// GET all categories, with optional name query
router.get('/', function (req, res) {
  let nameQ = req.query.name ? req.query.name.toLowerCase() : '';
  let result = data.filter(cat => cat.name.toLowerCase().includes(nameQ));
  res.send(result);
});

// GET category by ID
router.get('/:id', function (req, res) {
  let id = parseInt(req.params.id);
  let result = data.find(cat => cat.id === id);
  if (result) res.send(result);
  else res.status(404).send({ message: 'ID NOT FOUND' });
});

// GET category by slug
router.get('/slug/:slug', function (req, res) {
  let slug = req.params.slug;
  let result = data.find(cat => cat.slug === slug);
  if (result) res.send(result);
  else res.status(404).send({ message: 'SLUG NOT FOUND' });
});

// CREATE category
router.post('/', function (req, res) {
  let { name, slug, image } = req.body;
  let newId = data.length ? Math.max(...data.map(c => c.id)) + 1 : 1;
  let newCat = {
    id: newId,
    name,
    slug,
    image,
    creationAt: new Date(),
    updatedAt: new Date()
  };
  data.push(newCat);
  res.status(201).send(newCat);
});

// EDIT category
router.put('/:id', function (req, res) {
  let id = parseInt(req.params.id);
  let cat = data.find(c => c.id === id);
  if (!cat) return res.status(404).send({ message: 'ID NOT FOUND' });
  let { name, slug, image } = req.body;
  if (name) cat.name = name;
  if (slug) cat.slug = slug;
  if (image) cat.image = image;
  cat.updatedAt = new Date();
  res.send(cat);
});

// DELETE category
router.delete('/:id', function (req, res) {
  let id = parseInt(req.params.id);
  let idx = data.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).send({ message: 'ID NOT FOUND' });
  let deleted = data.splice(idx, 1)[0];
  res.send(deleted);
});

// GET products by category id
router.get('/:id/products', function (req, res) {
  // This assumes you have a products array somewhere, adjust as needed
  let categoryId = parseInt(req.params.id);
  let { products } = require('../utils/products'); // You need to create this file/array
  let result = products.filter(p => p.categoryId === categoryId);
  res.send(result);
});

module.exports = router;
