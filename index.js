//https://www.freecodecamp.org/news/the-express-handbook/
const express = require('express');

const app = express();
// initializing the pug template
//app.set('view engine', 'pug');

//serving static assets  / images / css /more
//app.use(express.static('public'))
// If you have an index.html file in public/, that will be served

// initializing the meddleware and setting 
const cookieParser = require('cookie-parser');
app.use(cookieParser());

// initializing the express validator
const {check, validator} = require('express-validator')

// dealing with forms
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('learn to let go my gee....');
});


app.post('/',(req, res)=>{
    res.sendStatus(200);// same as res.status(200).send('ok')
});

app.get('/about', (req, res) => {
    res.render('about')
});

// validating data input in your express endpoints
//app.post('/form', (req, res)=>{
//    const name  = req.body.name
//    const email = req.body.email
//    const age   = req.body.age
// });
// BUT How do you perform server-side validation on those results to make sure that:
//name is a string of at least 3 characters?
//email is a real email?
//age is a number, between 0 and 110?

app.post('/form', [
    check('name').isLength({ min: 3 }),
    check('email').isEmail(),
    check('age').isNumeric()
  ], (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() })
    }
  
    const name  = req.body.name
    const email = req.body.email
    const age   = req.body.age
  });



  
// sending a file to the client
//The Response.download() method allows you to send a file
//app.get('/', (req, res) => res.download('./file.pdf'))
app.listen(3000,()=>console.log('listening on Port 3000'));

