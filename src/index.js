// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();



import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";


let d = new Date();
d.setHours(18);
let hours = d.getHours();


let greet = "";
let message = "";
let emoji = "";

let headingObj = {};
let cardObj = {};


if (hours >= 1 && hours < 12) {
    greet = "Good Morning!";
    message = "Start your day with a fresh mind and positive energy.";
    emoji = "🌅";

    headingObj = {
        color: "#81c835"
    };

    cardObj = {
        backgroundColor: "#ebba7d",
        border: "1px solid #fed7aa",
        color: "#030303"
    };
}
else if (hours >= 12 && hours < 17) {
    greet = "Good Afternoon!";
    message = "Keep going! Your hard work will bring great results.";
    emoji = "☀️";

    headingObj = {
        color: "#059669"
    };

    cardObj = {
        backgroundColor: "#ecfdf5",
        border: "1px solid #a7f3d0",
        color: "#111418"
    };
}
else {
    greet = "Good Evening!";
    message = "Relax, recharge and be proud of what you achieved today.";
    emoji = "🌙";

    headingObj = {
        color: "#0a090e"
    };

    cardObj = {
        backgroundColor: "#d86161",
        border: "1px solid #111013",
        color: "black"
        
    };
}


let currentDate = d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

let currentTime = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
});


ReactDOM.createRoot(document.getElementById("root")).render(
    <div className="dashboard">

        <header className="header">
            <h2>My Day</h2>
        </header>

        <main className="main-content">

            <div className="greeting-card" style={cardObj}>

                <div className="emoji">{emoji}</div>

                <h1 style={headingObj}>{greet}</h1>

                <p className="message">{message}</p>

                <div className="date-time">
                    <div className="info-box">
                        <span>📅 Current Date</span>
                        <h3>{currentDate}</h3>
                    </div>

                    <div className="info-box">
                        <span>⏰ Current Time</span>
                        <h3>{currentTime}</h3>
                    </div>
                </div>

                <p className="footer-message">
                    Make today count. Every moment is an opportunity!
                </p>

            </div>

        </main>

        <footer className="footer">
            Designed with ❤️ using React
        </footer>

    </div>
);
