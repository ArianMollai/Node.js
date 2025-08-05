const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Wellcome to my home page");
  }
  if (req.url === "/about") {
    res.end("This is a short about page");
  }
  res.end(`
    <h1>OOOPS</h1>
    <p>we seem cant find the page tou are looking for</p>
    <a href='/'>Home page</a>`);
});
server.listen(5000);
