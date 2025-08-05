const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Mars"
  },
  {
    question: "Who wrote the play 'Romeo and Juliet'?",
    options: ["William Shakespeare", "Charles Dickens", "Leo Tolstoy", "Mark Twain"],
    answer: "William Shakespeare"
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["O2", "H2O", "CO2", "HO"],
    answer: "H2O"
  },
  {
    question: "Which language is primarily spoken in Brazil?",
    options: ["Spanish", "Portuguese", "French", "English"],
    answer: "Portuguese"
  },
  {
    question: "What is the currency of Japan?",
    options: ["Won", "Yuan", "Rupee", "Yen"],
    answer: "Yen"
  },
  {
    question: "Which organ pumps blood through the body?",
    options: ["Brain", "Liver", "Heart", "Lungs"],
    answer: "Heart"
  },
  {
    question: "Which continent is the Sahara Desert located in?",
    options: ["Asia", "Africa", "Australia", "South America"],
    answer: "Africa"
  },
  {
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    answer: "7"
  },
  {
    question: "In what year did the Titanic sink?",
    options: ["1912", "1920", "1898", "1918"],
    answer: "1912"
  }
];

app.get('/api/questions', (req, res) => {
  res.json(quizQuestions);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
