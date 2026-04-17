# Node.js CRUD Application

A simple CRUD (Create, Read, Update, Delete) application built with Node.js, Express.js, and MongoDB using Mongoose for data modeling.

## Features

- Create, read, update, and delete student records
- MongoDB database integration
- Input validation (unique names, required fields, positive fees)
- RESTful API endpoints
- Error handling with custom messages

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Language**: JavaScript (ES Modules)

## Prerequisites

Before running this application, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local installation or MongoDB Atlas)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## Installation

1. **Clone the repository** (or download the project files):
   ```bash
   git clone <repository-url>
   cd node_crud
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up MongoDB**:
   - For local MongoDB: Make sure MongoDB is running on `localhost:27017`
   - For MongoDB Atlas: Create a cluster and get your connection string

4. **Environment Variables** (optional):
   - Create a `.env` file in the root directory
   - Add your MongoDB connection string:
     ```
     DATABASE_URL=mongodb://localhost:27017/crud
     ```
     Or for Atlas:
     ```
     DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/crud
     ```

## Running the Application

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **The server will start on port 3000**:
   - Local: `http://localhost:3000`
   - You should see: "Server is running on port 3000"
   - Database connection message: "MongoDB connected successfully"

## API Endpoints

The API provides the following endpoints for managing student records:

### Base URL
```
http://localhost:3000
```

### 1. Get All Students
- **Method**: GET
- **Endpoint**: `/`
- **Description**: Retrieve all student records
- **Response**: Array of student objects

### 2. Create a New Student
- **Method**: POST
- **Endpoint**: `/create`
- **Description**: Create a new student record
- **Request Body** (JSON):
  ```json
  {
    "name": "John Doe",
    "age": 20,
    "city": "New York",
    "fees": 1500.50
  }
  ```
- **Response**: Created student object
- **Validation**:
  - `name`: Required, unique string
  - `age`: Required number
  - `city`: Required string
  - `fees`: Required positive number (Decimal128)

### 3. Update a Student
- **Method**: PUT
- **Endpoint**: `/update/:id`
- **Description**: Update an existing student by ID
- **Request Body**: Same as create (only include fields to update)
- **Response**: Updated student object

### 4. Delete a Student
- **Method**: DELETE
- **Endpoint**: `/delete/:id`
- **Description**: Delete a student by ID
- **Response**: Success message

## API Response Examples

### Successful Create
```json
{
  "message": "User created successfully",
  "user": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "age": 20,
    "city": "New York",
    "fees": 1500.5,
    "__v": 0
  }
}
```

### Error Response (Duplicate Name)
```json
{
  "error": "Name must be unique"
}
```

### Error Response (Invalid Fees)
```json
{
  "error": "Student validation failed: fees: Fees must be a positive number"
}
```

## Testing the API

You can test the API using tools like:

- **Postman**: Import the endpoints and test requests
- **curl**: Command line testing
- **Thunder Client**: VS Code extension

Example curl command for creating a student:
```bash
curl -X POST http://localhost:3000/create \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Smith","age":22,"city":"Los Angeles","fees":2000.00}'
```

## Project Structure

```
node_crud/
├── Controllers/
│   └── crudController.js    # API logic for CRUD operations
├── DB/
│   └── connectdb.js         # MongoDB connection setup
├── Models/
│   └── crudSchemas.js       # Mongoose schema for Student model
├── routes/
│   └── routes.js            # Express routes definition
├── app.js                   # Main application file
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## Error Handling

The application includes comprehensive error handling:

- Database connection errors
- Validation errors (required fields, unique constraints, custom validations)
- Custom error messages for better user experience
- Proper HTTP status codes (200, 201, 400, 500)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

If you encounter any issues or have questions:

1. Check the MongoDB connection
2. Verify all dependencies are installed
3. Check the console for error messages
4. Ensure the server is running on port 3000

For more help, please check the code comments or create an issue in the repository.