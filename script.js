// ==========================================================================
// 1. УМНЫЙ ГЕНЕРАТОР ГЕОМЕТРИЧЕСКИХ 3D-ШАРИКОВ НА СЛОЯХ (С ПЕРЕКРЫТИЕМ) 🎈
// ==========================================================================
function createAdvancedBalloon() {
    const container = document.getElementById('balloonContainer');
    if (!container) return;

    const balloon = document.createElement('div');
    balloon.classList.add('floating-balloon');

    // Никаких эмодзи! Гладкая сфера настраивается через стили CSS
    balloon.style.left = Math.random() * 100 + 'vw';

    const colors = [
        'rgba(255, 143, 171, 0.65)',  
        'rgba(255, 194, 205, 0.65)',  
        'rgba(255, 229, 236, 0.6)',   
        'rgba(187, 222, 251, 0.55)',  
        'rgba(200, 230, 201, 0.55)'   
    ];
    balloon.style.background = colors[Math.floor(Math.random() * colors.length)];

    // 3D-объем: 50% шаров летит сзади, 50% — на самом переднем плане (перекрывая текст)
    if (Math.random() < 0.5) {
        balloon.style.zIndex = '1';  
        balloon.style.opacity = '0.45';
    } else {
        balloon.style.zIndex = '9999'; 
        balloon.style.opacity = '0.8';  
    }

    const size = Math.random() * 25 + 35;
    balloon.style.width = size + 'px';
    balloon.style.height = (size * 1.3) + 'px'; 

    const duration = Math.random() * 5 + 7;
    balloon.style.animationDuration = duration + 's';

    container.appendChild(balloon);
    setTimeout(() => { balloon.remove(); }, duration * 1000);
}

setInterval(createAdvancedBalloon, 500);


// ==========================================================================
// 2. ЭФФЕКТ ПЕЧАТАЮЩЕГОСЯ ТЕКСТА (БЛОК №1)
// ==========================================================================
const textToType = "Думаю ты знаешь какой сегодня важный день, я очень долго ждал его и по-своему готовился, чтобы сделать тебе приятно) Надеюсь тебе понравится и ты одаришь меня яркой улыбкой❤️";
let characterIndex = 0;

function typeWriterEffect() {
    const textElement = document.getElementById("typingParagraph");
    if (!textElement) return;

    if (characterIndex < textToType.length) {
        textElement.innerHTML += textToType.charAt(characterIndex);
        characterIndex++;
        setTimeout(typeWriterEffect, 65);
    }
}

window.addEventListener('DOMContentLoaded', typeWriterEffect);


// ==========================================================================
// 3. МИНИ-ИГРА: СИНХРОННЫЙ ВСПЛЕСК ГИФОК И ОЗВУЧКИ (БЛОК №2) 🐱🔊🎉
// ==========================================================================
function triggerCustomConfetti() {
    for (let i = 0; i < 150; i++) {
        const confettiItem = document.createElement('div');
        confettiItem.classList.add('custom-confetti');
        const colors = ['#ff5c8a', '#ffccd5', '#ffb3c6', '#ffffff', '#ffe5ec'];
        confettiItem.style.background = colors[Math.floor(Math.random() * 5)];
        
        // Взрыв по центру экрана
        confettiItem.style.left = '50vw';
        confettiItem.style.top = '50vh'; 

        const targetX = (Math.random() - 0.5) * 600 + 'px';
        const targetY = (Math.random() - 0.5) * 600 - 100 + 'px'; 
        confettiItem.style.setProperty('--x', targetX);
        confettiItem.style.setProperty('--y', targetY);

        document.body.appendChild(confettiItem);
        setTimeout(() => { confettiItem.remove(); }, 1200);
    }
}

function checkAnswer(isCorrect) {
    const feedbackContainer = document.getElementById('gameFeedbackContainer');
    const feedbackGif = document.getElementById('gameFeedbackGif');
    const feedbackText = document.getElementById('gameFeedbackText');
    
    const soundWin = document.getElementById('soundWin');
    const soundLoose = document.getElementById('soundLoose');
    
    soundWin.pause();
    soundWin.currentTime = 0;
    soundLoose.pause();
    soundLoose.currentTime = 0;

    feedbackContainer.style.display = 'block';

    if (isCorrect) {
        soundWin.play(); 
        feedbackGif.src = "mellstroy-bravo.gif"; 
        feedbackText.innerHTML = " Маладец, вали дальше именинница💕";
        feedbackText.style.color = "#ff5c8a";
        triggerCustomConfetti(); 
    } else {
        soundLoose.play(); 
        feedbackGif.src = "mellstroyy.gif"; 
        feedbackText.innerHTML = "БОЖЕЕЕЕ, позорище, Лизо як так🥺";
        feedbackText.style.color = "#8a7a7d";
    }
}


