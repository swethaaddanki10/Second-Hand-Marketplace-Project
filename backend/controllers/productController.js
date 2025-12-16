const Product = require('../models/productModel');

const productController = {
        createProduct: async (req, res) => {
          try {
            // Validate required fields
            if (!req.body.name || !req.body.price || !req.body.phone) {
              return res.status(400).json({ 
                message: 'Name, price and phone are required' 
              });
            }
      
            // Process files
            if (!req.files || req.files.length === 0) {
              return res.status(400).json({ 
                message: 'Please upload at least one image' 
              });
            }
      
            const images = req.files.map(file => `http://localhost:5000/uploads/${file.filename}`);
      
            // Create product
            const productId = await Product.create({
              name: req.body.name,
              description: req.body.description || '',
              price: req.body.price,
              phone: req.body.phone,
              images,
              sellerId: req.user.userId,
              category: req.body.category || 'general'
            });
      
            res.status(201).json({
              success: true,
              message: 'Product listed successfully',
              product: {
                id: productId,
                name: req.body.name,
                price: req.body.price,
                images
              }
            });
      
          } catch (error) {
            console.error('Product creation error:', error);
            res.status(500).json({ 
              success: false,
              message: 'Error creating product',
              error: error.message 
            });
          }
        },
        // ... other methods

  getAllProducts: async (req, res) => {
    try {
      const products = await Product.getAll();
      res.json(products);
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ message: 'Error fetching products' });
    }
  },

  getProductDetails: async (req, res) => {
    try {
      const product = await Product.getById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ message: 'Error fetching product' });
    }
  },
  async getUserListings(req, res) {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM products WHERE seller_id = ?',
            [req.user.userId]
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching listings' });
    }
},
async verifyProduct(req, res) {
    try {
        if (req.user.role !== 'agent') {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const { status } = req.body;
        await pool.execute(
            `UPDATE products 
             SET verified = ?, 
                 verification_status = ? 
             WHERE id = ?`,
            [status === 'approved', status, req.params.id]
        );
        
        res.json({ 
            message: `Product ${status} successfully`,
            status: status
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error verifying product' });
    }
},


async getVerificationRequests(req, res) {
    try {
        // Only agents can access
        if (req.user.role !== 'agent') {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const [rows] = await pool.execute(
            'SELECT * FROM products WHERE verified = FALSE'
        );
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching verification requests' });
    }
},

async updateProductStatus(req, res) {
    try {
        const { status } = req.body;
        await pool.execute(
            'UPDATE products SET status = ? WHERE id = ? AND seller_id = ?',
            [status, req.params.id, req.user.userId]
        );
        res.json({ message: 'Product status updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating product status' });
    }
},

async verifyProduct(req, res) {
    try {
        // Only agents can verify
        if (req.user.role !== 'agent') {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        await pool.execute(
            'UPDATE products SET verified = TRUE WHERE id = ?',
            [req.params.id]
        );
        res.json({ message: 'Product verified successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error verifying product' });
    }
},

// When buyer requests verification
async requestVerification(req, res) {
    try {
        await pool.execute(
            'INSERT INTO verification_requests (product_id, requested_by) VALUES (?, ?)',
            [req.params.productId, req.user.userId]
        );
        res.json({ message: 'Verification requested successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error requesting verification' });
    }
},

// Get pending verifications for agents
async getPendingVerifications(req, res) {
    try {
        const [rows] = await pool.execute(`
            SELECT vr., p. 
            FROM verification_requests vr
            JOIN products p ON vr.product_id = p.id
            WHERE vr.status = 'pending'
        `);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching verifications' });
    }
}
};

module.exports = productController;