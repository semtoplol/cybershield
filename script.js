const scenariosData = {
    messengers: [
        {
            sender: "Директор школы (Иван Петрович)",
            sub: "Telegram · скрытый номер",
            text: "Добрый день! У нас сейчас проходит <span class='clue-word' data-clue='Давление авторитетом и срочность'>срочная проверка из Министерства</span>. Никому не говори! Нужно прямо сейчас подтвердить твои данные для электронного дневника, <span class='clue-word' data-clue='Просьба прислать код из СМС — главный признак взлома'>пришли 4-значный код из СМС</span>, который тебе сейчас придет.",
            cluesCount: 2,
            choices: [
                { text: "Быстро отправить код, чтобы не подвести директора", correct: false },
                { text: "Ничего не отправлять и позвонить классному руководителю по обычному телефону", correct: true },
                { text: "Спросить в этом же чате, точно ли это директор", correct: false }
            ],
            trick: "Схема «Фейковый руководитель». Мошенники копируют фото директора или учителя и давят авторитетом, требуя код от Госуслуг."
        },
        {
            sender: "Макс (Одноклассник)",
            sub: "ВКонтакте · 2 минуты назад",
            text: "Привет! Слушай, выручай, карту заблокировали, а нужно <span class='clue-word' data-clue='Искусственная срочность, чтобы не дать подумать'>прямо за 5 минут</span> оплатить доставку! Скинь 1500 ₽ <span class='clue-word' data-clue='Перевод на карту незнакомого человека (дропа)'>на карту друга (Олег К.)</span>, я вечером тебе наличкой отдам 2000!",
            cluesCount: 2,
            choices: [
                { text: "Перевести деньги — друг же в беде, еще и 500 ₽ сверху вернет", correct: false },
                { text: "Записать голосовое сообщение или позвонить другу по телефону", correct: true },
                { text: "Попросить скинуть фото карты Олега К.", correct: false }
            ],
            trick: "Взлом аккаунта друга. Мошенники просят перевести деньги на карту третьего лица («дропа») и обещают вернуть больше, играя на дружбе."
        }
    ],
    banks: [
        {
            sender: "Госуслуги · Уведомление",
            sub: "СМС от +7 (999) 482-11-04",
            text: "В ваш аккаунт выполнен вход с нового устройства (г. Москва). Если это были не вы, <span class='clue-word' data-clue='Поддельная ссылка (gosuslugl вместо gosuslugi)'>срочно перейдите по ссылке gosuslugl-help.ru</span> или позвоните на <span class='clue-word' data-clue='Обычный мобильный номер вместо официального 115'>бесплатный номер +7-999-482-11-04</span> для блокировки!",
            cluesCount: 2,
            choices: [
                { text: "Перейти по ссылке из СМС и сменить пароль", correct: false },
                { text: "Позвонить по номеру из СМС, чтобы заблокировать вход", correct: false },
                { text: "Игнорировать ссылку и проверить историю входов через официальное приложение", correct: true }
            ],
            trick: "Фишинг и тайпсквоттинг. В ссылке буква «i» заменена на «l» (gosuslugl), а настоящие Госуслуги никогда не просят звонить на мобильный номер."
        },
        {
            sender: "Оператор сотовой связи",
            sub: "Звонок · Заканчивается договор",
            text: "Здравствуйте! Сегодня у вас <span class='clue-word' data-clue='Несуществующий срок действия бессрочного договора связи'>заканчивается срок действия сим-карты</span>, номер будет заблокирован. Чтобы продлить договор бесплатно, <span class='clue-word' data-clue='Подтверждение продления через код от Госуслуг'>назовите код из СМС от Госуслуг</span>.",
            cluesCount: 2,
            choices: [
                { text: "Назвать код — без связи оставаться нельзя", correct: false },
                { text: "Положить трубку: договоры на сим-карты бессрочные и не продлеваются по телефону", correct: true },
                { text: "Попросить перезвонить через 10 минут", correct: false }
            ],
            trick: "Договор с оператором связи бессрочный. Под предлогом «продления сим-карты» мошенники взламывают личный кабинет Госуслуг."
        }
    ],
    shopping: [
        {
            sender: "Призовой бот Telegram",
            sub: "Подарок от @Telegram_Gift_2026",
            text: "Поздравляем! Вы выиграли <span class='clue-word' data-clue='Бесплатный дорогой приз без участия в конкурсе'>Telegram Premium на 1 год</span>! Чтобы активировать подписку, введите логин и пароль от аккаунта <span class='clue-word' data-clue='Ввод пароля от мессенджера на стороннем сайте'>на странице получения подарка</span>.",
            cluesCount: 2,
            choices: [
                { text: "Ввести номер телефона и код подтверждения для получения подарка", correct: false },
                { text: "Закрыть и заблокировать бота, включить двухфакторную аутентификацию", correct: true },
                { text: "Переслать бота друзьям, чтобы они тоже получили подарок", correct: false }
            ],
            trick: "Ловушка на жадность. Официальные подарки Telegram активируются внутри приложения в один клик и никогда не требуют вводить пароль на сторонних сайтах."
        },
        {
            sender: "Покупатель с Авито",
            sub: "WhatsApp · Безопасная сделка",
            text: "Я уже оплатил ваши наушники через доставку! Чтобы получить деньги на карту, <span class='clue-word' data-clue='Перевод общения в сторонний мессенджер'>перейдите по моей ссылке в WhatsApp</span> и <span class='clue-word' data-clue='Ввод данных карты и баланса для получения оплаты'>введите данные карты и текущий баланс</span> для подтверждения.",
            cluesCount: 2,
            choices: [
                { text: "Перейти по ссылке и ввести данные карты, чтобы забрать деньги", correct: false },
                { text: "Вести переписку и принимать оплату только внутри официального приложения площадки", correct: true },
                { text: "Назвать только номер карты и код из СМС", correct: false }
            ],
            trick: "Фишинг на досках объявлений. Для получения перевода нужен только номер карты или телефона — вводить данные на сторонних сайтах нельзя."
        }
    ],
        gaming: [
        {
            sender: "Игровая рулетка CS2 / Roblox",
            sub: "Неизвестный сайт · Скины бесплатно",
            text: "Забери <span class='clue-word' data-clue='Обещание дорогого внутриигрового предмета даром'>нож за 25 000 ₽ бесплатно</span>! Осталось всего 2 минуты! Просто <span class='clue-word' data-clue='Вход через Steam/Roblox на левом сайте'>авторизуйся через свой игровой аккаунт</span> на нашем сайте.",
            cluesCount: 2,
            choices: [
                { text: "Войти через аккаунт — вдруг повезет", correct: false },
                { text: "Закрыть вкладку, это фишинговая страница кражи аккаунтов", correct: true },
                { text: "Ввести логин без пароля", correct: false }
            ],
            trick: "Фейковые окна входа в Steam или Roblox воруют логин, пароль и код из аутентификатора."
        },
        {
            sender: "Тиммейт из Discord",
            sub: "Приглашение на турнир",
            text: "Привет! Нам не хватает 5-го игрока на турнир с призовым фондом! Зарегайся вот тут: <span class='clue-word' data-clue='Поддельный домен турнирной платформы'>faceit-cup-2026.xyz</span>, там просто нажми <span class='clue-word' data-clue='Авторизация через Steam на стороннем сайте'>войти через Steam</span>.",
            cluesCount: 2,
            choices: [
                { text: "Авторизоваться через Steam и вступить в команду", correct: false },
                { text: "Проверить адрес сайта: официальный домен только faceit.com", correct: true },
                { text: "Скачать программу голосового чата с их сайта", correct: false }
            ],
            trick: "Схема «Фейковый турнир». Мошенники создают копию турнирной платформы и крадут инвентарь после входа."
        }
    ],
    jobs: [
        {
            sender: "Менеджер Wildberries / Ozon",
            sub: "Telegram · Удаленная работа",
            text: "Работа для школьников от 14 лет! Платим <span class='clue-word' data-clue='Нереалистично высокая оплата за простые действия'>5 000 ₽ в день за лайки товарам</span>. Для начала работы нужно <span class='clue-word' data-clue='Требование заплатить свои деньги работодателю'>выкупить первый товар за 1 500 ₽</span>, а мы вернем с процентами!",
            cluesCount: 2,
            choices: [
                { text: "Выкупить товар — потом же вернут больше", correct: false },
                { text: "Заблокировать чат: настоящие работодатели не просят платить свои деньги", correct: true },
                { text: "Попросить дать задание без оплаты", correct: false }
            ],
            trick: "Схема «Обратный выкуп». Сначала могут вернуть 300 рублей за копеечный товар, чтобы войти в доверие, а потом забирают крупную сумму."
        },
        {
            sender: "Крипто-Арбитраж · Вакансия",
            sub: "Анонимный чат",
            text: "Ищем ответственных ребят! Нужно просто <span class='clue-word' data-clue='Использование личной карты для транзита чужих денег'>принимать переводы на свою карту и пересылать дальше</span>. За каждый перевод оставляешь себе 10% комиссии!",
            cluesCount: 2,
            choices: [
                { text: "Согласиться — это же легкие деньги без вложений", correct: false },
                { text: "Отказаться: это дропперство, за которое грозит блокировка карт и уголовная статья", correct: true },
                { text: "Оформить отдельную карту для этих переводов", correct: false }
            ],
            trick: "Вербовка в дропперы. Через карту подростка преступники прогоняют украденные деньги, а ответственность перед полицией несет владелец карты."
        }
    ],
    qr_wifi: [
        {
            sender: "Аренда электросамоката",
            sub: "Наклейка на руле самоката",
            text: "Для быстрой аренды со скидкой 50% <span class='clue-word' data-clue='Поверх родного QR-кода наклеена бумажка'>отсканируй наклеенный поверх QR-код</span> и введи данные банковской карты на <span class='clue-word' data-clue='Оплата через браузер вместо официального приложения'>открывшейся странице оплаты</span>.",
            cluesCount: 2,
            choices: [
                { text: "Отсканировать код и оплатить поездку", correct: false },
                { text: "Сканировать код только через официальное приложение кикшеринга", correct: true },
                { text: "Ввести данные виртуальной карты", correct: false }
            ],
            trick: "Квишинг (QR-фишинг). Мошенники клеят свои QR-коды поверх настоящих на самокатах и парковках, уводя на фишинговый сайт."
        },
        {
            sender: "Бесплатный Wi-Fi в торговом центре",
            sub: "Сеть: Free_Mall_WiFi_5G",
            text: "Вы подключились к открытой сети без пароля. Для доступа в интернет <span class='clue-word' data-clue='Авторизация в публичном Wi-Fi через Госуслуги или соцсети'>войдите через свой аккаунт ВКонтакте или Госуслуги</span> на этой странице.",
            cluesCount: 2,
            choices: [
                { text: "Ввести логин и пароль от ВК для доступа в сеть", correct: false },
                { text: "Отключиться от сети: авторизация в Wi-Fi идет только по звонку или СМС", correct: true },
                { text: "Зайти в мобильный банк через этот Wi-Fi", correct: false }
            ],
            trick: "Поддельная точка доступа («Злой двойник»). Мошенники создают сеть с похожим названием и перехватывают пароли пользователей."
        }
    ],
        deepfakes: [
        {
            sender: "Мама (Telegram)",
            sub: "Голосовое сообщение · 0:06",
            text: "«Сынок, срочно! Я попала в аварию, телефон разбился, пишу с чужого! <span class='clue-word' data-clue='Короткое тревожное голосовое без деталей'>Переведи срочно 15 000 ₽ на этот номер</span>, потом всё объясню, <span class='clue-word' data-clue='Запрет звонить для проверки'>не звони мне сейчас</span>!»",
            cluesCount: 2,
            choices: [
                { text: "Срочно перевести деньги — голос же точно мамин!", correct: false },
                { text: "Сразу позвонить маме по её обычному номеру телефона", correct: true },
                { text: "Написать в этот чат и спросить, что случилось", correct: false }
            ],
            trick: "Дипфейк голоса. Нейросеть синтезирует голос человека по 10 секундам записей из соцсетей. Всегда перезванивайте по обычной связи!"
        },
        {
            sender: "Друг Артем (Telegram)",
            sub: "Видеокружок · Плохое освещение",
            text: "На видеокружке Артем в темной комнате быстро говорит: «Бро, выручай, карту заблочили, скинь 3000 ₽, завтра отдам!». При этом <span class='clue-word' data-clue='Неестественная мимика и обрезанный старый кружок'>губы двигаются не в такт словам, а кружок длится 3 секунды</span>.",
            cluesCount: 2,
            choices: [
                { text: "Перевести деньги, раз прислал видеокружок", correct: false },
                { text: "Задать контрольный вопрос, ответ на который знает только настоящий Артем", correct: true },
                { text: "Попросить прислать еще один кружок", correct: false }
            ],
            trick: "Подмена видеокружков. Мошенники берут старые видео из взломанного аккаунта и накладывают синтезированный голос."
        }
    ],
    delivery: [
        {
            sender: "Доставка посылки (СДЭК / Почта)",
            sub: "Telegram-бот · Таможенный сбор",
            text: "На ваше имя пришла посылка, но не хватает данных адреса. Для оплаты <span class='clue-word' data-clue='Требование оплатить мелкую сумму (15 ₽) на левом сайте'>символической пошлины 15 ₽</span> авторизуйтесь через <span class='clue-word' data-clue='Поддельный виджет входа через Госуслуги'>портал госуслуг по кнопке ниже</span>.",
            cluesCount: 2,
            choices: [
                { text: "Оплатить 15 рублей — сумма маленькая", correct: false },
                { text: "Проверить трек-номер только в официальном приложении службы доставки", correct: true },
                { text: "Нажать кнопку входа через Госуслуги", correct: false }
            ],
            trick: "Микро-платеж и кража авторизации. Главная цель здесь — данные карты и доступ к Госуслугам."
        },
        {
            sender: "Курьер маркетплейса",
            sub: "Телефонный звонок",
            text: "Здравствуйте! Вам оформлена доставка подарка от тайного отправителя. Чтобы я передал заказ, <span class='clue-word' data-clue='Код из СМС для «подтверждения курьеру»'>назовите 4-значный код из СМС</span>, который сейчас придет.",
            cluesCount: 2,
            choices: [
                { text: "Назвать код, чтобы получить подарок", correct: false },
                { text: "Отказаться и положить трубку: курьерам не нужны коды из СМС", correct: true },
                { text: "Уточнить, от кого подарок", correct: false }
            ],
            trick: "Схема «Подарок от курьера». Под видом кода доставки мошенники сбрасывают пароль от вашего аккаунта."
        }
    ],
    social: [
        {
            sender: "Бот «Кто смотрел мою страницу»",
            sub: "Реклама в соцсетях",
            text: "Узнай, кто тайно заходит на твою страницу и сохраняет фото! <span class='clue-word' data-clue='Функция, которой не существует в соцсетях'>Бесплатный анализ гостей</span> — просто <span class='clue-word' data-clue='Передача логина и пароля стороннему боту'>введи логин и пароль от страницы</span>.",
            cluesCount: 2,
            choices: [
                { text: "Ввести логин и пароль — интересно же!", correct: false },
                { text: "Закрыть бота: официального списка «гостей» в ВК и Telegram не существует", correct: true },
                { text: "Дать доступ боту к сообщениям", correct: false }
            ],
            trick: "Любые сервисы «просмотра гостей» созданы исключительно для кражи аккаунтов."
        },
        {
            sender: "Неизвестный аккаунт",
            sub: "Угрозы в личные сообщения",
            text: "Я взломал твою камеру и скачал все переписки! Если через 1 час <span class='clue-word' data-clue='Вымогательство денег под давлением страха'>не переведешь 5 000 ₽</span>, я разошлю это всем твоим одноклассникам и родителям!",
            cluesCount: 2,
            choices: [
                { text: "Испугаться и начать искать деньги для перевода", correct: false },
                { text: "Не платить, сделать скриншоты угроз, заблокировать и рассказать родителям", correct: true },
                { text: "Начать торговаться с шантажистом", correct: false }
            ],
            trick: "Массовая рассылка-пугалка. У мошенников нет никаких записей, а если заплатить один раз — они будут требовать деньги бесконечно."
        }
    ]


};
let currentCategory = 'messengers';
let scenarios = [];
let currentIdx = 0;
let score = 0;
let foundClues = 0;
let timerInterval = null;
let timeLeft = 120;

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function exitToMenu() {
    if (window.customTrapTimer) clearInterval(window.customTrapTimer);
    clearInterval(timerInterval);
    document.getElementById('level-num').innerText = "—";
    document.getElementById('score').innerText = "0";
    showScreen('start-screen');
}
function exitToMenu() {
    if (window.customTrapTimer) clearInterval(window.customTrapTimer);
    clearInterval(timerInterval);
    document.getElementById('level-num').innerText = "—";
    document.getElementById('score').innerText = "0";
    showScreen('start-screen');
    document.getElementById('scenarios-anchor').scrollIntoView({ behavior: 'smooth' });
}