// ==========================================================================
// 4. ЖИВАЯ ЛОГИКА ДЛЯ НАШЕЙ СУПЕР-КАРУСЕЛИ (БЛОК №3) 🔄🎮
// ==========================================================================
const slidesData = [
    {
        photo: "liza1.jpg",
        title: "Какая красотка 😍",
        description: "Ты редко радуешь меня своими фотками, так что я невероятню ценю каждую, хотелось бы получать их чуточку чаще, ведь ты выглядишь на все 67/100😘"
    },
    {
        photo: "liza2.jpg",
        title: "Твои крики и смех 😍",
        description: "Помню наши первые игры по звонку, это незабываемо весело, очень хочу созвониться и услышать твой голос и крик от хоррора)"
    },
    {
        photo: "liza3.jpg",
        title: "Твоя грация и чудное пузико 😍",
        description: "Один из наших локальных приколов с которых я долго смеялся, люблю чисто наше, личное и милое)"
    },
    {
        photo: "liza4.jpg",
        title: "Твоя выпечка 😍",
        description: "Был приятно удивлён узнав что ты тоже печёшь, радуюсь видя твою выпечку и хотел бы попробовать)"
    },
    {
        photo: "liza5.jpg",
        title: "Какая милота, так приятноо)) 😍",
        description: "Просто милое фото в конце, есть много чего что я бы мог вспомнить ещё, но эти моменты я выделяю как самые яркие и запоминающиеся, надеюсь что мы ещё много чего переживём вместе)"
    }
];

let currentSlideIndex = 0;

function setSlide(index) {
    currentSlideIndex = index;
    updateSliderDisplay();
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    if (currentSlideIndex < 0) {
        currentSlideIndex = slidesData.length - 1;
    } else if (currentSlideIndex >= slidesData.length) {
        currentSlideIndex = 0;
    }
    updateSliderDisplay();
}

function updateSliderDisplay() {
    const slide = slidesData[currentSlideIndex];
    document.getElementById('currentLargePhoto').src = slide.photo;
    document.getElementById('storyTitle').innerText = slide.title;
    document.getElementById('storyDescription').innerText = slide.description;
    
    const thumbs = document.querySelectorAll('.thumb-icon');
    thumbs.forEach((thumb, idx) => {
        if (idx === currentSlideIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}


// ==========================================================================
// 5. ИНТЕРАКТИВНОЕ ПЕРЕКЛЮЧЕНИЕ ПЕСЕН (БЛОК №4) 🎵
// ==========================================================================
function playSelectedTrack(buttonElement) {
    const audio = document.getElementById('birthdayAudio');
    const vinyl = document.getElementById('vinylDisk');

    if (!audio || !vinyl || !buttonElement) return;

    const trackSource = buttonElement.getAttribute('data-src');

    if (buttonElement.classList.contains('active') && !audio.paused) {
        audio.pause();
        vinyl.classList.remove('playing');
        buttonElement.classList.remove('active');
        return;
    }

    audio.src = trackSource;
    audio.play().catch(err => console.log("Музыка активирована:", err));
    
    vinyl.classList.add('playing');

    const allBoxes = document.querySelectorAll('.track-cloud-box');
    allBoxes.forEach(box => box.classList.remove('active'));
    buttonElement.classList.add('active');
}


// ==========================================================================
// 6. ИНТЕРАКТИВНОЕ ОТКРЫТИЕ КОНВЕРТА И МЕГА-САЛЮТ (БЛОК №5) 💌🎉
// ==========================================================================
function openBirthdayLetter() {
    const envelope = document.getElementById('envelopeBlock');
    if (!envelope) return;

    if (envelope.classList.contains('opened')) return;

    envelope.classList.add('opened');

    const triggerFinalConfetti = () => {
        // Увеличиваем разовый залп до 400 штук
        for (let i = 0; i < 400; i++) { 
            const confettiItem = document.createElement('div');
            
            // СЛУЧАЙНЫЙ ВЫБОР ФОРМЫ: 50% кружочки, 50% прямоугольные полоски!
            if (Math.random() < 0.5) {
                confettiItem.classList.add('custom-confetti', 'confetti-circle');
            } else {
                confettiItem.classList.add('custom-confetti', 'confetti-rect');
            }
            
            // Огромная палитра неоновых праздничных цветов
            const rainbowColors = [
                '#ff5c8a', '#ffccd5', '#ffe5ec', '#ff477e', /* Розовые оттенки */
                '#ffeb3b', '#fff9c4', '#ffc107',            /* Жёлтые и золотые */
                '#4caf50', '#c8e6c9', '#00e676',            /* Мятные и зелёные */
                '#2196f3', '#bbdefb', '#00e5ff',            /* Голубые и бирюза */
                '#9c27b0', '#e1bee7', '#d500f9',            /* Сиреневые и фиолетовые */
                '#ffffff'                                    /* Белоснежные глянцевые */
            ];
            confettiItem.style.background = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
            
            // Взрыв по всему центру экрана
            confettiItem.style.left = '50vw';
            confettiItem.style.top = '50vh'; 

            // Максимальный разлёт по ВСЕМУ экрану во все стороны (увеличили дальность до 1200px)
            const targetX = (Math.random() - 0.5) * 1200 + 'px';
            const targetY = (Math.random() - 0.5) * 1000 - 200 + 'px'; 
            
            confettiItem.style.setProperty('--x', targetX);
            confettiItem.style.setProperty('--y', targetY);

            document.body.appendChild(confettiItem);
            setTimeout(() => { confettiItem.remove(); }, 2000); // Частицы плавно кружатся дольше (2 секунды)
        }
    };

    // Запускаем ТРИ СВЕРХМОЩНЫХ ЗАЛПА подряд (400 * 3 = 1200 штук!), устраивая бесконечный падопад!
    triggerFinalConfetti();
    setTimeout(triggerFinalConfetti, 250);
    setTimeout(triggerFinalConfetti, 500);
}
