import { useState } from "react";
import "./App.css";
import Result from "./Result";

function Quiz() {

  // const [optionSelected, setOptionSelected] = useState("None")

  const questionBank = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Paris", "London", "Rome"],
      answer: "Paris"
    },
    {
      question: "What is the largest planet in our solar system?",
      options: ["Earth", "Jupiter", "Saturn", "Uranus"],
      answer: "Jupiter"
    },
    {
      question: "How many legs does a spider have?",
      options: ["6", "8", "10", "12"],
      answer: "8"
    },
    {
      question: "What gas do plants absorb from the air that helps them breathe?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      answer: "Carbon Dioxide"
    },
    {
      question: "Which continent is Egypt located in?",
      options: ["Asia", "Africa", "Europe", "South America"],
      answer: "Africa"
    },
    {
      question: "Which ocean is the largest in the world?",
      options: ["Pacific", "Atlantic", "Indian", "Arctic"],
      answer: "Pacific"
    },
    {
      question: " If John has a cake with 8 pieces and he gives away 4, how many pieces of cake are left?",
      options: ["4", "5", "6", "7"],
      answer: "4"
    },
    {
      question: "What is the smallest country in the world by land area?",
      options: ["Vatican City", "Monaco", "San Marino", "Liechtenstein"],
      answer: "Vatican City"
    },
    {
      question: "How many bones are in the adult human body?",
      options: ["206", "207", "208", "209"],
      answer: "206"
    },
    {
      question: "Which popular food product is known for never going bad?",
      options: ["Honey", "Cheese", "Bread", "Milk"],
      answer: "Honey"
    },
  ];

  const initialAnswer = [null, null, null]
  const [usersAnswer, setUsersAnswers] = useState(initialAnswer)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const selectedAnswers = usersAnswer[currentQuestion]
  const [isQuizFinished, setIsQuizFinished] = useState(false)
  // let optionSelected = "none"
function handleSelectOption(option) {
  const newUsersAnswer = [...usersAnswer];
  newUsersAnswer[currentQuestion] = option;
  setUsersAnswers(newUsersAnswer);
  
}
function goToNext() {
  if (currentQuestion === questionBank.length - 1) {
    setIsQuizFinished(true)
  } else {
     setCurrentQuestion(currentQuestion +1)
  }
 
}
function goToPrev() {
  if (currentQuestion > 0) {
     setCurrentQuestion(currentQuestion -1)
  }
 
}
function restartQuiz() {
    // Implementation for restarting the quiz
    setUsersAnswers(initialAnswer);
    setCurrentQuestion(0);
    setIsQuizFinished(false);
}


if (isQuizFinished) {
  return <Result usersAnswer={usersAnswer} questionBank={questionBank} restartQuiz={restartQuiz}/>
}


  return <div className="container">
    <h1>Quiz App</h1>
    <h2>Question {currentQuestion +1}</h2>
    <p className="question">{questionBank[currentQuestion].question}</p>
    {questionBank[currentQuestion].options.map((option) => (
      <button className={"option-btn" + (selectedAnswers === option ? " selected" : "")} onClick={() => handleSelectOption(option)}>{option}</button>
    ))}
    {/* <p className="selected-para">Option Selected: {optionSelected}</p> */}
    <div className="nav-btn">
      <button onClick={goToPrev} disabled={currentQuestion === 0}>Previous</button>
      <button onClick={goToNext} disabled={!selectedAnswers}>
        {currentQuestion === questionBank.length - 1 ? "Submit" : "Next"}
        </button>
    </div>
  </div>;
}

export default Quiz;
