import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

export const resolvers = {
  Query: {
    // Get cart by user ID
    getCart: async (_, { userId }) => {
      try {
        let cart = await Cart.findOne({ userId }).populate('items.product');
        
        // Create new cart if doesn't exist
        if (!cart) {
          cart = await Cart.create({ userId, items: [] });
        }
        
        return cart;
      } catch (error) {
        throw new Error(`Error fetching cart: ${error.message}`);
      }
    },

    // Get all products
    getProducts: async () => {
      try {
        return await Product.find({});
      } catch (error) {
        throw new Error(`Error fetching products: ${error.message}`);
      }
    },

    // Get single product
    getProduct: async (_, { id }) => {
      try {
        const product = await Product.findById(id);
        if (!product) {
          throw new Error('Product not found');
        }
        return product;
      } catch (error) {
        throw new Error(`Error fetching product: ${error.message}`);
      }
    }
  },

  Mutation: {
    // Add product to cart
    addToCart: async (_, { input }) => {
      const { userId, productId, quantity } = input;

      try {
        console.log('🔍 addToCart input:', { userId, productId, quantity });
        
        // Find product
        const product = await Product.findById(productId);
        console.log('📦 Product found:', product);
        
        if (!product) {
          throw new Error('Product not found');
        }

        // Check stock
        if (product.stock < quantity) {
          throw new Error(`Not enough stock. Available: ${product.stock}`);
        }

        // Find or create cart
        let cart = await Cart.findOne({ userId });
        console.log('🛒 Cart found:', cart);
        
        if (!cart) {
          cart = new Cart({ userId, items: [] });
          console.log('🆕 Created new cart');
        }

        // Check if product already in cart
        const existingItemIndex = cart.items.findIndex(
          item => item.product.toString() === productId
        );

        if (existingItemIndex > -1) {
          console.log('📝 Updating existing item');
          // Update quantity
          cart.items[existingItemIndex].quantity += quantity;
          // Update price in case product price changed
          cart.items[existingItemIndex].price = product.price;
        } else {
          console.log('➕ Adding new item to cart');
          // Add new item
          cart.items.push({
            product: productId,
            quantity: quantity,
            price: Number(product.price),
            selected: true
          });
        }

        console.log('💾 Saving cart...');
        await cart.save();
        console.log('✅ Cart saved successfully');
        
        await cart.populate('items.product');
        console.log('✅ Cart populated');
        
        return cart;
      } catch (error) {
        console.error('❌ Error in addToCart:', error);
        throw new Error(`Error adding to cart: ${error.message}`);
      }
    },

    // Update cart item
    updateCartItem: async (_, { input }) => {
      const { userId, itemId, quantity, selected } = input;

      try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
          throw new Error('Cart not found');
        }

        const item = cart.items.id(itemId);
        if (!item) {
          throw new Error('Item not found in cart');
        }

        // Update fields if provided
        if (quantity !== undefined) {
          if (quantity <= 0) {
            throw new Error('Quantity must be greater than 0');
          }
          item.quantity = quantity;
        }

        if (selected !== undefined) {
          item.selected = selected;
        }

        await cart.save();
        await cart.populate('items.product');
        
        return cart;
      } catch (error) {
        throw new Error(`Error updating cart item: ${error.message}`);
      }
    },

    // Remove item from cart
    removeFromCart: async (_, { input }) => {
      const { userId, itemId } = input;

      try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
          throw new Error('Cart not found');
        }

        // Remove item using MongoDB pull
        cart.items = cart.items.filter(item => item._id.toString() !== itemId);

        await cart.save();
        await cart.populate('items.product');
        
        return cart;
      } catch (error) {
        throw new Error(`Error removing from cart: ${error.message}`);
      }
    },

    // Select/Deselect multiple items
    selectItems: async (_, { input }) => {
      const { userId, itemIds, selected } = input;

      try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
          throw new Error('Cart not found');
        }

        // Update selected status for specified items
        itemIds.forEach(itemId => {
          const item = cart.items.id(itemId);
          if (item) {
            item.selected = selected;
          }
        });

        await cart.save();
        await cart.populate('items.product');
        
        return cart;
      } catch (error) {
        throw new Error(`Error selecting items: ${error.message}`);
      }
    },

    // Clear entire cart
    clearCart: async (_, { userId }) => {
      try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
          throw new Error('Cart not found');
        }

        cart.items = [];
        await cart.save();
        
        return cart;
      } catch (error) {
        throw new Error(`Error clearing cart: ${error.message}`);
      }
    },

    // Create product (for testing)
    createProduct: async (_, { name, description, price, image, stock, category }) => {
      try {
        const product = await Product.create({
          name,
          description,
          price,
          image: image || '',
          stock,
          category
        });
        return product;
      } catch (error) {
        throw new Error(`Error creating product: ${error.message}`);
      }
    }
  },

  // Field resolvers
  Cart: {
    id: (parent) => parent._id.toString(),
  },

  CartItem: {
    id: (parent) => parent._id.toString(),
  },

  Product: {
    id: (parent) => parent._id.toString(),
  }
};
