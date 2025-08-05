const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { asyncHandler } = require("./utils/asyncHandler");
const { ApiError } = require("./utils/ApiError");
const { ApiResponse } = require("./utils/ApiResponse");
const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.use(cors());

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const helloWorld = async (req, res) => {
  // await sleep(2000);
  throw new ApiError({ code: 500, message: "Something went wrong" });
  res.status(201).json(
    new ApiResponse({
      code: 200,
      data: "Hello world",
      message: "Api called successfully",
    })
  );
};

app.get("/", asyncHandler(helloWorld));

app.get("/stream", (req, res) => {
  // 1. Set SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders(); // Important to send headers immediately

  // 2. Simulate streaming data
  const textToStream =
    "This is a demonstration of how to stream text from a backend API to a React frontend, creating a real-time typing effect similar to modern AI chatbots.";
  const words = textToStream.split(" ");
  let wordIndex = 0;

  const intervalId = setInterval(() => {
    if (wordIndex < words.length) {
      const chunk = words[wordIndex];
      // 3. Format the chunk as an SSE message: "data: {your_data}\n\n"
      res.write(`data: ${JSON.stringify({ text: chunk + " " })}\n\n`);
      wordIndex++;
    } else {
      // 4. Signal the end of the stream
      // res.write("data: [DONE]\n\n");
      clearInterval(intervalId);
      res.end(); // Close the connection
    }
  }, 100); // Send a new word every 100ms

  // Clean up if the client closes the connection
  req.on("close", () => {
    clearInterval(intervalId);
    res.end();
  });
});

//Always put this error middleware after all routes and middleware
//Express only uses the error middleware if it's registered after all routes and middleware
app.use((err, req, res, next) => {
  console.log("RRRRR", err);
  res.status(500).json(err);
});

app.listen(9000, () => {
  console.log("Server is started");
});
