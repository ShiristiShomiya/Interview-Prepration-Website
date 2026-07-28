import "./Quiz.css";

function Quiz() {
  return (
    <div className="quiz">

      <div className="container">

        <div className="quiz-heading">
          <h1>HTML Quiz</h1>
          <p>Test your HTML knowledge with simple MCQs.</p>
        </div>

        <div className="quiz-card">

          <h2>1. What does HTML stand for?</h2>

          <div className="options">

            <button>Hyper Text Markup Language</button>

            <button>High Text Machine Language</button>

            <button>Hyper Tool Markup Language</button>

            <button>Home Text Markup Language</button>

          </div>

          <button className="next-btn">
            Next Question →
          </button>

        </div>

      </div>

    </div>
  );
}

export default Quiz;