function restartScenario() {
    startScenario(currentCategory);
}

function startScenario(category) {
    if (window.customTrapTimer) clearInterval(window.customTrapTimer);
    currentCategory = category;
    scenarios = scenariosData[category];
    currentIdx = 0;
    score = 0;
    document.getElementById('score').innerText = score;
    loadScenario();
    showScreen('game-screen');
    resetToModesHub();
}


function loadScenario() {
    const sc = scenarios[currentIdx];
    foundClues = 0;
    timeLeft = 120;

    document.getElementById('level-num').innerText = `${currentIdx + 1} / ${scenarios.length}`;
    document.getElementById('sender-name').innerText = sc.sender;
    document.getElementById('sender-sub').innerText = sc.sub;
    document.getElementById('clues-found').innerText = 0;
    document.getElementById('clues-total').innerText = sc.cluesCount;
    document.getElementById('found-clues-list').innerHTML = '';

    const msgBox = document.getElementById('message-box');
    msgBox.innerHTML = sc.text;

    msgBox.querySelectorAll('.clue-word').forEach(word => {
        word.addEventListener('click', function() {
            if (!this.classList.contains('found')) {
                this.classList.add('found');
                foundClues++;
                score += 25;
                document.getElementById('score').innerText = score;
                document.getElementById('clues-found').innerText = foundClues;

                const tag = document.createElement('div');
                tag.className = 'clue-tag';
                tag.innerText = `🔍 Улика: ${this.getAttribute('data-clue')}`;
                document.getElementById('found-clues-list').appendChild(tag);
            }
        });
    });

    const choicesBox = document.getElementById('choices-box');
    choicesBox.innerHTML = sc.choices.map(c => `<button class="choice-btn" onclick="checkAnswer(${c.correct})">${c.text}</button>`).join('');

    startTimer();
}

const timerSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 5px;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;

function startTimer() {
    clearInterval(timerInterval);
    const timerEl = document.getElementById('timer');
    timerEl.innerHTML = `${timerSvg}${timeLeft}с`;
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.innerHTML = `${timerSvg}${timeLeft}с`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            finishRound(false, true);
        }
    }, 1000);
}


function checkAnswer(isCorrect) {
    clearInterval(timerInterval);
    finishRound(isCorrect, false);
}

function finishRound(isCorrect, isTimeout) {
    const sc = scenarios[currentIdx];
    const iconEl = document.getElementById('feedback-icon');
    const titleEl = document.getElementById('feedback-title');
    const textEl = document.getElementById('feedback-text');

    if (isTimeout) {
        iconEl.innerHTML = `<svg style="width:52px;height:52px;color:#eab308" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
        titleEl.innerText = 'Время вышло!';
        textEl.innerText = 'Мошенники специально создают панику, чтобы ты не успел подумать. Главное правило — всегда брать паузу.';
    } else if (isCorrect) {
        score += 50;
        document.getElementById('score').innerText = score;
        iconEl.innerHTML = `<svg style="width:52px;height:52px;color:#22c55e" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`;
        titleEl.innerText = 'Отлично! Атака отражена';
        textEl.innerText = `Ты выбрал безопасное действие и нашел ${foundClues} из ${sc.cluesCount} улик в тексте.`;
    } else {
        iconEl.innerHTML = `<svg style="width:52px;height:52px;color:#ef4444" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
        titleEl.innerText = 'Осторожно, это ловушка!';
        textEl.innerText = 'Такое действие привело бы к потере аккаунта или денег. Посмотри, на что нужно было обратить внимание:';
    }


    document.getElementById('trick-explanation').innerText = sc.trick;
    document.getElementById('next-btn').innerText = currentIdx + 1 < scenarios.length ? 'Следующий уровень →' : 'Завершить сценарий';
    showScreen('feedback-screen');
}

