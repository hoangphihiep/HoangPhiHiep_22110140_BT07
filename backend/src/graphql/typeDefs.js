export const typeDefs = `#graphql
  # Product Type
  type Product {
    id: ID!
    name: String!
    description: String
    price: Float!
    image: String
    stock: Int!
    category: String
    createdAt: String
    updatedAt: String
  }

  # Cart Item Type
  type CartItem {
    id: ID!
    product: Product!
    quantity: Int!
    price: Float!
    selected: Boolean!
  }

  # Cart Type
  type Cart {
    id: ID!
    userId: String!
    items: [CartItem!]!
    totalAmount: Float!
    selectedTotal: Float!
    createdAt: String
    updatedAt: String
  }

  # Input Types
  input AddToCartInput {
    userId: String!
    productId: ID!
    quantity: Int!
  }

  input UpdateCartItemInput {
    userId: String!
    itemId: ID!
    quantity: Int
    selected: Boolean
  }

  input RemoveFromCartInput {
    userId: String!
    itemId: ID!
  }

  input SelectItemsInput {
    userId: String!
    itemIds: [ID!]!
    selected: Boolean!
  }

  # Query Type
  type Query {
    # Get cart by user ID
    getCart(userId: String!): Cart

    # Get all products (for testing)
    getProducts: [Product!]!
    
    # Get single product
    getProduct(id: ID!): Product
  }

  # Mutation Type
  type Mutation {
    # Add product to cart
    addToCart(input: AddToCartInput!): Cart!

    # Update cart item (quantity or selection)
    updateCartItem(input: UpdateCartItemInput!): Cart!

    # Remove item from cart
    removeFromCart(input: RemoveFromCartInput!): Cart!

    # Select/Deselect multiple items for checkout
    selectItems(input: SelectItemsInput!): Cart!

    # Clear entire cart
    clearCart(userId: String!): Cart!

    # Create product (for testing)
    createProduct(name: String!, description: String, price: Float!, image: String, stock: Int!, category: String): Product!
  }
`;
