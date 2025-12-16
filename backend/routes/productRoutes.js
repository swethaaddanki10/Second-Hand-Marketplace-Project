  const express = require('express');
  const router = express.Router();
  const productController = require('../controllers/productController');
  const upload = require('../config/multer');
  const authMiddleware = require('../middleware/authMiddleware');

  // Make sure productController methods exist
  console.log(productController); // Add this to debug

  // Seller routes
  router.post('/', 
    authMiddleware, 
    upload.array('images', 5), 
    productController.createProduct
  );

  // Public routes
  router.get('/', productController.getAllProducts);
  router.get('/:id', productController.getProductDetails);
  // Authenticated routes
  router.get('/my-listings', authMiddleware, productController.getUserListings);
  // Mark product as sold
  router.patch('/:id/status', authMiddleware, productController.updateProductStatus);




  // Get verification requests
  router.get('/verification-requests', authMiddleware, productController.getVerificationRequests);
  router.post('/:id/verify', authMiddleware, productController.verifyProduct);


  module.exports = router;