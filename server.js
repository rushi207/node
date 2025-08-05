const app = require("./app");
const debug = require("debug")("node-angular");
const http = require("http");
const mongoose = require('mongoose');



const normalizePort = val => {
  var port = parseInt(val, 10);

  if (isNaN(port)) {
    // named pipe
    return val;
  }

  if (port >= 0) {
    // port number
    return port;
  }

  return false;
};

const onError = error => {
  if (error.syscall !== "listen") {
    throw error;
  }
  const bind = typeof port === "string" ? "pipe " + port : "port " + port;
  switch (error.code) {
    case "EACCES":
      console.error(bind + " requires elevated privileges");
      process.exit(1);
      break;
    case "EADDRINUSE":
      console.error(bind + " is already in use");
      process.exit(1);
      break;
    default:
      throw error;
  }
};

const onListening = () => {
  const addr = server.address();
  const bind = typeof port === "string" ? "pipe " + port : "port " + port;
  debug("Listening on " + bind);
};

const port = 3001;
app.set("port", port);

console.log(port)
const server = http.createServer(app);
server.on("error", onError);
server.on("listening", onListening);

const seedInitialData = async () => {


}


mongoose.connect(`mongodb://127.0.0.1:27017/Node-Demo`, { useNewUrlParser: true}).then(async () => {
  server.listen(port, '0.0.0.0');
  console.log('connected to db');


  await seedInitialData();





  console.log('server listening to ' + port);
}).catch(err => {
  console.log(err);
});