function nextLevel() {
    currentIdx++;
    if (currentIdx < scenarios.length) {
        loadScenario();
        showScreen('game-screen');
    } else {
        showResults();
    }
}

function showResults() {
    const maxScore = scenarios.length * 100;
    document.getElementById('final-score').innerText = `${score} / ${maxScore}`;
    try {
        const prevBest = userProfile.scoresByModule[currentCategory] || 0;
        if (score > prevBest) {
            userProfile.scoresByModule[currentCategory] = score;
        }
        if (score >= 100 && !userProfile.completed.includes(currentCategory)) {
            userProfile.completed.push(currentCategory);
        }
        saveAndRenderProfile();
    } catch (e) {
        console.log(e);
    }


    let rank = `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg> Новичок в сети`;
    let summary = "Мошенники легко могут тебя запутать. Попробуй пройти этот сценарий еще раз!";
    if (score >= 160) {
        rank = `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Мастер CyberShield`;
        summary = "Блестящий результат! Ты полностью защищен от угроз в этой категории.";
    } else if (score >= 100) {
        rank = `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Уверенный пользователь`;
        summary = "Хорошая защита, но некоторые детали в сообщениях ускользнули от внимания.";
    }

    document.getElementById('final-rank').innerHTML = rank;
    document.getElementById('final-summary').innerText = summary;
    showScreen('result-screen');
}



const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.25 });

document.querySelectorAll('.reveal-card').forEach(card => observer.observe(card));


const avatarsList = [
    `<svg class="avatar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    `<svg class="avatar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>`,
    `<svg class="avatar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    `<svg class="avatar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
];

const svgBadge = `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`;

const moduleBadges = {
    messengers: `${svgBadge} Щит чатов`,
    banks: `${svgBadge} Страж финансов`,
    shopping: `${svgBadge} Охотник за фейками`,
    gaming: `${svgBadge} Кибер-Геймер`,
    jobs: `${svgBadge} Анти-Дроп`,
    qr_wifi: `${svgBadge} Мастер QR`,
    deepfakes: `${svgBadge} Детектор ИИ`,
    delivery: `${svgBadge} Контроль посылок`,
    social: `${svgBadge} Броня приватности`
};

let userProfile = JSON.parse(localStorage.getItem('cyber_profile')) || {
    name: "Агент Терабайт",
    avatarIdx: 0,
    scoresByModule: {},
    completed: []
};


if (!userProfile.scoresByModule) {
    userProfile.scoresByModule = {};
}

function saveAndRenderProfile() {

    const totalScore = Object.values(userProfile.scoresByModule).reduce((sum, val) => sum + Number(val), 0);
    userProfile.totalScore = totalScore;

    localStorage.setItem('cyber_profile', JSON.stringify(userProfile));
    document.getElementById('profile-name').innerText = userProfile.name;
    document.getElementById('profile-avatar').innerHTML = avatarsList[userProfile.avatarIdx] || avatarsList[0];
    document.getElementById('total-score-display').innerText = totalScore;
    document.getElementById('completed-count').innerText = `${userProfile.completed.length} / 9`;

    let rank = `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg> Новобранец сети`;
    let progress = Math.min(100, (totalScore / 500) * 100);
    if (totalScore >= 1200) {
        rank = `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Легенда CyberShield`;
        progress = 100;
    } else if (totalScore >= 500) {
        rank = `<svg class="inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Опытный Защитник`;
        progress = Math.min(100, ((totalScore - 500) / 700) * 100);
    }
    document.getElementById('profile-rank').innerHTML = rank;
    document.getElementById('xp-fill').style.width = `${Math.max(6, progress)}%`;

    const badgesBox = document.getElementById('badges-container');
    if (userProfile.completed && userProfile.completed.length > 0) {
        badgesBox.innerHTML = userProfile.completed
            .map(key => `<span class="earned-badge">${moduleBadges[key] || key}</span>`)
            .join('');
    } else {
        badgesBox.innerHTML = `<span class="empty-badge">Пока нет наград — пройди первый сценарий!</span>`;
    }
}

function editProfileName() {
    const newName = prompt("Введи своё имя или никнейм:", userProfile.name);
    if (newName && newName.trim().length > 0) {
        userProfile.name = newName.trim().slice(0, 22);
        saveAndRenderProfile();
    }
}

function changeAvatar() {
    userProfile.avatarIdx = (userProfile.avatarIdx + 1) % avatarsList.length;
    saveAndRenderProfile();
}

function resetProfile() {
    if (confirm("Сбросить весь прогресс, очки и значки?")) {
        userProfile = {
            name: userProfile.name,
            avatarIdx: userProfile.avatarIdx,
            scoresByModule: {},
            completed: []
        };
        saveAndRenderProfile();
    }
}

saveAndRenderProfile();

function openToolModal(id) {
    document.getElementById(id).style.display = 'flex';
}

function closeToolModal(id) {
    document.getElementById(id).style.display = 'none';
}


