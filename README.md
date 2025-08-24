# AI SaaS Backend Server

A powerful Node.js backend server for an AI-powered SaaS application that provides various AI services including content generation, image processing, PDF analysis, and more.

## 🚀 Features

- **Content Generation**: Generate articles, blog titles, and code snippets
- **Image Processing**: AI-powered background removal and object removal
- **PDF Analysis**: Resume review and PDF summarization
- **User Management**: User creation tracking and community features
- **Authentication**: Secure authentication using Clerk
- **Cloud Storage**: Image storage and processing via Cloudinary
- **Database**: PostgreSQL database with Neon

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: Clerk
- **AI Services**: Google Gemini AI
- **Image Processing**: Cloudinary, ClipDrop API
- **Database**: PostgreSQL (Neon)
- **File Upload**: Multer
- **PDF Processing**: pdf-parse

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- PostgreSQL database (Neon account)
- Clerk account for authentication
- Cloudinary account for image processing
- Google Gemini AI API key
- ClipDrop API key

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the root directory with the following variables:
   
   ```env
   # Google Gemini AI
   GEMINI_API_KEY=your_gemini_api_key
   
   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   
   # Database
   DATABASE_URL=your_postgresql_connection_string
   
   # Clerk Authentication
   CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   
   # ClipDrop API
   CLIPDROP_API_KEY=your_clipdrop_api_key
   
   # Server Configuration
   PORT=3000
   ```

4. **Start the server**
   
   For development:
   ```bash
   npm run server
   ```
   
   For production:
   ```bash
   npm start
   ```

## 📁 Project Structure

```
server/
├── configs/
│   ├── cloudinary.js      # Cloudinary configuration
│   ├── db.js             # Database configuration
│   └── multer.js         # File upload configuration
├── controllers/
│   ├── aiController.js   # AI service controllers
│   └── userController.js # User management controllers
├── middlewares/
│   └── auth.js          # Authentication middleware
├── routes/
│   ├── aiRoutes.js      # AI service routes
│   └── userRoutes.js    # User management routes
├── services/
│   └── gemini.js        # Gemini AI service
├── .env                 # Environment variables
├── server.js           # Main server file
└── package.json        # Project dependencies
```

## 🔗 API Endpoints

### AI Services (`/api/ai`)

| Method | Endpoint | Description | Body/Params |
|--------|----------|-------------|-------------|
| POST | `/generate-article` | Generate AI article | `{ topic, keywords }` |
| POST | `/generate-blog-title` | Generate blog titles | `{ topic, keywords }` |
| POST | `/generate-code` | Generate code snippets | `{ description, language }` |
| POST | `/generate-image` | Generate AI images | `{ prompt, style }` |
| POST | `/remove-image-background` | Remove image background | File upload |
| POST | `/remove-image-object` | Remove objects from image | File upload |
| POST | `/resume-review` | Review resume | File upload (PDF) |
| POST | `/pdf-summary` | Summarize PDF content | File upload (PDF) |

### User Management (`/api/user`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/get-user-creations` | Get user's creations |
| GET | `/get-published-creations` | Get published community creations |
| POST | `/toggle-like-creation` | Like/unlike a creation |

## 🔐 Authentication

This application uses **Clerk** for authentication. All API endpoints require authentication except the root endpoint (`/`).

The authentication flow:
1. Client authenticates with Clerk
2. Clerk provides JWT token
3. Server validates token using Clerk middleware
4. Protected routes accessible with valid token

## 🗄️ Database

The application uses **PostgreSQL** hosted on **Neon** cloud platform. The database stores:
- User creations and metadata
- Community posts and interactions
- User preferences and settings

## 📤 File Upload

File uploads are handled using **Multer** middleware with the following supported formats:
- **Images**: JPG, PNG, GIF (for background/object removal)
- **PDFs**: For resume review and document summarization

## 🤖 AI Services Integration

### Google Gemini AI
- Content generation (articles, titles, code)
- Text analysis and summarization
- PDF content extraction and analysis

### Cloudinary
- Image storage and optimization
- Image transformation and processing

### ClipDrop API
- Advanced background removal
- Object removal from images

## 🔒 Security Features

- **CORS Configuration**: Restricted to frontend origin
- **Authentication Middleware**: Protects all sensitive endpoints
- **Input Validation**: Validates file types and sizes
- **Environment Variables**: Sensitive data stored securely

## 🚀 Deployment

### Environment Setup
1. Set up production database (Neon PostgreSQL)
2. Configure environment variables on hosting platform
3. Set up Cloudinary for image processing
4. Configure Clerk for authentication

### Recommended Platforms
- **Vercel**: For easy deployment with automatic HTTPS
- **Railway**: For database and backend hosting
- **Heroku**: Traditional platform-as-a-service option

## 📊 Performance Considerations

- **File Size Limits**: Configured in Multer for optimal performance
- **CORS Optimization**: Restricted to specific origins
- **Error Handling**: Comprehensive error responses
- **Rate Limiting**: Consider implementing for production use

## 🧪 Testing

To test the API endpoints:

1. **Start the server**
   ```bash
   npm run server
   ```

2. **Test basic connection**
   ```bash
   curl http://localhost:3000
   ```

3. **Use API testing tools**
   - Postman
   - Insomnia
   - VS Code REST Client

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Check the documentation
- Review error logs
- Ensure all environment variables are properly set
- Verify API keys and database connections

## 🔄 Version History

- **v1.0.0**: Initial release with core AI features
- Comprehensive authentication system
- Multiple AI service integrations
- File upload and processing capabilities