
/* =====================================
   НОВОГОДНИЙ КАЛЕНДАРЬ
   Основная логика
===================================== */


/* =====================================
   1. СНЕГОПАД
===================================== */

const snowContainer = document.getElementById("snow");

function createSnowflakes() {

    const snowflakeCount = 70;

    for (let i = 0; i < snowflakeCount; i++) {

        const snowflake = document.createElement("div");

        snowflake.className = "snowflake";
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "%";

        const size = Math.random() * 12 + 8;
        snowflake.style.fontSize = size + "px";

        const duration = Math.random() * 10 + 8;
        snowflake.style.animationDuration = duration + "s";

        snowflake.style.animationDelay =
            -Math.random() * duration + "s";

        snowflake.style.opacity =
            Math.random() * 0.6 + 0.3;

        snowContainer.appendChild(snowflake);
    }
}

createSnowflakes();


/* =====================================
   2. МУЗЫКА
===================================== */

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const volumeControl = document.getElementById("volumeControl");

let musicPlaying = false;
let postcardMusic = null;
let mainMusicWasPlaying = false;

let currentVolume = 0.5;

music.volume = currentVolume;


// Включение и выключение основной музыки

musicButton.addEventListener("click", async function () {

    try {

        if (musicPlaying) {

            music.pause();
            musicButton.textContent = "♫";
            musicPlaying = false;

        } else {

            await music.play();

            musicButton.textContent = "♪";
            musicPlaying = true;

        }

    } catch (error) {

        console.log("Не удалось запустить основную музыку:", error);

    }

});


// Регулировка громкости обеих мелодий

volumeControl.addEventListener("input", function () {

    currentVolume = Number(this.value);

    music.volume = currentVolume;

    if (postcardMusic) {
        postcardMusic.volume = currentVolume;
    }

});


// Синхронизация состояния основной музыки

music.addEventListener("pause", function () {
    musicPlaying = false;
    musicButton.textContent = "♫";
});

music.addEventListener("play", function () {
    musicPlaying = true;
    musicButton.textContent = "♪";
});


/* =====================================
   3. ДАННЫЕ ОТКРЫТОК
===================================== */

// Здесь можно менять названия и пожелания.

const surprises = {

    24: {
        title: "24 декабря",
        wish: "",
        image: "images/cards/day24.jpg",
        audio: "images/music/day24.mp3"
    },

    25: {
        title: "25 декабря",
        wish: "",
        image: "images/cards/day25.jpg",
        audio: "images/music/day25.mp3"
    },

    26: {
        title: "26 декабря",
        wish: "",
        image: "images/cards/day26.jpg",
        audio: "images/music/day26.mp3"
    },

    27: {
        title: "27 декабря",
        wish: "",
        image: "images/cards/day27.jpg",
        audio: "images/music/day27.mp3"
    },

    28: {
        title: "28 декабря",
        wish: "",
        image: "images/cards/day28.jpg",
        audio: "images/music/day28.mp3"
    },

    29: {
        title: "29 декабря",
        wish: "",
        image: "images/cards/day29.jpg",
        audio: "images/music/day29.mp3"
    },

    30: {
        title: "30 декабря",
        wish: "",
        image: "images/cards/day30.jpg",
        audio: "images/music/day30.mp3"
    },

    31: {
        title: "31 декабря",
        wish: "",
        image: "images/cards/day31.jpg",
        audio: "images/music/day31.mp3"
    }

};


/* =====================================
   4. ВСПЛЫВАЮЩЕЕ ОКНО
===================================== */

const days = document.querySelectorAll(".day");

