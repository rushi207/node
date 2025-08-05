const express = require('express');
const compression = require('compression');
const bodyParser = require('body-parser');
const app = express();
require('dotenv').config();


const userRoutes = require('./routes/user.route');
const departmentRoutes = require('./routes/department.route');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(compression());
app.use(express.json());
app.use('/api', departmentRoutes);
app.use('/api/roles', require('./routes/role.routes'));




app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', '*');
    res.setHeader('Access-Control-Allow-Headers', '*');
    next();
})
app.use(express.static('public'));

app.use('/api/departments', departmentRoutes);
app.use('/api/users', userRoutes);


module.exports = app;
