# AK API - GraphQL API with MongoDB

A GraphQL API built with Apollo Server, TypeScript, and MongoDB for managing personal information.

## Features

- **GraphQL API** with Apollo Server
- **TypeScript** support
- **MongoDB** integration with Mongoose
- **Personal Information Management** (AboutMe model)

## Tech Stack

- Node.js
- TypeScript
- Apollo Server (GraphQL)
- MongoDB with Mongoose
- Express

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/AndersKoo/ak_api.git
cd ak_api
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file with your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
```

4. Start the development server:
```bash
npm run dev
```

The GraphQL Playground will be available at `http://localhost:5000`

## API Endpoints

### Queries
- `getAboutMe(id: ID!)` - Get a specific AboutMe entry
- `getAllAboutMe` - Get all AboutMe entries

### Mutations
- `createAboutMe` - Create a new AboutMe entry
- `updateAboutMe` - Update an existing AboutMe entry
- `deleteAboutMe` - Delete an AboutMe entry

## Project Structure

```
ak_api/
├── models/          # Mongoose models
├── graphql/         # GraphQL typeDefs and resolvers
├── types/           # TypeScript type definitions
├── index.ts         # Main server file
├── package.json     # Dependencies and scripts
└── tsconfig.json    # TypeScript configuration
```

## Development

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

## License

MIT

## Author

[Anders Koo Furulund](https://github.com/AndersKoo)