const dayModal = document.getElementById("dayModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalWish = document.getElementById("modalWish");


// Видео финальной открытки

const videoLayer = document.getElementById("videoLayer");
const finalVideo = document.getElementById("finalVideo");

// Возвращаемся к открытке после окончания видео

finalVideo.addEventListener("ended", function() {

    videoLayer.classList.remove("active", "expanded");

    videoLayer.style.top = "";
    videoLayer.style.left = "";
    videoLayer.style.width = "";
    videoLayer.style.height = "";

    finalVideo.currentTime = 0;

});


let videoStartTimer = null;
let videoExpandTimer = null;


// Остановка и сброс видео

function stopFinalVideo() {

    clearTimeout(videoStartTimer);
    clearTimeout(videoExpandTimer);

    finalVideo.pause();
    finalVideo.currentTime = 0;

    videoLayer.classList.remove("active", "expanded");

    videoLayer.style.top = "";
    videoLayer.style.left = "";
    videoLayer.style.width = "";
    videoLayer.style.height = "";
}


// Определяем реальную область изображения на экране

function getDisplayedImageRect() {

    const rect = modalImage.getBoundingClientRect();

    const imageRatio = modalImage.naturalWidth / modalImage.naturalHeight;
    const boxRatio = rect.width / rect.height;

    let width;
    let height;

    if (imageRatio > boxRatio) {
        width = rect.width;
        height = width / imageRatio;
    } else {
        height = rect.height;
        width = height * imageRatio;
    }

    return {
        left: rect.left + (rect.width - width) / 2,
        top: rect.top + (rect.height - height) / 2,
        width: width,
        height: height
    };
}


// Запуск видео только для 31 декабря

function startFinalVideo() {

    const imageRect = getDisplayedImageRect();

    // Координаты экрана телевизора в процентах изображения

    videoLayer.style.left = imageRect.left + imageRect.width * 0.765 + "px";
    videoLayer.style.top = imageRect.top + imageRect.height * 0.19 + "px";

    videoLayer.style.width = imageRect.width * 0.152 + "px";
    videoLayer.style.height = imageRect.height * 0.24 + "px";

    videoLayer.classList.add("active");

    finalVideo.currentTime = 0;

    finalVideo.play().catch(function(error) {
        console.log("Не удалось запустить видео:", error);
    });

    // Через 3 секунды разворачиваем видео

    videoExpandTimer = setTimeout(function() {
        videoLayer.classList.add("expanded");
    }, 3000);

}

// Открытие открытки

async function openPostcard(dayNumber) {

    const surprise = surprises[dayNumber];
    stopFinalVideo();

    if (!surprise) {
        console.log("Для этого дня нет открытки:", dayNumber);
        return;
    }

    // Если окно уже открыто, останавливаем предыдущую мелодию.
    // Состояние главной музыки при этом сохраняем.

    if (!dayModal.classList.contains("active")) {

        mainMusicWasPlaying = !music.paused && !music.ended;

        if (mainMusicWasPlaying) {
            music.pause();
        }

    }

    if (postcardMusic) {
        postcardMusic.pause();
        postcardMusic.currentTime = 0;
    }

    // Загружаем изображение и текст

    modalImage.src = surprise.image;
    modalImage.alt = surprise.title;

    modalTitle.textContent = surprise.title;
    modalWish.textContent = surprise.wish;

    // Показываем окно

    dayModal.classList.add("active");

    // Специальный сценарий для 31 декабря

if (dayNumber == 31) {

    videoStartTimer = setTimeout(function() {

        if (dayModal.classList.contains("active")) {
            startFinalVideo();
        }

    }, 5000);

}

    // Создаём и запускаем музыку открытки

    postcardMusic = new Audio(surprise.audio);
    postcardMusic.loop = true;
    postcardMusic.volume = currentVolume;

    try {

        await postcardMusic.play();

    } catch (error) {

        console.log(
            "Не удалось запустить музыку открытки:",
            error
        );

    }

}


// Нажатие на календарные дни

days.forEach(function (day) {

    day.addEventListener("click", function () {

        const selectedDay = this.dataset.day;

        openPostcard(selectedDay);

    });

});


/* =====================================
   5. ЗАКРЫТИЕ ОТКРЫТКИ
===================================== */

function closePostcard() {

    if (!dayModal.classList.contains("active")) {
        return;
    }

    // Останавливаем музыку открытки
    // Останавливаем финальное видео

stopFinalVideo();

    if (postcardMusic) {

        postcardMusic.pause();
        postcardMusic.currentTime = 0;
        postcardMusic = null;

    }

    // Закрываем окно

    dayModal.classList.remove("active");

    // Возобновляем основную музыку,
    // только если она играла до открытия открытки.

    if (mainMusicWasPlaying) {

        music.play().catch(function (error) {

            console.log(
                "Не удалось возобновить основную музыку:",
                error
            );

        });

    }

    mainMusicWasPlaying = false;

}


// Кнопка закрытия

closeModal.addEventListener("click", closePostcard);


// Закрытие нажатием на затемнённую область

dayModal.addEventListener("click", function (event) {

    if (event.target === dayModal) {
        closePostcard();
    }

});


// Закрытие клавишей Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closePostcard();
    }

});


/* =====================================
   КАЛЕНДАРЬ ГОТОВ
===================================== */

console.log("Новогодний календарь загружен!");