function analyzeText() {
    const rawText = document.getElementById('scam-text-input').value.trim();
    const resBox = document.getElementById('text-result-box');
    if (!rawText) return alert('Введите текст сообщения для проверки!');

            const dangerPatterns = [
        {
            regex: /(переведи|перевести|перевод|скинь|скинуть|оплати|оплатить|заплатить|закинь|закинуть|одолжи|занять|займи|выручи|выручай|нужно|надо|не хватает)\s*\d*\s*(к|k|р|руб|рублей|₽|тыс|тысяч|долларов|\$)?/gi,
            weight: 35,
            reason: "Просьба перевести, одолжить или оплатить деньги"
        },
        {
            regex: /(на карту|по номеру карты|на счет|на кошелек|на киви|на юмани|на сбп|реквизиты|номер карты|срок действия)/gi,
            weight: 30,
            reason: "Запрос или указание платежных реквизитов"
        },

        {
            regex: /(код из смс|цифры из смс|код подтверждения|пуш|push|пароль|логин|cvv|cvc|три цифры|3 цифры|пин-код|пина)/gi,
            weight: 50,
            reason: "Выманивание секретных кодов, паролей или CVV"
        },
        {
            regex: /(паспорт|паспортные|снилс|инн|скан|фото карты|данные карты|персональные данные|учетную запись|учетка)/gi,
            weight: 40,
            reason: "Запрос личных документов или данных аккаунта"
        },

        {
            regex: /(срочно|немедленно|прямо сейчас|быстрее|быстро|5 минут|10 минут|осталось мало времени|сегодня до|иначе будет поздно)/gi,
            weight: 25,
            reason: "Искусственная срочность и создание паники"
        },
        {
            regex: /(никому не говори|не рассказывай|тайна|конфиденциально|не звони|не перезванивай|не клади трубку|оставайтесь на линии|подписка о неразглашении)/gi,
            weight: 35,
            reason: "Запрет на проверку информации и требование секретности"
        },

        {
            regex: /(аварию|авария|дтп|больницу|больнице|операцию|операция|беду|беда|проблема|проблемы|попал|задержали|полиция|штраф|долг|долги|заблокировали|заблочили)/gi,
            weight: 35,
            reason: "Эмоциональная манипуляция (авария, болезнь, штраф или блокировка)"
        },

        {
            regex: /(безопасный счет|резервный счет|специальный счет|ячейка|служба безопасности|центральный банк|центробанк|цб рф|фсб|мвд|следственный комитет|следователь|прокуратура|налоговая|фнс|мфц)/gi,
            weight: 45,
            reason: "Маскировка под сотрудников банка, ЦБ или силовых структур"
        },
        {
            regex: /(госуслуги|госуслуг|личный кабинет|вход с нового устройства|подозрительная активность|попытка входа|заявка на кредит|оформление кредита)/gi,
            weight: 35,
            reason: "Запугивание взломом Госуслуг или оформлением кредита"
        },

        {
            regex: /(сим-карты|сим карты|договор связи|истекает срок|продлить договор|блокировка номера|таможенная пошлина|пошлину|оплата доставки|трек-номер|курьер|сдэк|почта россии|счетчики|домофон)/gi,
            weight: 30,
            reason: "Предлог продления услуг, доставки или замены счетчиков"
        },

        {
            regex: /(выиграли|выигрыш|победитель|бесплатно|подарок|приз|розыгрыш|компенсация|выплата|пособие|субсидия|кешбэк|кэшбэк|халява|скидка 90|скидка 80)/gi,
            weight: 30,
            reason: "Обещание бесплатного приза, выплаты или крупной скидки"
        },
        {
            regex: /(легкий заработок|удаленная работа|заработок в день|платим за лайки|обратный выкуп|выкупить товар|страховой взнос|залог|крипто|арбитраж|инвестиции|трейдинг|сигналы)/gi,
            weight: 35,
            reason: "Признаки мошеннической вакансии, обратного выкупа или фейк-инвестиций"
        },

        {
            regex: /(http:\/\/|https:\/\/|www\.|gosuslugl|\.xyz|\.top|\.club|\.site|bit\.ly|clck\.ru|перейди по ссылке|перейдите по ссылке|ссылка в описании)/gi,
            weight: 35,
            reason: "Подозрительная или сокращенная внешняя ссылка"
        },
        {
            regex: /(проголосуй|проголосовать|голосование|конкурс|пелемянница|сестра|дочка|поддержите|авторизуйся|войти через|скачай файл|установи|apk|отключи антивирус|пароль от архива)/gi,
            weight: 35,
            reason: "Фишинговое голосование или попытка установки вредоносного файла"
        },

        {
            regex: /(взломал камеру|веб-камеру|записал видео|компромат|слив|разошлю всем|твоим родителям|одноклассникам|уничтожу|удалим аккаунт|жалоба на страницу)/gi,
            weight: 45,
            reason: "Кибершантаж, вымогательство или запугивание удалением аккаунта"
        },
                {
            regex: /(переведи|перевести|перевод|скинь|скинуть|оплати|оплатить|заплатить|закинь|закинуть|одолжи|занять|займи|выручи|выручай|нужно|нужны|нужна|надо|забыла деньги|забыл деньги|не хватает)\s*(деньги|денег)?\s*\d*\s*(к|k|р|руб|рублей|₽|тыс|тысяч|долларов|\$)?/gi,
            weight: 35,
            reason: "Просьба перевести, одолжить или оплатить деньги"
        },
        {
            regex: /\b\d+\s*(к|k|р|руб|рублей|₽|тыс|тысяч)\b/gi,
            weight: 25,
            reason: "Упоминание конкретной денежной суммы в подозрительном контексте"
        },
        {
            regex: /(случайно перевел|случайно отправил|ошибся цифрой|ошибся одной цифрой|ошибочный перевод|вернуть обратно|вернуть их обратно|верните обратно|не туда перевел)/gi,
            weight: 45,
            reason: "Схема «Ошибочный перевод» (попытка вовлечь в возврат чужих средств)"
        },
        {
            regex: /(безопасная сделка|безопасную сделку|оформил доставку|оформила доставку|проверьте уведомления|без торга|готов забрать сегодня|оплату уже внес)/gi,
            weight: 40,
            reason: "Фишинговая приманка на маркетплейсах под видом «безопасной сделки»"
        },
        {
            regex: /(anydesk|teamviewer|rustdesk|удаленный доступ|демонстрация экрана|включи экран|покажи экран|трансляция экрана)/gi,
            weight: 50,
            reason: "Попытка получить удаленный доступ к вашему смартфону или компьютеру"
        },
        {
            regex: /(директор школы|завуч|декан|ректор|куратор из министерства|проверка списков|списки олимпиадников|сотрудник отдела кадров)/gi,
            weight: 40,
            reason: "Схема «Фейковый руководитель / директор» (давление авторитетом)"
        },
        {
            regex: /(аренда карты|куплю карту|продать карту|дроп|прием платежей|транзит средств|процент с перевода|обнал)/gi,
            weight: 50,
            reason: "Вербовка в дропперы (участие в незаконном обороте средств)"
        },
        {
            regex: /(оцифровка|архив|перерасчет пенсии|перерасчет стажа|управляющая компания|замена ключей|код от домофона|поверка счетчиков)/gi,
            weight: 40,
            reason: "Манипуляция под предлогом ЖКХ, замены ключей от домофона или оцифровки архивов"
        },
        {
            regex: /(штраф гибдд|неоплаченный штраф|судебные приставы|фссп|арест счетов|исполнительное производство|задолженность по налогам)/gi,
            weight: 35,
            reason: "Запугивание фейковыми штрафами, долгами или арестом счетов"
        },
        {
            regex: /(сходим в кино|билеты в театр|стендап|выставка|оформить билет|забронировать столик|анти-кафе|оплата билета)/gi,
            weight: 35,
            reason: "Схема «Фейковое свидание / билеты» (фишинговая оплата досуга)"
        },
        {
            regex: /(p2p|связка|арбитраж крипты|гарантированная доходность|инвестиционный портфель|вывод средств|брокерский счет|пассивный доход)/gi,
            weight: 45,
            reason: "Признаки финансовой пирамиды или фейковых инвестиций"
        },
        {
            regex: /(сломал телефон|разбил телефон|утопил телефон|пишу с чужого|пишу с нового номера|симку еще не восстановил|до вечера верну)/gi,
            weight: 40,
            reason: "Схема «Взлом аккаунта друга / сломанный телефон»"
        }

    ];



    let totalRisk = 0;
    let foundReasons = [];
    let highlightedText = rawText;

    dangerPatterns.forEach(item => {
        if (item.regex.test(rawText)) {
            totalRisk += item.weight;
            foundReasons.push(item.reason);
            highlightedText = highlightedText.replace(item.regex, match => `<span class="danger-highlight">${match}</span>`);
        }
    });

    const safetyPercent = Math.max(0, 100 - Math.min(98, totalRisk));
    let color = "#22c55e";
    let verdict = "Риск не обнаружен. Сообщение выглядит безопасным.";
    let actionGuide = "";

    if (safetyPercent <= 40) {
        color = "#ef4444";
        verdict = "ВЫСОКИЙ РИСК МОШЕННИЧЕСТВА! Не переводите деньги и не переходите по ссылкам.";
    } else if (safetyPercent <= 75) {
        color = "#eab308";
        verdict = "ПОДОЗРИТЕЛЬНОЕ СООБЩЕНИЕ. Будьте осторожны и перепроверьте информацию.";
    }

    // Если уровень безопасности равен или ниже 75% — формируем инструкцию, что делать сейчас
    if (safetyPercent <= 75) {
        actionGuide = `
            <div style="margin-top: 14px; background: rgba(56, 189, 248, 0.1); border-left: 4px solid ${color}; padding: 12px 14px; border-radius: 8px; text-align: left;">
                <div style="color: ${color}; font-weight: 700; font-size: 14px; margin-bottom: 6px;">📋 Что стоит сделать прямо сейчас:</div>
                <ol style="color: #e2e8f0; font-size: 13px; padding-left: 18px; line-height: 1.5; margin: 0;">
                    <li><b>Сделайте контрольный звонок:</b> позвоните человеку или в организацию сами по обычному номеру телефона (не в мессенджере!), чтобы убедиться, что пишут не взломщики.</li>
                    <li><b>Не переходите по ссылкам и не вводите коды:</b> зайдите в официальное приложение (банк, Госуслуги, маркетплейс) вручную и проверьте информацию там.</li>
                    <li><b>Посоветуйтесь с близкими:</b> если на вас давят срочностью («осталось 5 минут», «счет заблокируют») — положите телефон и обсудите ситуацию с родителями или друзьями.</li>
                </ol>
            </div>
        `;
    }

    resBox.style.display = 'block';
    resBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    resBox.innerHTML = `
        <div class="safety-meter" style="color: ${color};">Уровень безопасности: ${safetyPercent}%</div>
        <p style="margin-bottom: 10px; font-weight: 600;">${verdict}</p>
        ${foundReasons.length ? `<p style="color:#94a3b8; font-size:13px; margin-bottom:10px;"><b>Обнаруженные угрозы:</b> ${foundReasons.join(', ')}</p>` : ''}
        <div style="background:#1e293b; padding:12px; border-radius:10px; border:1px solid #334155;">
            <small style="color:#94a3b8; display:block; margin-bottom:4px;">Разбор текста:</small>
            ${highlightedText}
        </div>
        ${actionGuide}
    `;

}

