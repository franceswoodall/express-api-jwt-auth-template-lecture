const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const logger = require('morgan');
const testJwtRouter = require('./controllers/test-jwt'); 
const authRouter = require('./controllers/auth'); 
const userRouter = require('./controllers/users'); 

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(cors());
app.use(express.json());
app.use(logger('dev'));

// Routes go here
app.use('/auth', authRouter); 
app.use('/users', userRouter); 
app.use('/test-jwt', testJwtRouter); 

app.listen(3000, () => {
  console.log('The express app is ready!');
});

// authentication vs authorisation 
// token authentication - uses tokens or unique identifier strings - allows a server to determine who the user is when they make an authenticated request
// our focus is JSON Web Tokens (JWT) - uses JSON formatted token which is signed with a secret key 

// a JWT consists of 3 parts
// all encoded and all URL safe. 
// 1 - header - metadata about the type of token and algorithims used to secure the contents. 
// 2 - payload - contains the claims, the info about the user or the system that has created that token. I.e. user id, token expiration time. 
// 3 - signature - this can be used to ensure the token hasn't been altered after it was issued and it's coming from the source it was claiming to come from.
// the three parts are separated by a dot. header.payload.signature. 
// you can use an encoded and a decoded debugger where you can paste a token in and break down what's happening. 

// flow with JWT --> 
// token is generated 
// 1- a user will submit their credentials to the server (they login)
// 2- server will verify credentials 
// 3- if that is valid, (username & pw), a JWT token will be generated
// JWT token is created with a JSON payload - includes user details - this also sometimes contains roles/permissions
// 4- after creation of token we encrypt with a secret key (only known to the server)
// 5- we issue the token (after authentication is successful) the encrypted token is returned to the client 
// 6- store the token - can be used again securely in the future 

// using the token for future requests to the server
// include token for future requests - i.e. to access protected resources - include the stored token in the HTTP headers
// extract and decrypt the token - the server extracts the jwt from the headers + decrypts 
// verify the payload 
// grant access
