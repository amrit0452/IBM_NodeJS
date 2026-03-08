const express = require('express')
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());

app.use(express.static('public'));


// app.get('/', (req, res) => {
//     res.json({message : 'Hello, World! How are you'})
// });

// Array to store new user (registration)
const users = [];

// REGISTER
app.post('/register',(req,res)=>{

const {name,email,password} = req.body;

users.push({name,email,password});

res.json({message:"Registration successful"});
});




let currentUser = null;  // store email of logged-in user

// LOGIN
app.post('/login', (req,res)=>{
    const {email,password} = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if(user){
        currentUser = email;   // store logged-in user
        res.json({message:"Login successful", name : user.name});
    }
    else{
        res.status(401).json({message:"Invalid credentials"});
    }
});



// FORGOT PASSWORD
app.post('/forgot-password',(req,res)=>{

const {email} = req.body;

const user = users.find(u => u.email == email);

if(user){
res.json({message:"Password reset link sent to email"});
}
else{
res.json({message:"Email not registered"});
}

});

// PROFILE
app.get('/profile',(req,res)=>{

if(users.length > 0){
res.json(users[0]);
}
else{
res.json({message:"No user found"});
}

});

// CONTACT
app.post('/contact',(req,res)=>{

const {email,message} = req.body;

console.log("Contact Message:", email, message);

res.json({message:"Message received successfully"});
});


app.get('/info', (req, res) =>{
    const qp = req.query;
    const name = qp.name || 'Unknown';
    const role = qp.role || 'Unknown';
    res.json({name: name, role: role});
})

app.post('/data',(req, res) => {
    const body = req.body;
    const name = body.name || 'Unknown';
    const role = body.role || 'Unknown';
    res.json({ message: 'Data received successfully!', name: name, role: role})
});

// app.post('/login' , (req, res) => {
//     const body = req.body;
//     const username = body.username;
//     const pass = body.password;

//     if(username == 'admin' && pass == 'password'){
//         res.json({message: " logged in successfully !!!!"});
//     } else{
//         res.status(401).json({message: "Invalid credentials."});
//     }
// })


const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
