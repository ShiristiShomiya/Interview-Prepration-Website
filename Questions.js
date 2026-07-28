import "./Questions.css";

function Questions() {
  return (
    <div className="questions">

      <div className="container">

        <div className="question-heading">

          <h1>Interview Questions</h1>

          <p>
            Practice the most frequently asked interview questions.
          </p>

        </div>

        <div className="topic-buttons">

          <button>HTML</button>
          <button>CSS</button>
          <button>JavaScript</button>
          <button>React</button>
          <button>Node.js</button>

        </div>

        <div className="question-list">

          <div className="question-card">
            <h3>1. What is HTML?</h3>
          </div>

          <div className="question-card">
            <h3>2. What is Semantic HTML?</h3>
          </div>

          <div className="question-card">
            <h3>3. Difference between id and class?</h3>
          </div>

          <div className="question-card">
            <h3>4. What are Meta Tags?</h3>
          </div>

          <div className="question-card">
            <h3>5. Difference between div and span?</h3>
          </div>

          <div className="question-card">
            <h3>6. Explain Forms in HTML.</h3>
          </div>

        </div>

        <div className="question-bottom">

          <h2>Ready for More Practice?</h2>

          <button>Start Quiz</button>

        </div>

      </div>

    </div>
  );
}

export default Questions;