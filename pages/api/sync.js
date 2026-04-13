import Pusher from "pusher";

const pusher = new Pusher({
  appId: "2140510",
  key: "2d0c5b72f2e77c61cef2",
  secret: "55bd279802542899adc6",
  cluster: "ap2",
  useTLS: true,
});

export default async function handler(req, res) {
  const { question, answer, isLive } = req.body;

  // We "trigger" an event called 'new-data' on the 'interview-channel'
  await pusher.trigger("interview-channel", "new-data", {
    question,
    answer,
    isLive, // to distinguish between real-time hearing and final answers
  });

  res.status(200).json({ message: "Pushed" });
}