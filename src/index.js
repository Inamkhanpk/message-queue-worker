import express from "express";
import { Queue } from "bullmq";
import { addUserToCourseQuery } from "./utils/course.js";


import 'dotenv/config';



const app = express();
const PORT = process.env.BACKEND_PORT ?? 8000;
console.log("process.ev",process.env.HOST);
const emailQueue = new Queue("email-queue", {
   connection : {
    url: process.env.URL

}
     
});

app.get("/", (req, res) => {
  return res.json({ status: "success", message: "Hello from Express Server" });
});

app.post("/add-user-to-course", async (req, res) => {
  console.log("Adding user to course");
  // Critical
  await addUserToCourseQuery();

  await emailQueue.add(`${Date.now()}`, {
    from: "inam@gmail.com",
    to: "student@gmail.com",
    subject: "Congrats on enrolling in Twitter Course",
    body: "Dear Student, You have been enrolled to Twitter Clone Course.",
  });

  return res.json({ status: "success", data: { message: "Enrolled Success" } });
});

app.listen(PORT, () => console.log(`Express Server Started on PORT:${PORT}`));