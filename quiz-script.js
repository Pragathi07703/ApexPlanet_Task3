class QuizApp {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.timer = null;
        this.timeLeft = 30;
        
        this.questions = [
            {
                question: "What does 'DOM' stand for in JavaScript?",
                options: [
                    "Document Object Model",
                    "Data Object Management",
                    "Dynamic Object Method",
                    "Document Oriented Model"
                ],
                correct: 0
            },
            {
                question: "Which method is used to add an element to the end of an array?",
                options: [
                    "append()",
                    "push()",
                    "add()",
                    "insert()"
                ],
                correct: 1
            },
            {
                question: "What is the correct way to declare a variable in JavaScript?",
                options: [
                    "var myVar;",
                    "variable myVar;",
                    "v myVar;",
                    "declare myVar;"
                ],
                correct: 0
            },
            {
                question: "Which operator is used to compare both value and type?",
                options: [
                    "==",
                    "=",
                    "===",
                    "!="
                ],
                correct: 2
            },
            {
                question: "What will 'typeof null' return in JavaScript?",
                options: [
                    "null",
                    "undefined",
                    "object",
                    "boolean"
                ],
                correct: 2
            },
            {
                question: "Which method is used to remove the last element from an array?",
                options: [
                    "removeLast()",
                    "pop()",
                    "delete()",
                    "splice()"
                ],
                correct: 1
            },
            {
                question: "What does 'NaN' stand for?",
                options: [
                    "Not a Null",
                    "Not a Number",
                    "New and Natural",
                    "None and Nothing"
                ],
                correct: 1
            },
            {
                question: "Which event occurs when the user clicks on an HTML element?",
                options: [
                    "onchange",
                    "onclick",
                    "onmouseclick",
                    "onmouseover"
                ],
                correct: 1
            },
            {
                question: "How do you create a function in JavaScript?",
                options: [
                    "function = myFunction() {}",
                    "create myFunction() {}",
                    "function myFunction() {}",
                    "def myFunction() {}"
                ],
                correct: 2
            },
            {
                question: "Which method converts JSON string to JavaScript object?",
                options: [
                    "JSON.stringify()",
                    "JSON.parse()",
                    "JSON.convert()",
                    "JSON.object()"
                ],
                correct: 1
            }
        ];
        
        this.initElements();
        this.initEventListeners();
        this.initWeatherApp();
    }
    
    initElements() {
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultScreen = document.getElementById('result-screen');
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.questionCounter = document.getElementById('question-counter');
        this.progress = document.getElementById('progress');
        this.timerDisplay = document.getElementById('timer');
        this.finalScore = document.getElementById('final-score');
        this.resultDetails = document.getElementById('result-details');
    }
    
    initEventListeners() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.prevBtn.addEventListener('click', () => this.prevQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
    }
    
    startQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.showScreen('quiz');
        this.displayQuestion();
        this.startTimer();
    }
    
    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        this.questionText.textContent = question.question;
        
        // Update progress
        const progressPercent = ((this.currentQuestion + 1) / this.questions.length) * 100;
        this.progress.style.width = progressPercent + '%';
        this.questionCounter.textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
        
        // Display options
        this.optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => this.selectOption(index));
            this.optionsContainer.appendChild(optionElement);
        });
        
        // Update button states
        this.prevBtn.disabled = this.currentQuestion === 0;
        this.nextBtn.disabled = this.userAnswers[this.currentQuestion] === undefined;
        
        // Highlight previously selected answer
        if (this.userAnswers[this.currentQuestion] !== undefined) {
            this.highlightOption(this.userAnswers[this.currentQuestion]);
        }
        
        // Reset timer
        this.timeLeft = 30;
        this.updateTimer();
    }
    
    selectOption(index) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
        
        // Highlight selected option
        this.highlightOption(index);
        
        // Store answer
        this.userAnswers[this.currentQuestion] = index;
        this.nextBtn.disabled = false;
    }
    
    highlightOption(index) {
        const options = document.querySelectorAll('.option');
        options[index].classList.add('selected');
    }
    
    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }
    
    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayQuestion();
        }
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimer();
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }
    
    updateTimer() {
        this.timerDisplay.textContent = this.timeLeft;
        this.timerDisplay.style.color = this.timeLeft <= 10 ? '#dc3545' : '#28a745';
    }
    
    timeUp() {
        // Auto-select first option if no answer selected
        if (this.userAnswers[this.currentQuestion] === undefined) {
            this.userAnswers[this.currentQuestion] = -1; // Mark as unanswered
        }
        
        if (this.currentQuestion < this.questions.length - 1) {
            this.nextQuestion();
        } else {
            this.finishQuiz();
        }
    }
    
    finishQuiz() {
        clearInterval(this.timer);
        this.calculateScore();
        this.showResults();
        this.showScreen('result');
    }
    
    calculateScore() {
        this.score = 0;
        this.userAnswers.forEach((answer, index) => {
            if (answer === this.questions[index].correct) {
                this.score += 10;
            }
        });
    }
    
    showResults() {
        this.finalScore.textContent = this.score;
        
        let detailsHTML = '<h3>Review Your Answers:</h3>';
        this.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const correctAnswer = question.correct;
            const isCorrect = userAnswer === correctAnswer;
            
            detailsHTML += `
                <div class="result-item ${isCorrect ? 'correct' : 'wrong'}">
                    <strong>Q${index + 1}: ${question.question}</strong><br>
                    <span style="color: ${isCorrect ? '#28a745' : '#dc3545'}">
                        Your answer: ${userAnswer === -1 ? 'Not answered' : question.options[userAnswer] || 'Not answered'}
                    </span><br>
                    <span style="color: #28a745">
                        Correct answer: ${question.options[correctAnswer]}
                    </span>
                </div>
            `;
        });
        
        this.resultDetails.innerHTML = detailsHTML;
    }
    
    restartQuiz() {
        this.showScreen('start');
        clearInterval(this.timer);
    }
    
    showScreen(screenName) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        switch(screenName) {
            case 'start':
                this.startScreen.classList.add('active');
                break;
            case 'quiz':
                this.quizScreen.classList.add('active');
                break;
            case 'result':
                this.resultScreen.classList.add('active');
                break;
        }
    }
    
    // Weather App Integration
    initWeatherApp() {
        const cityInput = document.getElementById('city-input');
        const getWeatherBtn = document.getElementById('get-weather');
        const weatherInfo = document.getElementById('weather-info');
        
        getWeatherBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                this.getWeather(city);
            }
        });
        
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = cityInput.value.trim();
                if (city) {
                    this.getWeather(city);
                }
            }
        });
    }
    
    async getWeather(city) {
        const weatherInfo = document.getElementById('weather-info');
        weatherInfo.innerHTML = '<p>Loading weather data...</p>';
        weatherInfo.classList.remove('hidden');
        
        try {
            // Using OpenWeatherMap API (you'll need to get a free API key)
            // For demo purposes, we'll simulate weather data
            const weatherData = this.simulateWeatherData(city);
            this.displayWeather(weatherData);
        } catch (error) {
            weatherInfo.innerHTML = '<p style="color: #dc3545;">Error fetching weather data. Please try again.</p>';
        }
    }
    
    simulateWeatherData(city) {
        // Simulated weather data for demonstration
        const conditions = ['Clear', 'Cloudy', 'Rainy', 'Sunny'];
        const temps = [15, 20, 25, 30, 35];
        const humidity = [30, 40, 50, 60, 70];
        const windSpeed = [5, 10, 15, 20];
        
        return {
            city: city,
            temperature: temps[Math.floor(Math.random() * temps.length)],
            condition: conditions[Math.floor(Math.random() * conditions.length)],
            humidity: humidity[Math.floor(Math.random() * humidity.length)],
            windSpeed: windSpeed[Math.floor(Math.random() * windSpeed.length)],
            icon: '🌤️'
        };
    }
    
    displayWeather(data) {
        const weatherInfo = document.getElementById('weather-info');
        weatherInfo.innerHTML = `
            <h3>${data.city}</h3>
            <div class="weather-main">
                <div class="weather-icon">${data.icon}</div>
                <div>
                    <div class="weather-temp">${data.temperature}°C</div>
                    <div>${data.condition}</div>
                </div>
            </div>
            <div class="weather-details">
                <div class="weather-detail">
                    <strong>Humidity</strong>
                    <div>${data.humidity}%</div>
                </div>
                <div class="weather-detail">
                    <strong>Wind Speed</strong>
                    <div>${data.windSpeed} km/h</div>
                </div>
            </div>
        `;
    }
}

// Initialize the quiz app
const quizApp = new QuizApp();