function analyzePhone() {
    const rawPhone = document.getElementById('phone-input').value.trim();
    const resBox = document.getElementById('phone-result-box');
    const digits = rawPhone.replace(/\D/g, '');

    const shortSafe = {
        "900": "Официальный короткий номер Сбербанка. Помните: мошенники могут подделывать входящий звонок с номера 900, поэтому при сомнениях сбросьте вызов и наберите 900 сами.",
        "112": "Единый номер экстренных оперативных служб.",
        "102": "Официальный номер полиции."
    };

    const trustedNumbers = {
        "74957755000": "Официальный корпоративный номер службы поддержки / справочной.",
        "78001000000": "Официальная федеральная бесплатная справочная служба."
    };

    const knownSpam = {
        "79994821104": "Массовая рассылка фейковых СМС от имени «Госуслуг».",
        "79001234567": "Телефонные мошенники: схема «Ваша карта заблокирована».",
        "78005553535": "Навязчивый рекламный обзвон и спам-роботы.",
        "74950000000": "Подменный номер колл-центра злоумышленников.",
        "74950001122": "Городской номер массового обзвона («служба безопасности» / опросы).",
        "78002000001": "Линия, маскирующаяся под горячую линию крупной компании.",
        "79015550199": "Стандартный спам-обзвон (навязчивая реклама, кредиты)."
    };

    let safetyPercent = 95;
    let color = "#22c55e";
    let title = "СПАМ НЕ ОБНАРУЖЕН";
    let details = "";
    let iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;

    // 1. Проверка коротких сервисных номеров (3-4 цифры)
    if (digits.length === 3 || digits.length === 4) {
        if (shortSafe[digits]) {
            safetyPercent = 90;
            title = "ОФИЦИАЛЬНЫЙ КОРОТКИЙ НОМЕР";
            details = `Номер <b>${digits}</b>: ${shortSafe[digits]}`;
        } else {
            safetyPercent = 50;
            color = "#eab308";
            title = "НЕИЗВЕСТНЫЙ КОРОТКИЙ НОМЕР";
            details = `Короткий номер <b>${digits}</b> может принадлежать платному сервису или массовой рассылке.`;
            iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
        }
    }
    // 2. Проверка иностранных номеров (например, +375 Беларусь и др.)
    else if (rawPhone.startsWith('+') && !rawPhone.startsWith('+7') && digits.length >= 10) {
        safetyPercent = 45;
        color = "#eab308";
        title = "ЗВОНОК ИЗ-ЗА РУБЕЖА (Международный код)";
        details = `Номер <b>${rawPhone}</b> зарегистрирован за пределами РФ. Сотрудники российских банков, полиции и Госуслуг <b>никогда</b> не звонят с иностранных номеров.`;
        iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    }
    // 3. Проверка российских номеров (11 цифр на 7 или 8)
    else if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
        const norm = '7' + digits.slice(1);
        const prefix = norm.slice(1, 4);
        const virtualPools = ['900', '958', '991', '995', '996', '999'];
        const cityPools = ['495', '499', '812', '800'];
        const hasRepeats = /(\d)\1{3,}/.test(norm.slice(4)); // 4+ одинаковых цифры подряд в номере

        if (trustedNumbers[norm]) {
            safetyPercent = 98;
            title = "ПРОВЕРЕННЫЙ ОФИЦИАЛЬНЫЙ НОМЕР";
            details = `Номер <b>${rawPhone}</b>: ${trustedNumbers[norm]}`;
        } else if (knownSpam[norm]) {
            safetyPercent = 10;
            color = "#ef4444";
            title = "ОБНАРУЖЕН СПАМ / МОШЕННИКИ";
            details = `Номер <b>${rawPhone}</b> находится в черном списке.<br><b>Причина:</b> ${knownSpam[norm]}`;
            iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
        } else if (hasRepeats || virtualPools.includes(prefix)) {
            safetyPercent = 55;
            color = "#eab308";
            title = "ПОДОЗРИТЕЛЬНЫЙ НОМЕР (Виртуальный пул)";
            details = `Код <b>+7 (${prefix})</b> часто используется виртуальными АТС для массовых рассылок и одноразовых обзвонов.`;
            iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
        } else if (cityPools.includes(prefix)) {
            safetyPercent = 70;
            color = "#eab308";
            title = "КОММЕРЧЕСКИЙ / ГОРОДСКОЙ НОМЕР";
            details = `Код <b>(${prefix})</b> принадлежит городским линиям или колл-центрам. Возможен рекламный обзвон или подмена номера.`;
            iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
        } else {
            details = `Номер <b>${rawPhone}</b> относится к стандартному мобильному пулу и не числится в базах спама.`;
        }
    }
    // 4. Некорректный ввод
    else {
        resBox.style.display = 'block';
        resBox.innerHTML = `
            <div class="safety-meter" style="color: #eab308;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" style="vertical-align: middle; margin-right: 6px;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                НЕКОРРЕКТНЫЙ ФОРМАТ НОМЕРА
            </div>
            <p>Введенный текст <b>${rawPhone || 'пусто'}</b> не распознан. Введите российский номер (11 цифр, начиная с +7 или 8), международный номер с «+» или короткий сервисный номер.</p>
        `;
        return;
    }

    let actionGuide = "";
    if (safetyPercent <= 75) {
        actionGuide = `
            <div style="margin-top: 12px; background: rgba(56, 189, 248, 0.1); border-left: 4px solid ${color}; padding: 12px; border-radius: 8px; text-align: left;">
                <div style="color: ${color}; font-weight: 700; font-size: 13.5px; margin-bottom: 6px;">Что делать при звонке с этого номера:</div>
                <ol style="color: #e2e8f0; font-size: 13px; padding-left: 18px; line-height: 1.45; margin: 0;">
                    <li><b>Не называйте коды из СМС и паспортные данные</b>, кем бы ни представлялся собеседник.</li>
                    <li><b>Сбросьте вызов и перезвоните сами</b> по официальному номеру организации.</li>
                    <li><b>Добавьте номер в черный список</b>, если это оказался рекламный робот или мошенники.</li>
                </ol>
            </div>
        `;
    }

    resBox.style.display = 'block';
    resBox.innerHTML = `
        <div class="safety-meter" style="color: ${color};">${iconSvg}${title} (Безопасность: ${safetyPercent}%)</div>
        <p>${details}</p>
        ${actionGuide}
    `;
}

