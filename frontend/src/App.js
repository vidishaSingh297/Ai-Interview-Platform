import React, { useState, useEffect } from "react";

function App() {

  const questions = [
    "Tell me about yourself",
    "What are your career goals?",
    "Why should we hire you?",
    "What are your strengths?",
    "What are your weaknesses?",
    "Where do you see yourself in 5 years?",
    "Why do you want this job?"
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submittedAnswer, setSubmittedAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [totalScore, setTotalScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

const startRecording = () => {
  const recognition = new window.webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setAnswer(transcript);
  };

  recognition.start();
};
  useEffect(() => {
  if (timeLeft === 0) {
    handleNextQuestion();
  }

  const timer = setTimeout(() => {
    setTimeLeft(timeLeft - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [timeLeft]);

 const handleSubmit = async () => {
  try {
    const response = await fetch("http://localhost:5000/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ answer }),
    });

    const data = await response.json();

    setSubmittedAnswer(data.yourAnswer);
    setFeedback(data.feedback);
    setTotalScore(prev => prev + data.score);

  } catch (error) {
    console.error("Error:", error);
  }
};

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setAnswer("");
      setSubmittedAnswer("");
      setFeedback("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>AI Interview Preparation</h1>
      <h3>Total Score: {totalScore}</h3>

      <h2>{questions[currentQuestionIndex]}</h2>

      <textarea
rows="5"
cols="50"
value={answer}
onChange={(e) => setAnswer(e.target.value)}
placeholder="Type your answer here..."
/>

<br/><br/>

<button onClick={startRecording}>🎤 Speak Answer</button>

<br/><br/>

<button onClick={handleSubmit}>Submit Answer</button>

<br/><br/>

<button onClick={handleSubmit}>Submit Answer</button>
      {submittedAnswer && (
        <div>
          <h3>Your Submitted Answer:</h3>
          <h2>{questions[currentQuestionIndex]}</h2>
          <h3>Time Left: {timeLeft}s</h3>
          <p>{submittedAnswer}</p>
        </div>
      )}

      {feedback && (
        <div>
          <h3>AI Feedback:</h3>
          <p>{feedback}</p>
        </div>
      )}

      <br />

      <button onClick={handleNextQuestion}>
        Next Question
      </button>

    </div>
  );
}

export default App;