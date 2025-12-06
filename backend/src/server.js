import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { typeDefs } from './graphql/typeDefs.js';
import { resolvers } from './graphql/resolvers.js';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 8080;

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_DB_URL || 'mongodb://localhost:27017/shopping_cart');
        console.log('✅ MongoDB Connected');
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

// Initialize Apollo Server
const startServer = async () => {
    // Connect to database
    await connectDB();

    // Create Apollo Server
    const server = new ApolloServer({
        typeDefs,
        resolvers,
        csrfPrevention: false, // Disable CSRF for development
        formatError: (error) => {
            console.error('GraphQL Error:', error);
            return {
                message: error.message,
                locations: error.locations,
                path: error.path,
            };
        },
    });

    // Start standalone server
    const { url } = await startStandaloneServer(server, {
        listen: { port: PORT },
        context: async ({ req }) => {
            // You can add authentication context here
            return {
                user: req.headers.authorization || null
            };
        },
    });

    console.log(`🚀 Server running at ${url}`);
    console.log(`📊 GraphQL endpoint available`);
};

// Start the server
startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
