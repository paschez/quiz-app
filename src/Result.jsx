import "./App.css";

function Result({usersAnswer, questionBank, restartQuiz}) {
console.log(usersAnswer, questionBank);

function getScore() {
    let finalScore = 0
    usersAnswer.forEach((answer, index) => {
        if(answer === questionBank[index].answer) {
            finalScore++;
        }
    });

    return finalScore
}
const score = getScore()


    return (
        <div className="container">
            <h2>Quiz Completed!</h2>
            <p className="question">Your Score: {score}/{questionBank.length}</p>
            <button className="restart-btn" onClick={restartQuiz}>Restart Quiz</button>
        </div>
    )

}export default Result