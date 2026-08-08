var express = require('express');
var path = require('path');
var logger = require('morgan');
var cookieParser = require('cookie-parser');
var bodyParser = require('body-parser');
const cors = require("cors");

require('dotenv').config({ path: path.resolve(__dirname, '.env') });

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var upload = require('./routes/upload');

var registration = require('./src/routes/registration.route');
var profile = require('./src/routes/profile.route');
var user = require('./src/routes/user.route');
var payment = require('./src/routes/payment.route');
var pPayment = require('./src/routes/phonepe.payment.route');

var app = express();
app.use(cors());


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// uncomment after placing your favicon in /public
//app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')));
app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));
app.use('/public', express.static(__dirname + "/public"));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/upload', upload);

app.use('/registration', registration);
app.use('/profile', profile);
app.use('/user', user);
app.use('/payment', payment);
app.use('/payment', pPayment);

//app.use(bodyParser.json());
//app.use(bodyParser.urlencoded({ extended: true }));

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  var err = new Error('Not Found');
  err.status = 404;
  next(err);
});


// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
