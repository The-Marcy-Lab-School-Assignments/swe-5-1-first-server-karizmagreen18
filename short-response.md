# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:

--- When a server is listening it means that localhost:"portnumber" in the terminal on a specific imported file is idly waiting for an incoming request.

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

--- The req method also know a request is responsible for the incoming data from the request such as the URL, method, headers, and body.

The res method also known as response is used to return the response body back to the client and set headers.

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:
routing is when you determine what to do with a request based on the URL or method, you can use it by inspecting req.url and req.method and branching with if/else. when you call res.end your ending the conversation thus return is transfering that response to the client or the code will still run.