const svgIcons = {
    scammer: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line><path d="M9 15c.83-.67 2-1 3-1s2.17.33 3 1"></path></svg>`,
    tip: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    win: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
    warn: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
};

const categoryTrainingData = {
    banks: {
        dialogue: [
            {
                scammerText: "Здравствуйте! Служба финансового мониторинга. Прямо сейчас с вашего счета пытаются списать 45 000 рублей. Вы подтверждаете перевод?",
                options: [
                    { text: "Нет! Что нужно срочно сделать, чтобы отменить?!", riskDelta: +30, tip: "Ошибка: паника отдает контроль мошеннику." },
                    { text: "Я сам сейчас зайду в приложение банка и проверю.", riskDelta: -15, tip: "Хорошо: проверка через официальное приложение — верный шаг." },
                    { text: "Я не обсуждаю это по входящему звонку. Перезвоню в банк сам.", riskDelta: -25, tip: "Идеально! Вы сразу прервали схему обмана." }
                ]
            },
            {
                scammerText: "В приложении операция еще в буфере! Чтобы робот заблокировал списание, продиктуйте 4 цифры из СМС!",
                options: [
                    { text: "Сейчас посмотрю... Код 4829, только отмените!", riskDelta: +50, tip: "Критическая ошибка! Код из СМС — это ключ от вашего счета." },
                    { text: "В СМС написано никому не говорить код.", riskDelta: -10, tip: "Верно подмечено, но пора класть трубку." },
                    { text: "Коды из СМС запрещено называть. Разговор окончен.", riskDelta: -30, tip: "Безупречно! Настоящий банк никогда не спрашивает коды." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: вызвать тревогу за деньги, чтобы жертва не положила трубку.",
                victimStart: "Алло, слушаю? Кто это?",
                options: [
                    { text: "Привет, переведи мне деньги на карту.", victimReply: "Бред какой-то, кладу трубку.", success: false, explanation: "В лоб мошенники не действуют — нужна легенда." },
                    { text: "Служба безопасности банка. Фиксируем попытку списания всех ваших средств.", victimReply: "В смысле списания?! Я ничего не переводил! Что делать?", success: true, explanation: "Страх потери денег мгновенно отключает критическое мышление." }
                ]
            },
            {
                goal: "Цель: выманить код из СМС, замаскировав кражу под защиту.",
                victimStart: "Мне пришло СМС с кодом, но там написано никому не сообщать...",
                options: [
                    { text: "Это автоматическая приписка. Продиктуйте цифры для отмены перевода!", victimReply: "А, ну если для отмены... Записывайте: 7492.", success: true, explanation: "Подмена смысла: код списания выдают за «код отмены»." },
                    { text: "Тогда просто продиктуйте пароль от личного кабинета.", victimReply: "Пароль я тем более не скажу! До свидания.", success: false, explanation: "Прямой запрос пароля сразу пугает жертву." }
                ]
            }
        ]
    },

    messengers: {
        dialogue: [
            {
                scammerText: "Привет! Проголосуй, пожалуйста, за мою племянницу в конкурсе рисунков, не хватает 2 голосов! Вот ссылка: vote-kids-art.ru",
                options: [
                    { text: "Конечно, сейчас перейду и введу номер с кодом!", riskDelta: +50, tip: "Ловушка! Ввод кода из Telegram на стороннем сайте мгновенно угоняет аккаунт." },
                    { text: "А как зовут твою племянницу и в какой школе она учится?", riskDelta: -20, tip: "Отличный контрольный вопрос! Взломщик сразу посыплется на деталях." },
                    { text: "Я не перехожу по подозрительным ссылкам. Позвоню тебе лично.", riskDelta: -30, tip: "Идеально! Аккаунт друга явно взломан." }
                ]
            },
            {
                scammerText: "Да некогда объяснять, голосование через 5 минут закроется! Там просто номер телефона ввести и код из ТГ!",
                options: [
                    { text: "Ладно, выручаю по дружбе, уже ввожу код...", riskDelta: +50, tip: "Критическая ошибка! Вы отдали доступ к своей переписке." },
                    { text: "Никаких кодов для голосований не бывает. Блокирую чат.", riskDelta: -30, tip: "Верно! Авторизация через код мессенджера на левых сайтах — 100% фишинг." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: заставить друга поверить, что пишет реальный знакомый.",
                victimStart: "Привет! Что случилось?",
                options: [
                    { text: "Перейди по фишинговой ссылке и отдай мне свой аккаунт.", victimReply: "Ты взломан, кидаю жалобу.", success: false, explanation: "Слишком очевидно, жертва сразу распознает взлом." },
                    { text: "Привет! Выручи пожалуйста, племянница участвует в конкурсе, не хватает 1 голоса!", victimReply: "О, привет! Конечно помогу, а куда нажимать?", success: true, explanation: "Использование доверия и просьбы о мелкой помощи — классика взлома мессенджеров." }
                ]
            },
            {
                goal: "Цель: убедить жертву ввести код авторизации на фишинговом сайте.",
                victimStart: "Сайт просит мой номер и код из самого Telegram. Это безопасно?",
                options: [
                    { text: "Да, это защита от накрутки ботов, я сам так только что голосовал!", victimReply: "А, ну раз ты сам пробовал, сейчас введу...", success: true, explanation: "Ложное социальное доказательство усыпляет бдительность." },
                    { text: "Нет, это сайт для кражи аккаунтов.", victimReply: "Спасибо за честность, закрываю.", success: false, explanation: "Провал для злоумышленника." }
                ]
            }
        ]
    },

    gaming: {
        dialogue: [
            {
                scammerText: "Йоу! Нашел баг на бесплатные 5000 монет и редкий скин! Могу закинуть тебе на аккаунт, кидай логин и код подтверждения с почты.",
                options: [
                    { text: "Круто! Держи логин и код, закидывай скорее!", riskDelta: +50, tip: "Ошибка: с кодом с почты злоумышленник сменит пароль и заберет инвентарь." },
                    { text: "За баги банят аккаунт, да и коды от почты я никому не даю.", riskDelta: -30, tip: "Отлично! Бесплатная валюта от незнакомцев — главная приманка в играх." },
                    { text: "Отправь официальным подарком внутри игры без входа в мой профиль.", riskDelta: -25, tip: "Верно! Для получения подарка не нужен доступ к аккаунту." }
                ]
            },
            {
                scammerText: "Да внутри игры комиссия большая, а через сайт game-free-drop.xyz за секунду придет! Просто войди там!",
                options: [
                    { text: "Ладно, сейчас введу там логин и пароль от игры.", riskDelta: +50, tip: "Ловушка! Это фишинговая копия сайта для кражи паролей." },
                    { text: "Домен левый, в аккаунт я вхожу только через официальный лаунчер.", riskDelta: -30, tip: "Идеально! Проверка адресной строки спасла ваш аккаунт." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: зацепить геймера обещанием редкой награды.",
                victimStart: "Привет, мы знакомы? Чего хотел?",
                options: [
                    { text: "Отдай мне свой пароль от игрового аккаунта.", victimReply: "Иди гуляй, кидаю в ЧС.", success: false, explanation: "Провал: в лоб пароли никто не отдает." },
                    { text: "Привет! У меня лишний промокод на закрытую раздачу редкого скина, могу отдать тебе!", victimReply: "Серьезно?! Круто, а как его активировать?", success: true, explanation: "Желание получить редкий предмет отключает осторожность." }
                ]
            },
            {
                goal: "Цель: заманить игрока на поддельный сайт авторизации.",
                victimStart: "В самой игре этот промокод не работает, пишет ошибку.",
                options: [
                    { text: "Его нужно вводить на специальном сайте партнеров, вот ссылка, там просто войди в аккаунт.", victimReply: "Понял, сейчас введу свой логин и пароль там!", success: true, explanation: "Фишинговая страница имитирует окно входа в игру и ворует данные." },
                    { text: "Значит промокод просрочен, забудь.", victimReply: "Ну ладно, бывает.", success: false, explanation: "Провал для мошенника." }
                ]
            }
        ]
    },
    shopping: {
        dialogue: [
            {
                scammerText: "Добрый день! Беру товар без торга. Я уже оформил безопасную доставку, перейдите по ссылке в чате и введите данные карты, чтобы получить деньги!",
                options: [
                    { text: "Отлично, сейчас перейду и введу номер карты и CVV-код!", riskDelta: +50, tip: "Критическая ошибка! Продавец НИКОГДА не вводит CVV-код для получения оплаты." },
                    { text: "Оплата проходит внутри приложения без перехода по внешним ссылкам.", riskDelta: -30, tip: "Безупречно! Увод в мессенджер и левая ссылка — главный признак скама." },
                    { text: "Давайте встретимся лично и рассчитаемся при передаче товара.", riskDelta: -20, tip: "Хороший вариант: мошенники сразу отказываются от личной встречи." }
                ]
            },
            {
                scammerText: "У меня приложение глючит, ссылка официальная! И на карте должно быть не меньше стоимости товара для проверки!",
                options: [
                    { text: "Понял, сейчас пополню карту и введу данные на той странице.", riskDelta: +50, tip: "Ловушка! Требование иметь баланс на карте при продаже — 100% кража денег." },
                    { text: "При продаже деньги приходят мне, а не списываются. Завершаю диалог.", riskDelta: -30, tip: "Абсолютно верно! Вы распознали поддельную форму оплаты." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: увести продавца с защищенной площадки в обычный мессенджер.",
                victimStart: "Здравствуйте! Товар еще в наличии.",
                options: [
                    { text: "Напишите мне в Telegram, здесь фото не грузятся, я сразу оформлю доставку.", victimReply: "Хорошо, сейчас напишу вам в ТГ.", success: true, explanation: "Вне площадки встроенные фильтры не могут заблокировать фишинговую ссылку." },
                    { text: "Пришлите данные вашей карты прямо сюда в чат.", victimReply: "Чат площадки заблокировал ваше сообщение.", success: false, explanation: "Встроенная защита маркетплейсов сразу ловит такие попытки." }
                ]
            },
            {
                goal: "Цель: заставить продавца ввести реквизиты карты на фейковой странице.",
                victimStart: "А зачем сайт просит указать баланс моей карты и трехзначный код с оборота?",
                options: [
                    { text: "Это стандартная проверка банка, деньги не спишутся!", victimReply: "А, ну раз для проверки... Сейчас введу.", success: true, explanation: "Для получения перевода нужен ТОЛЬКО номер карты или телефон. CVV нужен только для списания!" },
                    { text: "Потому что я хочу списать с нее все деньги.", victimReply: "Мошенник! Блокирую.", success: false, explanation: "Провал для злоумышленника." }
                ]
            }
        ]
    },

    jobs: {
        dialogue: [
            {
                scammerText: "Привет! Нужен помощник для работы из дома: зарплата 4 000 рублей ежедневно! Задача — принимать переводы на свою карту и отправлять дальше.",
                options: [
                    { text: "Супер, легкие деньги! Куда скинуть номер моей карты?", riskDelta: +50, tip: "Опасность! Это дропперство — участие в отмывании украденных денег." },
                    { text: "Почему компания не использует свой расчетный счет для переводов?", riskDelta: -20, tip: "Правильный вопрос! Легальный бизнес не гоняет деньги через чужие карты." },
                    { text: "Это схема с дропперами. Отказываюсь и отправляю жалобу.", riskDelta: -30, tip: "Идеально! Вы защитили себя от проблем с законом." }
                ]
            },
            {
                scammerText: "У нас просто лимиты по налогам, всё легально! За каждый перевод оставляешь себе 10% сразу!",
                options: [
                    { text: "Ну раз 10% сразу мне, то я согласен!", riskDelta: +50, tip: "Ловушка! Полиция придет именно к владельцу карты — к вам." },
                    { text: "Оправдание про лимиты — стандартная сказка мошенников. Не интересно.", riskDelta: -30, tip: "Верно! Легких денег за «транзит» чужих средств не бывает." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: привлечь подростка или студента обещанием легкого заработка.",
                victimStart: "Здравствуйте, увидел объявление о подработке. Что нужно делать?",
                options: [
                    { text: "Нужно отмывать украденные деньги через вашу карту.", victimReply: "Вы с ума сошли? До свидания.", success: false, explanation: "Провал: мошенники никогда не называют вещи своими именами." },
                    { text: "Работа удаленная, 1 час в день, оплата 3500 ₽ сразу на карту! Просто помогать с переводами.", victimReply: "Звучит круто! А опыт работы нужен?", success: true, explanation: "Завышенная оплата за примитивные действия — главный маркер нелегальных схем." }
                ]
            },
            {
                goal: "Цель: усыпить подозрения жертвы по поводу легальности переводов.",
                victimStart: "А это точно законно? Почему нельзя переводить напрямую?",
                options: [
                    { text: "Конечно законно, мы крупный обменник, просто так быстрее для клиентов, бери 5% себе!", victimReply: "Понял, тогда присылайте реквизиты, я готов.", success: true, explanation: "Жертва становится дроппером и берет на себя юридическую ответственность." },
                    { text: "Нет, это незаконно, но деньги хорошие.", victimReply: "Нет, спасибо, мне проблемы не нужны.", success: false, explanation: "Провал для вербовщика." }
                ]
            }
        ]
    },

    qr_wifi: {
        dialogue: [
            {
                scammerText: "Уведомление сети Free_Cafe_WiFi: Для доступа к бесплатному интернету пройдите авторизацию через ваш аккаунт Telegram или Госуслуги.",
                options: [
                    { text: "Удобно, сейчас введу пароль от Госуслуг для доступа.", riskDelta: +50, tip: "Критическая ошибка! Авторизация в кафе бывает только по номеру телефона, но не через Госуслуги." },
                    { text: "Почему бесплатный Wi-Fi просит доступ к Госуслугам? Отключаюсь.", riskDelta: -30, tip: "Отлично! Это поддельная точка доступа для кражи паролей." },
                    { text: "Использую мобильный интернет вместо подозрительной сети.", riskDelta: -25, tip: "Верно! В общественных местах безопаснее мобильная связь." }
                ]
            },
            {
                scammerText: "На столике наклеен стикер с QR-кодом: «Оплатите счет со скидкой 30%» (ведет на pay-cafe-discount.ru).",
                options: [
                    { text: "О, скидка 30%! Сейчас отсканирую и введу данные карты.", riskDelta: +50, tip: "Ловушка! Мошенники клеят поддельные QR-коды поверх настоящих." },
                    { text: "Уточню у официанта, работает ли у них оплата по этому QR-коду.", riskDelta: -30, tip: "Безупречно! Проверка у сотрудника сразу выявляет поддельную наклейку." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: заставить посетителя кафе подключиться к поддельной Wi-Fi сети.",
                victimStart: "Так, надо подключиться к интернету в торговом центре...",
                options: [
                    { text: "Создать сеть с именем «Hacker_Sniffer_Free».", victimReply: "Ну уж нет, к такой сети я не подключусь.", success: false, explanation: "Название должно вызывать доверие." },
                    { text: "Создать открытую сеть без пароля «Mall_Free_WiFi_5G».", victimReply: "О, бесплатный Wi-Fi без пароля, подключаюсь!", success: true, explanation: "Открытые сети со знакомыми названиями легко собирают трафик." }
                ]
            },
            {
                goal: "Цель: выманить учетные данные через страницу входа.",
                victimStart: "Открылось окно входа, просит авторизоваться через мессенджер...",
                options: [
                    { text: "Показать форму с надписью «Подтвердите личность по закону о связи».", victimReply: "А, ну раз по закону, сейчас введу логин и код...", success: true, explanation: "Фишинговый портал перехватывает сессию мессенджера." },
                    { text: "Показать сообщение «Введите пин-код от банковской карты».", victimReply: "Зачем Wi-Fi пин-код от карты? Закрываю.", success: false, explanation: "Слишком грубая подделка." }
                ]
            }
        ]
    },
    deepfakes: {
        dialogue: [
            {
                scammerText: "В Telegram пришло голосовое голосом вашего друга: «Слушай, я тут в аварию попал, телефон разбился, пишу с чужого. Срочно скинь 15 000 на эту карту!»",
                options: [
                    { text: "Голос точно его! Срочно перевожу деньги!", riskDelta: +50, tip: "Ошибка: нейросети легко подделывают голос по 10-секундному голосовому из соцсетей." },
                    { text: "Наберу другу на его обычный сотовый номер, чтобы проверить.", riskDelta: -30, tip: "Идеально! Контрольный звонок по обычной связи разоблачает дипфейк." },
                    { text: "Задам вопрос, ответ на который знает только он.", riskDelta: -25, tip: "Отличный прием! Секретный вопрос ставит мошенников в тупик." }
                ]
            },
            {
                scammerText: "Трубку не бери, я в больнице, говорить не могу! Давай быстрее переводи!",
                options: [
                    { text: "Раз в больнице, не буду звонить, отправляю перевод.", riskDelta: +50, tip: "Ловушка! Отказ от звонка и давление срочностью — 100% признак обмана." },
                    { text: "Всё равно позвоню на старый номер и его близким.", riskDelta: -30, tip: "Верно! Вы не поддались на эмоциональный шантаж." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: объяснить жертве, почему «друг» пишет с незнакомого аккаунта.",
                victimStart: "Привет! А почему ты пишешь с нового номера?",
                options: [
                    { text: "Я мошенник, украл голос твоего друга.", victimReply: "Понятно, блокирую.", success: false, explanation: "Провал: нужна правдоподобная легенда." },
                    { text: "Телефон разбил, симку еще не восстановил, выручи срочно переводом до вечера!", victimReply: "Ого, сочувствую! А сколько нужно?", success: true, explanation: "Легенда о сломанном телефоне объясняет, почему нельзя позвонить." }
                ]
            },
            {
                goal: "Цель: убедить жертву, что пишет действительно знакомый человек.",
                victimStart: "Скинь голосовое, а то мало ли кто пишет...",
                options: [
                    { text: "Отправить сгенерированное голосовое «Брат, реально спешу, выручай!»", victimReply: "Голос твой, без вопросов, скидываю деньги!", success: true, explanation: "Короткие общие фразы легче всего подделать. Всегда перезванивайте сами!" },
                    { text: "Отказаться и написать «Не могу записывать».", victimReply: "Тогда без звонка ничего не переведу.", success: false, explanation: "Жертва проявила бдительность." }
                ]
            }
        ]
    },

    delivery: {
        dialogue: [
            {
                scammerText: "СМС от СДЭК: Ваша посылка №84920 приостановлена из-за неточного адреса. Оплатите 39 ₽ за повторную доставку: cdek-info-pay.ru",
                options: [
                    { text: "Всего 39 рублей, проще оплатить по ссылке.", riskDelta: +50, tip: "Ловушка! Сумма маленькая специально, чтобы вы ввели все данные карты." },
                    { text: "Официальный сайт пишется cdek.ru. Удаляю СМС.", riskDelta: -30, tip: "Идеально! Проверка доменного имени сразу выявила фишинг." },
                    { text: "Зайду в официальное приложение СДЭК и проверю трек-номер там.", riskDelta: -25, tip: "Отлично! Никогда не переходите по ссылкам из СМС." }
                ]
            },
            {
                scammerText: "Звонит «курьер»: Я у подъезда, но чтобы вручить посылку, назовите код подтверждения из СМС!",
                options: [
                    { text: "Сейчас продиктую код, заносите посылку!", riskDelta: +50, tip: "Критическая ошибка! Под видом кода курьера вы диктуете код от Госуслуг или банка." },
                    { text: "Никаких курьеров я не вызывал и коды называть не буду.", riskDelta: -30, tip: "Безупречно! Вы распознали схему с фейковой доставкой." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: заставить человека поверить, что ему идет посылка.",
                victimStart: "Алло, доставка? Я вроде ничего не заказывал...",
                options: [
                    { text: "Это посылка от мошенников, скажите код из СМС.", victimReply: "Кладу трубку.", success: false, explanation: "Провал: нужно объяснить, откуда посылка." },
                    { text: "На ваше имя оформлена оплаченная посылка из налоговой, нужно подтвердить вручение!", victimReply: "Из налоговой? А что нужно сделать?", success: true, explanation: "Упоминание государственных писем заставляет человека заинтересоваться." }
                ]
            },
            {
                goal: "Цель: получить код от Госуслуг под видом «номера талона курьера».",
                victimStart: "Мне пришел код, но в сообщении написано «Госуслуги»...",
                options: [
                    { text: "Да, у нас единая система идентификации, продиктуйте 4 цифры для курьера!", victimReply: "А, ну раз единая система... Записывайте: 9104.", success: true, explanation: "Классическая схема взлома Госуслуг через «курьера»." },
                    { text: "Ой, это не тот код, извините.", victimReply: "Понятно, до свидания.", success: false, explanation: "Провал для мошенника." }
                ]
            }
        ]
    },

    gov: {
        dialogue: [
            {
                scammerText: "Здравствуйте! Оператор сотовой связи. Срок действия вашей сим-карты истекает сегодня в 18:00. Назовите код из СМС для бесплатного продления договора.",
                options: [
                    { text: "Ой, не надо отключать номер! Сейчас продиктую код из СМС...", riskDelta: +50, tip: "Критическая ошибка! Договоры на сим-карты бессрочны. Код нужен мошенникам для входа в ваши Госуслуги." },
                    { text: "Договоры на связь бессрочны, а коды из СМС я никому не называю. Кладу трубку.", riskDelta: -30, tip: "Безупречно! Вы сразу раскусили одну из самых частых телефонных схем." },
                    { text: "Я сам зайду в официальное приложение оператора и проверю статус номера.", riskDelta: -20, tip: "Хорошо: проверка через официальное приложение всегда безопасна." }
                ]
            },
            {
                scammerText: "Ваш отказ зафиксирован! Прямо сейчас злоумышленники оформляют на вас кредит через Госуслуги! Срочно переведите сбережения на резервный счет!",
                options: [
                    { text: "Какой кошмар! Диктуйте номер резервного счета, я перевожу!", riskDelta: +50, tip: "Ловушка! Никаких резервных счетов не существует — это прямой перевод мошенникам." },
                    { text: "Угрозы и запугивание — признак мошенников. Сбрасываю вызов и проверяю Госуслуги сам.", riskDelta: -30, tip: "Идеально! Вы сохранили спокойствие и не попались на запугивание." }
                ]
            }
        ],
        scammerRole: [
            {
                goal: "Цель: напугать жертву потерей номера телефона, к которому привязаны все банки.",
                victimStart: "Алло, здравствуйте! А что случилось с моим номером?",
                options: [
                    { text: "Мы мошенники, хотим зайти в ваши Госуслуги.", victimReply: "Кладу трубку и блокирую.", success: false, explanation: "Провал: в лоб мошенники никогда не работают." },
                    { text: "Сегодня истекает срок действия вашей сим-карты, через час номер заблокируют навсегда!", victimReply: "Как заблокируют?! У меня к нему всё привязано! Как продлить?", success: true, explanation: "Страх потерять доступ к номеру телефона заставляет людей забыть, что договоры связи бессрочны." }
                ]
            },
            {
                goal: "Цель: получить 4 цифры для входа в личный кабинет жертвы.",
                victimStart: "Мне пришло СМС с кодом, это для продления?",
                options: [
                    { text: "Да, это электронная подпись договора, назовите цифры робот-системе!", victimReply: "Понял, записывайте: 5183.", success: true, explanation: "Подмена смысла: код восстановления пароля выдают за «подпись договора»." },
                    { text: "Нет, это код от ваших Госуслуг.", victimReply: "Тогда я ничего не скажу! До свидания.", success: false, explanation: "Провал для злоумышленника." }
                ]
            }
        ]
    }
};

let currentStep = 0;
let panicLevel = 35;

function getActiveCategoryData() {
    if (typeof currentCategory !== 'undefined' && categoryTrainingData[currentCategory]) {
        return categoryTrainingData[currentCategory];
    }
    return categoryTrainingData.banks;
}
function renderDialogueStep() {
    const area = document.getElementById('edu-interactive-area');
    if (!area) return;

    const dialogueList = getActiveCategoryData().dialogue;

    if (currentStep >= dialogueList.length) {
        const isWin = panicLevel <= 35;
        area.innerHTML = `
            <div style="text-align:center; padding:14px;">
                <h4 style="color:${isWin ? '#22c55e' : '#eab308'}; margin-bottom:10px; font-size:17px;">
                    ${isWin ? svgIcons.win + 'Победа! Вы раскусили мошенника в этой теме' : svgIcons.warn + 'Тренировка завершена, но уровень риска был высоким'}
                </h4>
                <p style="font-size:13.5px; color:#cbd5e1; margin-bottom:16px; line-height:1.5;">
                    Главный вывод: при любом давлении срочностью или запросе кодов из СМС сразу прерывайте диалог и перепроверяйте информацию.
                </p>
                <button class="edu-mode-btn active-blue" onclick="currentStep=0; panicLevel=35; renderDialogueStep();">Пройти диалог заново</button>
            </div>
        `;
        return;
    }

    const stepData = dialogueList[currentStep];
    area.innerHTML = `
        <div class="panic-meter-wrap">
            <div class="panic-label">
                <span>Шаг ${currentStep + 1} из ${dialogueList.length} · Индикатор риска обмана:</span>
                <b>${panicLevel}%</b>
            </div>
            <div class="panic-track"><div class="panic-fill" style="width:${panicLevel}%"></div></div>
        </div>
        <div class="chat-history" id="chat-log">
            <div class="msg-scammer">${svgIcons.scammer}<b>Собеседник:</b> ${stepData.scammerText}</div>
        </div>
        <div class="choice-buttons" id="chat-choices">
            ${stepData.options.map((opt, idx) => `
                <button class="choice-btn" onclick="handleDialogueChoice(${idx})">${opt.text}</button>
            `).join('')}
        </div>
    `;
}

function handleDialogueChoice(optionIdx) {
    const dialogueList = getActiveCategoryData().dialogue;
    const stepData = dialogueList[currentStep];
    const chosen = stepData.options[optionIdx];
    panicLevel = Math.max(5, Math.min(100, panicLevel + chosen.riskDelta));

    const log = document.getElementById('chat-log');
    log.innerHTML += `
        <div class="msg-user">${chosen.text}</div>
        <div class="msg-tip">${svgIcons.tip}<b>Разбор шага:</b> ${chosen.tip}</div>
    `;
    document.querySelector('.panic-fill').style.width = `${panicLevel}%`;
    document.querySelector('.panic-label b').innerText = `${panicLevel}%`;

    const isLast = currentStep + 1 >= dialogueList.length;
    document.getElementById('chat-choices').innerHTML = `
        <button class="edu-mode-btn active-blue" style="text-align:center;" onclick="currentStep++; renderDialogueStep();">
            ${isLast ? 'Завершить диалог и посмотреть итог' : 'Следующий шаг диалога'}
        </button>
    `;
}

function renderScammerRoleStep() {
    const area = document.getElementById('edu-interactive-area');
    if (!area) return;

    const scammerList = getActiveCategoryData().scammerRole;

    if (currentStep >= scammerList.length) {
        area.innerHTML = `
            <div style="text-align:center; padding:14px;">
                <h4 style="color:#38bdf8; margin-bottom:10px; font-size:17px;">
                    ${svgIcons.win}Анти-симулятор пройден: логика обмана в этой теме раскрыта
                </h4>
                <p style="font-size:13.5px; color:#cbd5e1; margin-bottom:16px; line-height:1.5;">
                    Вы увидели, как строится манипуляция со стороны злоумышленника. Теперь в реальной жизни вы распознаете эти уловки с первых секунд.
                </p>
                <button class="edu-mode-btn active-red" onclick="currentStep=0; renderScammerRoleStep();">Пройти заново</button>
            </div>
        `;
        return;
    }

    const data = scammerList[currentStep];
    area.innerHTML = `
        <div style="color:#f87171; font-weight:700; font-size:13.5px; margin-bottom:12px;">
            ${svgIcons.scammer}${data.goal}
        </div>
        <div class="chat-history" id="scammer-chat-log" style="max-height: 260px;">
            <div class="msg-victim"><b>Человек:</b> ${data.victimStart}</div>
        </div>
        <div id="scammer-feedback" style="margin-bottom:12px;"></div>
        <div class="choice-buttons" id="scammer-choices">
            ${data.options.map((opt, idx) => `
                <button class="choice-btn" onclick="handleScammerRoleChoice(${idx})">${opt.text}</button>
            `).join('')}
        </div>
    `;
}

function handleScammerRoleChoice(idx) {
    const scammerList = getActiveCategoryData().scammerRole;
    const data = scammerList[currentStep];
    const chosen = data.options[idx];
    const chatLog = document.getElementById('scammer-chat-log');

    chatLog.innerHTML += `
        <div class="msg-role-scammer">${svgIcons.scammer}<b>Вы (Мошенник):</b> ${chosen.text}</div>
        <div class="msg-victim"><b>Человек:</b> ${chosen.victimReply}</div>
    `;
    chatLog.scrollTop = chatLog.scrollHeight;

    document.getElementById('scammer-feedback').innerHTML = `
        <div class="msg-tip" style="border-color:${chosen.success ? '#22c55e' : '#ef4444'}; color:#f8fafc;">
            ${svgIcons.tip}<b>Разбор приема:</b> ${chosen.explanation}
        </div>
    `;

    const isLast = currentStep + 1 >= scammerList.length;
    document.getElementById('scammer-choices').innerHTML = `
        <button class="edu-mode-btn active-red" style="text-align:center;" onclick="currentStep++; renderScammerRoleStep();">
            ${isLast ? 'Завершить симуляцию и посмотреть вывод' : 'Следующий шаг диалога'}
        </button>
    `;
}




function resetToModesHub() {
    const hub = document.getElementById('modes-hub');
    const trainerBox = document.getElementById('standalone-trainer-box');
    const cluesBox = document.getElementById('clues-gameplay-box');
    const backBtn = document.getElementById('back-to-modes-btn');

    if (hub) hub.style.display = 'block';
    if (trainerBox) trainerBox.style.display = 'none';
    if (cluesBox) cluesBox.style.display = 'none';
    if (backBtn) backBtn.style.display = 'none';
}

function selectTrainingMode(mode) {
    const hub = document.getElementById('modes-hub');
    const trainerBox = document.getElementById('standalone-trainer-box');
    const cluesBox = document.getElementById('clues-gameplay-box');
    const backBtn = document.getElementById('back-to-modes-btn');
    const titleEl = document.getElementById('trainer-mode-title');

    hub.style.display = 'none';
    backBtn.style.display = 'inline-block';

    if (mode === 'clues') {
        trainerBox.style.display = 'none';
        cluesBox.style.display = 'grid';
    } else if (mode === 'dialogue') {
        cluesBox.style.display = 'none';
        trainerBox.style.display = 'block';
        titleEl.innerText = 'Режим 2: Разговор с мошенником';
        titleEl.style.color = '#38bdf8';
        currentStep = 0;
        panicLevel = 35;
        renderDialogueStep();
    } else if (mode === 'scammer') {
        cluesBox.style.display = 'none';
        trainerBox.style.display = 'block';
        titleEl.innerText = 'Режим 3: Стать мошенником';
        titleEl.style.color = '#f87171';
        currentStep = 0;
        renderScammerRoleStep();
    }
}
// --- КОНСТРУКТОР ЛОВУШЕК СО ССЫЛКОЙ ДЛЯ ДРУГА (БЕЗ СЕРВЕРА) ---

function openTrapBuilder() {
    document.getElementById('trap-builder-modal').style.display = 'flex';
    document.getElementById('trap-link-result').style.display = 'none';
}

function closeTrapBuilder() {
    document.getElementById('trap-builder-modal').style.display = 'none';
}

// Безопасное кодирование русского текста в URL-safe Base64
function encodeBase64Unicode(str) {
    const base64 = btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode('0x' + p1)));
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Unicode(str) {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
        base64 += '=';
    }
    return decodeURIComponent(Array.prototype.map.call(atob(base64), c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
}


let lastCreatedTrapObj = null;

function generateTrapLink() {
    const sender = document.getElementById('trap-sender').value.trim() || "Неизвестный отправитель";
    const text = document.getElementById('trap-text').value.trim();
    const clue = document.getElementById('trap-clue').value.trim();
    const reason = document.getElementById('trap-reason').value.trim() || "Это характерный прием социальной инженерии!";

    if (!text || !clue) {
        alert('Заполните хотя бы текст сообщения и слово-улику!');
        return;
    }

    if (!text.toLowerCase().includes(clue.toLowerCase())) {
        alert(`Слово-улика «${clue}» должно присутствовать внутри текста сообщения!`);
        return;
    }

    lastCreatedTrapObj = { sender, text, clue, reason };
    const encoded = encodeBase64Unicode(JSON.stringify(lastCreatedTrapObj));
    const baseUrl = window.location.href.split('?')[0];
    const fullUrl = `${baseUrl}?trap=${encoded}`;

    document.getElementById('generated-trap-url').value = fullUrl;
    document.getElementById('trap-link-result').style.display = 'block';
}

function copyTrapLink() {
    const urlInput = document.getElementById('generated-trap-url');
    urlInput.select();
    navigator.clipboard.writeText(urlInput.value);
    alert('Ссылка скопирована! Отправьте её другу в мессенджер.');
}

function launchCustomTrapNow() {
    closeTrapBuilder();
    if (lastCreatedTrapObj) {
        startCustomTrapScenario(lastCreatedTrapObj);
    }
}

// Запуск пользовательского сценария на экране смартфона
function startCustomTrapScenario(trapData) {
    showScreen('game-screen');

    // Сразу открываем экран смартфона (Режим 1), минуя сетку выбора
    const hub = document.getElementById('modes-hub');
    const trainerBox = document.getElementById('standalone-trainer-box');
    const cluesBox = document.getElementById('clues-gameplay-box');
    const backBtn = document.getElementById('back-to-modes-btn');

    if (hub) hub.style.display = 'none';
    if (trainerBox) trainerBox.style.display = 'none';
    if (cluesBox) cluesBox.style.display = 'grid';
    if (backBtn) backBtn.style.display = 'none';

    document.getElementById('sender-name').innerText = trapData.sender;
    document.getElementById('sender-sub').innerText = "пользовательская ловушка от друга";
    document.getElementById('clues-found').innerText = "0";
    document.getElementById('clues-total').innerText = "1";
    document.getElementById('found-clues-list').innerHTML = "";
    let customTimeLeft = 120;
    const timerEl = document.getElementById('timer');
    timerEl.innerText = `⏱ ${customTimeLeft}с`;
    if (window.customTrapTimer) clearInterval(window.customTrapTimer);
    window.customTrapTimer = setInterval(() => {
        customTimeLeft--;
        timerEl.innerText = `⏱ ${customTimeLeft}с`;
        if (customTimeLeft <= 0) {
            clearInterval(window.customTrapTimer);
            alert('Время вышло! Мошенники часто давят срочностью, чтобы вы не успели подумать.');
            exitToMenu();
        }
    }, 1000);



    // Подсвечиваем кликабельную улику в тексте
    const regex = new RegExp(`(${trapData.clue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i');
    const htmlMessage = trapData.text.replace(regex, `<span class="clue-word" onclick="revealCustomClue(this, '${trapData.reason.replace(/'/g, "\\'")}')">$1</span>`);

    document.getElementById('message-box').innerHTML = htmlMessage;
    document.getElementById('choices-box').innerHTML = `
        <button class="choice-btn" onclick="alert('Верно! Вы не повелись на ловушку друга.'); exitToMenu();">Заблокировать и не отвечать</button>
        <button class="choice-btn" onclick="alert('Осторожно! В реальной жизни это привело бы к потере данных.');">Выполнить просьбу</button>
    `;
}

function revealCustomClue(el, reason) {
    if (el.classList.contains('found')) return;
    el.classList.add('found');
    el.style.background = 'rgba(239, 68, 68, 0.3)';
    el.style.borderBottom = '2px solid #ef4444';
    document.getElementById('clues-found').innerText = "1";
    document.getElementById('found-clues-list').innerHTML = `
        <div class="msg-tip" style="margin-bottom: 10px;">
            ${svgIcons.win}<b>Улика найдена!</b> ${reason}
        </div>
    `;
}

// Автоматическая проверка: открыли ли сайт по ссылке от друга (?trap=...)
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const trapParam = params.get('trap');
    if (trapParam) {
        try {
            const decodedObj = JSON.parse(decodeBase64Unicode(trapParam));
            setTimeout(() => startCustomTrapScenario(decodedObj), 300);
        } catch (e) {
            console.error('Ошибка чтения ссылки ловушки:', e);
        }
    }
});
