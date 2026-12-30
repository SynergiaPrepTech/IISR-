/** The course list that the site's server reads during tests. Browser requests are answered in the tests. */
import { createServer } from "node:http";
const data = [{ id: "c1", title: "Research Methods", fee: 1500 }];
createServer((request, response) => {
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify({ success: true, message: "Success", data }));
}).listen(4010);
