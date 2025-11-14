# mini-film-auth

This is my **Lab 4.1 coursework project**, where I built a small REST API using Express and Mongoose, with full user authentication (register + login using bcrypt and JWT). It follows the MiniFilm verification/authentication tutorial but I rebuilt everything myself to properly understand how the backend pieces fit together.

------

## 🎯 What I Built

A small but secure REST API that includes:

- An **Express server** connected to MongoDB with Mongoose
- **Film CRUD operations** stored in the `DBFilms.ColFilms` collection
- **User authentication** with:
  - Registration (hashed passwords)
  - Login (returns a JWT token)
- **Input validation** for all user data
- **Protected routes** that require JWT tokens
- A server that **only starts if the database connects successfully**

------

## 🤔 Why I Built It

Mainly to properly understand backend fundamentals not just “make it work”, but actually understand:

- How authentication flows work
- Why we hash passwords
- How JWT tokens protect routes
- How Express + Mongoose fit together
- And how to structure a Node project cleanly

It also gave me a good foundation for future backend work and projects.

------

## ⚡ How the App Works

### Startup Flow

The app won’t run until MongoDB is connected:

```
await mongoose.connect(process.env.DB_CONNECTOR)
```

If anything fails, the server exits early instead of running half-broken.

It also shuts down safely by closing the server and database connection.

------

### Authentication Logic

Registration includes:

- validating inputs (Joi)
- checking if the user already exists
- hashing the password

```
const salt = await bcrypt.genSalt(5)
const hashedPassword = await bcrypt.hash(req.body.password, salt)
```

Login checks:

- email exists
- password matches
- then generates a token

```
const token = jwt.sign({_id:user._id}, process.env.TOKEN_SECRET)
```

You need this token to access the film routes.

------

### Input Validation

A simple example from the Joi schema:

```
username: joi.string().min(3).max(256).required()
```

This stops invalid input before it reaches the database.

------

## 📁 Structure

```
mini-film-auth/
├── app.js
├── models/
├── routes/
├── validations/
├── middleware/
└── .env
```

Everything is separated into layers so it’s easy to understand and maintain.

------

## 🔧 Setup

Add a `.env` file:

```
DB_CONNECTOR=your_mongodb_url
TOKEN_SECRET=your_long_random_key
```

Then:

```
npm install
npx nodemon app.js
```

Server runs on **localhost:3000**.

------

## 🚀 API Endpoints

### Authentication

- `POST /api/user/register`
- `POST /api/user/login`

### Films (protected)

- `GET /api/film`
- `POST /api/film`

Add your JWT token in the `auth-token` header.

------

## 📝 What I Learned

- How to structure a backend properly
- Differences between validation, authentication, and authorisation
- How JWT actually works
- Why you never store plain passwords
- How to use MongoDB Atlas with Mongoose
- How to make the server fail safely instead of crashing randomly