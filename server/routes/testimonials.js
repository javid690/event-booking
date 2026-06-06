const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Great Features",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed bibendum venenatis neque eget tristique.",
      name: "Brittney Barton",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      date: "02/15/2020",
    },
    {
      id: 2,
      title: "Awesome Support!",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed bibendum venenatis neque eget tristique.",
      name: "Alex McQueen",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      date: "02/15/2020",
    },
    {
      id: 3,
      title: "Unique Features!",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed bibendum venenatis neque eget tristique.",
      name: "John Doe",
      image: "https://randomuser.me/api/portraits/men/55.jpg",
      rating: 5,
      date: "02/15/2020",
    },
  ]);
});

module.exports = router;
