// Quiz questions database
const quizData = {
    general: {
        easy: [
            { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
            { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What color is the sky on a clear day?", options: ["Green", "Blue", "Red", "Yellow"], correct: 1 },
            { question: "How many days are in a week?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], correct: 1 },
            { question: "Which animal is known as the King of the Jungle?", options: ["Tiger", "Lion", "Elephant", "Bear"], correct: 1 },
            { question: "How many hours are in a day?", options: ["12", "24", "36", "48"], correct: 1 },
            { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
            { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], correct: 1 },
            { question: "What is the opposite of hot?", options: ["Warm", "Cool", "Cold", "Freezing"], correct: 2 }
        ],
        medium: [
            { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Monet"], correct: 2 },
            { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2 },
            { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
            { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
            { question: "How many bones are in the human body?", options: ["186", "206", "226", "246"], correct: 1 },
            { question: "What is the largest planet in our solar system?", options: ["Saturn", "Jupiter", "Neptune", "Uranus"], correct: 1 },
            { question: "Who wrote Romeo and Juliet?", options: ["Dickens", "Shakespeare", "Austen", "Hemingway"], correct: 1 },
            { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"], correct: 0 },
            { question: "Which country has the largest population?", options: ["India", "USA", "China", "Indonesia"], correct: 2 },
            { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correct: 2 }
        ],
        hard: [
            { question: "What is the Planck constant approximately?", options: ["6.626×10⁻³⁴ J·s", "3.14×10⁻³⁴ J·s", "9.81×10⁻³⁴ J·s", "1.602×10⁻³⁴ J·s"], correct: 0 },
            { question: "Who developed the theory of general relativity?", options: ["Newton", "Einstein", "Hawking", "Bohr"], correct: 1 },
            { question: "What is the rarest blood type?", options: ["O-", "AB-", "B-", "A-"], correct: 1 },
            { question: "In which year was the first iPhone released?", options: ["2005", "2006", "2007", "2008"], correct: 2 },
            { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1 },
            { question: "How many elements are in the periodic table?", options: ["108", "118", "128", "138"], correct: 1 },
            { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 },
            { question: "Who was the first person to walk on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"], correct: 1 },
            { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], correct: 2 },
            { question: "What year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correct: 2 }
        ]
    },
    science: {
        easy: [
            { question: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
            { question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
            { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], correct: 1 },
            { question: "What is H2O commonly known as?", options: ["Salt", "Sugar", "Water", "Air"], correct: 2 },
            { question: "What force keeps us on the ground?", options: ["Magnetism", "Gravity", "Friction", "Pressure"], correct: 1 },
            { question: "What is the center of an atom called?", options: ["Electron", "Proton", "Nucleus", "Neutron"], correct: 2 },
            { question: "What is the largest organ in the human body?", options: ["Heart", "Brain", "Liver", "Skin"], correct: 3 },
            { question: "What is the boiling point of water?", options: ["50°C", "75°C", "100°C", "125°C"], correct: 2 },
            { question: "What is the closest star to Earth?", options: ["Proxima Centauri", "Sirius", "The Sun", "Alpha Centauri"], correct: 2 },
            { question: "How many teeth does an adult human have?", options: ["28", "30", "32", "34"], correct: 2 }
        ],
        medium: [
            { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], correct: 2 },
            { question: "What is the speed of sound in air?", options: ["243 m/s", "343 m/s", "443 m/s", "543 m/s"], correct: 1 },
            { question: "What is the chemical formula for table salt?", options: ["NaCl", "KCl", "CaCl2", "MgCl2"], correct: 0 },
            { question: "How long does it take light from the Sun to reach Earth?", options: ["8 seconds", "8 minutes", "8 hours", "8 days"], correct: 1 },
            { question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correct: 2 },
            { question: "What is the pH of pure water?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What type of bond involves sharing electrons?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correct: 1 },
            { question: "What is the smallest unit of life?", options: ["Atom", "Molecule", "Cell", "Organ"], correct: 2 },
            { question: "What is the study of earthquakes called?", options: ["Meteorology", "Seismology", "Geology", "Volcanology"], correct: 1 },
            { question: "How many chromosomes do humans have?", options: ["23", "46", "48", "92"], correct: 1 }
        ],
        hard: [
            { question: "What is the half-life of Carbon-14?", options: ["5,730 years", "10,000 years", "50,000 years", "100,000 years"], correct: 0 },
            { question: "What is Avogadro's number?", options: ["6.022×10²³", "3.14×10²³", "9.81×10²³", "1.602×10²³"], correct: 0 },
            { question: "What particle has no electric charge?", options: ["Proton", "Electron", "Neutron", "Positron"], correct: 2 },
            { question: "What is the most electronegative element?", options: ["Oxygen", "Fluorine", "Chlorine", "Nitrogen"], correct: 1 },
            { question: "What is the Heisenberg Uncertainty Principle about?", options: ["Energy", "Position & Momentum", "Time", "Mass"], correct: 1 },
            { question: "What is the first element on the periodic table?", options: ["Helium", "Hydrogen", "Lithium", "Carbon"], correct: 1 },
            { question: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Fermentation", "Digestion"], correct: 1 },
            { question: "What is the unit of electrical resistance?", options: ["Volt", "Ampere", "Ohm", "Watt"], correct: 2 },
            { question: "What is the largest bone in the human body?", options: ["Tibia", "Femur", "Humerus", "Fibula"], correct: 1 },
            { question: "What is the study of fungi called?", options: ["Botany", "Zoology", "Mycology", "Microbiology"], correct: 2 }
        ]
    },
    history: {
        easy: [
            { question: "Who was the first President of the United States?", options: ["Jefferson", "Washington", "Lincoln", "Adams"], correct: 1 },
            { question: "In which year did Columbus discover America?", options: ["1492", "1500", "1520", "1550"], correct: 0 },
            { question: "What ancient wonder is located in Egypt?", options: ["Colosseum", "Pyramids", "Taj Mahal", "Great Wall"], correct: 1 },
            { question: "Who was known as the Iron Lady?", options: ["Queen Elizabeth", "Margaret Thatcher", "Indira Gandhi", "Angela Merkel"], correct: 1 },
            { question: "What year did World War I begin?", options: ["1912", "1914", "1916", "1918"], correct: 1 },
            { question: "Who invented the telephone?", options: ["Edison", "Tesla", "Bell", "Marconi"], correct: 2 },
            { question: "What was the name of the ship that sank in 1912?", options: ["Lusitania", "Titanic", "Britannic", "Olympic"], correct: 1 },
            { question: "Who was the first man in space?", options: ["Armstrong", "Aldrin", "Gagarin", "Glenn"], correct: 2 },
            { question: "What empire was ruled by Julius Caesar?", options: ["Greek", "Roman", "Persian", "Ottoman"], correct: 1 },
            { question: "In which city was John F. Kennedy assassinated?", options: ["New York", "Washington", "Dallas", "Chicago"], correct: 2 }
        ],
        medium: [
            { question: "Who wrote the Declaration of Independence?", options: ["Washington", "Franklin", "Jefferson", "Adams"], correct: 2 },
            { question: "What year did the French Revolution begin?", options: ["1789", "1799", "1809", "1819"], correct: 0 },
            { question: "Who was the longest-reigning British monarch before Elizabeth II?", options: ["Victoria", "George III", "Edward VII", "Henry VIII"], correct: 0 },
            { question: "What was the name of the first atomic bomb?", options: ["Fat Man", "Little Boy", "Trinity", "Gadget"], correct: 1 },
            { question: "Who was the first female Prime Minister of the UK?", options: ["May", "Thatcher", "Blair", "Brown"], correct: 1 },
            { question: "What year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correct: 2 },
            { question: "Who discovered penicillin?", options: ["Pasteur", "Fleming", "Curie", "Koch"], correct: 1 },
            { question: "What was the capital of the Byzantine Empire?", options: ["Rome", "Athens", "Constantinople", "Alexandria"], correct: 2 },
            { question: "Who was the first Emperor of China?", options: ["Qin Shi Huang", "Han Wudi", "Tang Taizong", "Kublai Khan"], correct: 0 },
            { question: "What year did India gain independence?", options: ["1945", "1946", "1947", "1948"], correct: 2 }
        ],
        hard: [
            { question: "What treaty ended World War I?", options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Vienna", "Treaty of Ghent"], correct: 1 },
            { question: "Who was the last Tsar of Russia?", options: ["Nicholas I", "Alexander III", "Nicholas II", "Peter III"], correct: 2 },
            { question: "What year was the Magna Carta signed?", options: ["1215", "1315", "1415", "1515"], correct: 0 },
            { question: "Who led the Mongol Empire at its peak?", options: ["Genghis Khan", "Kublai Khan", "Ogedei Khan", "Timur"], correct: 1 },
            { question: "What was the code name for D-Day?", options: ["Operation Barbarossa", "Operation Overlord", "Operation Market Garden", "Operation Torch"], correct: 1 },
            { question: "Who was the first Holy Roman Emperor?", options: ["Otto I", "Charlemagne", "Frederick I", "Charles V"], correct: 1 },
            { question: "What year did the Ottoman Empire fall?", options: ["1918", "1920", "1922", "1924"], correct: 2 },
            { question: "Who wrote 'The Prince'?", options: ["Dante", "Machiavelli", "Petrarch", "Boccaccio"], correct: 1 },
            { question: "What was the first capital of the United States?", options: ["Boston", "Philadelphia", "New York", "Washington"], correct: 2 },
            { question: "Who was the first woman to win a Nobel Prize?", options: ["Marie Curie", "Mother Teresa", "Jane Addams", "Bertha von Suttner"], correct: 0 }
        ]
    },
    geography: {
        easy: [
            { question: "What is the largest country by area?", options: ["Canada", "China", "USA", "Russia"], correct: 3 },
            { question: "What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correct: 2 },
            { question: "Which continent is the Sahara Desert located in?", options: ["Asia", "Africa", "Australia", "South America"], correct: 1 },
            { question: "What is the smallest continent?", options: ["Europe", "Antarctica", "Australia", "South America"], correct: 2 },
            { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
            { question: "What is the capital of Italy?", options: ["Milan", "Venice", "Rome", "Florence"], correct: 2 },
            { question: "How many countries are in Africa?", options: ["44", "54", "64", "74"], correct: 1 },
            { question: "What is the longest river in South America?", options: ["Orinoco", "Paraná", "Amazon", "São Francisco"], correct: 2 },
            { question: "Which country is known as the Land of the Rising Sun?", options: ["China", "Korea", "Japan", "Thailand"], correct: 2 },
            { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Montreal", "Ottawa"], correct: 3 }
        ],
        medium: [
            { question: "What is the highest mountain in Africa?", options: ["Mount Kenya", "Kilimanjaro", "Mount Stanley", "Ras Dashen"], correct: 1 },
            { question: "Which country has the most time zones?", options: ["Russia", "USA", "France", "China"], correct: 2 },
            { question: "What is the capital of New Zealand?", options: ["Auckland", "Wellington", "Christchurch", "Hamilton"], correct: 1 },
            { question: "Which desert is the driest in the world?", options: ["Sahara", "Gobi", "Atacama", "Arabian"], correct: 2 },
            { question: "What is the largest island in the world?", options: ["Madagascar", "Greenland", "New Guinea", "Borneo"], correct: 1 },
            { question: "Which river flows through Paris?", options: ["Thames", "Rhine", "Seine", "Danube"], correct: 2 },
            { question: "What is the capital of Brazil?", options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"], correct: 2 },
            { question: "Which country is both in Europe and Asia?", options: ["Russia", "Turkey", "Kazakhstan", "All of the above"], correct: 3 },
            { question: "What is the deepest ocean trench?", options: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Tonga Trench"], correct: 2 },
            { question: "Which African country was never colonized?", options: ["Ethiopia", "Liberia", "Both A and B", "None"], correct: 2 }
        ],
        hard: [
            { question: "What is the capital of Kazakhstan?", options: ["Almaty", "Astana", "Shymkent", "Aktobe"], correct: 1 },
            { question: "Which country has the most islands?", options: ["Indonesia", "Philippines", "Sweden", "Norway"], correct: 2 },
            { question: "What is the smallest country in Asia?", options: ["Singapore", "Maldives", "Bahrain", "Brunei"], correct: 1 },
            { question: "Which strait separates Europe and Africa?", options: ["Bosphorus", "Gibraltar", "Hormuz", "Malacca"], correct: 1 },
            { question: "What is the highest capital city in the world?", options: ["Quito", "La Paz", "Bogotá", "Addis Ababa"], correct: 1 },
            { question: "Which country has the longest coastline?", options: ["Australia", "Russia", "Canada", "Indonesia"], correct: 2 },
            { question: "What is the largest lake in Africa?", options: ["Lake Tanganyika", "Lake Victoria", "Lake Malawi", "Lake Chad"], correct: 1 },
            { question: "Which country is the Gobi Desert primarily in?", options: ["China", "Mongolia", "Both A and B", "Kazakhstan"], correct: 2 },
            { question: "What is the southernmost capital city?", options: ["Wellington", "Canberra", "Buenos Aires", "Cape Town"], correct: 0 },
            { question: "Which European country has the most volcanoes?", options: ["Italy", "Iceland", "Greece", "Spain"], correct: 1 }
        ]
    }
};

// State management
let currentCategory = 'general';
let currentDifficulty = 'easy';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let timerEnabled = true;
let timeLeft = 60;
let timerInterval = null;

// DOM elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const reviewScreen = document.getElementById('reviewScreen');
const categorySelect = document.getElementById('categorySelect');
const difficultyBtns = document.querySelectorAll('.diff-btn');
const timerToggle = document.getElementById('timerToggle');
const startBtn = document.getElementById('startBtn');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const skipBtn = document.getElementById('skipBtn');
const timerDisplay = document.getElementById('timerDisplay');
const timeLeftSpan = document.getElementById('timeLeft');
const progressFill = document.getElementById('progressFill');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const categoryDisplay = document.getElementById('categoryDisplay');
const difficultyDisplay = document.getElementById('difficultyDisplay');
const restartBtn = document.getElementById('restartBtn');
const reviewBtn = document.getElementById('reviewBtn');
const closeReviewBtn = document.getElementById('closeReviewBtn');
const highScoresList = document.getElementById('highScoresList');

// Initialize
init();

function init() {
    loadHighScores();
    attachEventListeners();
}

function attachEventListeners() {
    startBtn.addEventListener('click', startQuiz);
    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            difficultyBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentDifficulty = btn.dataset.level;
        });
    });
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    skipBtn.addEventListener('click', skipQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    reviewBtn.addEventListener('click', showReview);
    closeReviewBtn.addEventListener('click', () => {
        reviewScreen.classList.remove('active');
        resultScreen.classList.add('active');
    });
}

function startQuiz() {
    currentCategory = categorySelect.value;
    timerEnabled = timerToggle.checked;
    currentQuestions = [...quizData[currentCategory][currentDifficulty]];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    score = 0;
    
    categoryDisplay.textContent = currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    difficultyDisplay.textContent = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);
    totalQuestionsSpan.textContent = currentQuestions.length;
    
    if (!timerEnabled) {
        timerDisplay.style.display = 'none';
    } else {
        timerDisplay.style.display = 'block';
    }
    
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    loadQuestion();
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        if (userAnswers[currentQuestionIndex] === index) {
            btn.classList.add('selected');
        }
        btn.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(btn);
    });
    
    updateProgress();
    updateNavButtons();
    
    if (timerEnabled) {
        startTimer();
    }
}

function selectAnswer(index) {
    userAnswers[currentQuestionIndex] = index;
    const btns = optionsContainer.querySelectorAll('.option-btn');
    btns.forEach((btn, i) => {
        btn.classList.toggle('selected', i === index);
    });
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 60;
    timeLeftSpan.textContent = timeLeft;
    timerDisplay.classList.remove('warning');
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftSpan.textContent = timeLeft;
        
        if (timeLeft <= 10) {
            timerDisplay.classList.add('warning');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            nextQuestion();
        }
    }, 1000);
}

function nextQuestion() {
    clearInterval(timerInterval);
    
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    clearInterval(timerInterval);
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

function skipQuestion() {
    userAnswers[currentQuestionIndex] = null;
    nextQuestion();
}

function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressFill.style.width = progress + '%';
}

function updateNavButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.textContent = currentQuestionIndex === currentQuestions.length - 1 ? 'Finish' : 'Next →';
}

function showResults() {
    clearInterval(timerInterval);
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    let correct = 0;
    let incorrect = 0;
    let skipped = 0;
    
    userAnswers.forEach((answer, index) => {
        if (answer === null) {
            skipped++;
        } else if (answer === currentQuestions[index].correct) {
            correct++;
        } else {
            incorrect++;
        }
    });
    
    score = correct;
    const percentage = Math.round((correct / currentQuestions.length) * 100);
    
    document.getElementById('finalScore').textContent = correct;
    document.getElementById('totalScore').textContent = currentQuestions.length;
    document.getElementById('percentageScore').textContent = percentage + '%';
    document.getElementById('correctAnswers').textContent = correct;
    document.getElementById('incorrectAnswers').textContent = incorrect;
    document.getElementById('skippedAnswers').textContent = skipped;
    
    const emoji = document.getElementById('resultEmoji');
    const message = document.getElementById('performanceMessage');
    
    if (percentage >= 90) {
        emoji.textContent = '🏆';
        message.textContent = 'Outstanding! You\'re a quiz master!';
    } else if (percentage >= 70) {
        emoji.textContent = '🎉';
        message.textContent = 'Great job! You did really well!';
    } else if (percentage >= 50) {
        emoji.textContent = '👍';
        message.textContent = 'Good effort! Keep practicing!';
    } else {
        emoji.textContent = '📚';
        message.textContent = 'Keep learning! You\'ll do better next time!';
    }
    
    saveHighScore(score, currentQuestions.length, percentage);
}

function showReview() {
    resultScreen.classList.remove('active');
    reviewScreen.classList.add('active');
    
    const container = document.getElementById('reviewContainer');
    container.innerHTML = '';
    
    currentQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        const isSkipped = userAnswer === null;
        
        const item = document.createElement('div');
        item.className = `review-item ${isSkipped ? '' : isCorrect ? 'correct' : 'incorrect'}`;
        
        item.innerHTML = `
            <div class="review-question">Q${index + 1}: ${question.question}</div>
            <div class="review-answer ${isSkipped ? '' : isCorrect ? 'correct' : 'incorrect'}">
                ${isSkipped ? '⊘ Skipped' : `Your answer: ${question.options[userAnswer]}`}
            </div>
            ${!isCorrect ? `<div class="review-answer correct">✓ Correct answer: ${question.options[question.correct]}</div>` : ''}
        `;
        
        container.appendChild(item);
    });
}

function restartQuiz() {
    resultScreen.classList.remove('active');
    reviewScreen.classList.remove('active');
    startScreen.classList.add('active');
}

function saveHighScore(score, total, percentage) {
    const highScores = JSON.parse(localStorage.getItem('quizHighScores')) || [];
    const newScore = {
        score,
        total,
        percentage,
        category: currentCategory,
        difficulty: currentDifficulty,
        date: new Date().toLocaleDateString()
    };
    
    highScores.push(newScore);
    highScores.sort((a, b) => b.percentage - a.percentage);
    highScores.splice(5);
    
    localStorage.setItem('quizHighScores', JSON.stringify(highScores));
    loadHighScores();
}

function loadHighScores() {
    const highScores = JSON.parse(localStorage.getItem('quizHighScores')) || [];
    
    if (highScores.length === 0) {
        highScoresList.innerHTML = '<p style="text-align:center; padding:20px;">No high scores yet. Be the first!</p>';
        return;
    }
    
    highScoresList.innerHTML = highScores.map((score, index) => `
        <div class="score-entry">
            <span>${index + 1}. ${score.category} (${score.difficulty}) - ${score.date}</span>
            <span>${score.percentage}% (${score.score}/${score.total})</span>
        </div>
    `).join('');
}
