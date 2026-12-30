const pair = (ru, en) => ({ ru, en });

// These follow-up leads unlock only after the first failed accusation on hard difficulty.
export const hardFollowups = {
  'case-01': {
    personId: 'elena',
    interview: {
      question: pair('Кто менял время отключения?', 'Who changed the blackout time?'),
      answer: pair(
        'В распечатанной программе стояло 20:15. Позже в журнале появился отдельный перенос команды на 20:14, но ведущих об этом не предупредили.',
        'The printed program said 20:15. Later, the log showed a separate change moving the command to 20:14, but the presenters were not told.',
      ),
      tag: pair('Поздняя правка программы', 'Late program revision'),
    },
    evidence: {
      id: 'hard-followup-01',
      title: pair('Лист правок пульта', 'Control panel revision sheet'),
      summary: pair(
        'Время команды перенесли после печати программы.',
        'The command time changed after the program was printed.',
      ),
      details: pair(
        'В журнале сохранена правка команды отключения с 20:15 на 20:14. Запись сделана за несколько минут до показа под служебным профилем; имя пользователя в распечатке отсутствует.',
        'The log preserves a change moving the blackout command from 20:15 to 20:14. It was made minutes before the show under a staff profile; the printout does not show a user name.',
      ),
      conclusion: pair(
        'Изменение подтверждено, но его нужно сопоставить с доступом и ключами.',
        'The change is confirmed, but it must be compared with access and key records.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '20:12',
      icon: '◷',
    },
  },
  'case-02': {
    personId: 'nadya',
    interview: {
      question: pair('Тишина была частью программы?', 'Was the silence part of the program?'),
      answer: pair(
        'Нет. В сценарии был короткий переход между блоками, но не пауза на 74 секунды. Я заметила её только после эфира.',
        'No. The script had a short transition between segments, but no 74-second pause. I noticed it only after the broadcast.',
      ),
      tag: pair('Пауза вне сценария', 'Unscripted pause'),
    },
    evidence: {
      id: 'hard-followup-02',
      title: pair('Черновой журнал эфира', 'Broadcast draft log'),
      summary: pair(
        'Пауза внесена после утверждения сценария.',
        'The pause was added after the script was approved.',
      ),
      details: pair(
        'В рабочей копии эфира отметки о паузе нет. В экспортированной версии она появилась после входа в архивную сессию; точное время совпадает с пропажей катушки.',
        'The working broadcast copy has no pause. It appears in the exported version after an archive session was opened; its timing matches the reel’s disappearance.',
      ),
      conclusion: pair(
        'Пауза была внесена вручную, но сама запись не называет исполнителя.',
        'The pause was inserted manually, but the record does not identify who did it.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '21:16',
      icon: '◷',
    },
  },
  'case-03': {
    personId: 'igor',
    interview: {
      question: pair('Кто перезапустил камеру?', 'Who restarted the camera?'),
      answer: pair(
        'Команда пришла с терминала поста охраны. Сам перезапуск можно было запустить удалённо, поэтому одного журнала недостаточно, чтобы назвать человека.',
        'The command came from the security post terminal. The restart could be triggered remotely, so the log alone is not enough to identify a person.',
      ),
      tag: pair('Удалённая команда камеры', 'Remote camera command'),
    },
    evidence: {
      id: 'hard-followup-03',
      title: pair('Квитанция служебного терминала', 'Security terminal receipt'),
      summary: pair(
        'Перезапуск камеры и открытие прохода — разные команды.',
        'The camera restart and passage unlock were separate commands.',
      ),
      details: pair(
        'Терминал поста перезапустил камеру в 19:41. Дверь служебного прохода открыли отдельной картой спустя минуту; в выгрузке терминала нет владельца этой карты.',
        'The security terminal restarted the camera at 19:41. A separate card opened the staff passage a minute later; the terminal export does not identify that card’s owner.',
      ),
      conclusion: pair(
        'Нужно связать команды терминала с карточкой доступа и маршрутом холста.',
        'The terminal commands must be linked to the access card and the painting’s route.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '19:41',
      icon: '⌘',
    },
  },
  'case-04': {
    personId: 'mara',
    interview: {
      question: pair(
        'Отключение вентиляции было штатным?',
        'Was the ventilation shutdown scheduled?',
      ),
      answer: pair(
        'Нет. В сменном плане такого окна не было. Остановка началась по ручной команде, а не из-за перехода генератора на резерв.',
        'No. The shift plan had no such window. The shutdown began with a manual command, not because the generator switched to backup power.',
      ),
      tag: pair('Нештатная остановка', 'Unscheduled shutdown'),
    },
    evidence: {
      id: 'hard-followup-04',
      title: pair('Журнал сервисного окна', 'Service window log'),
      summary: pair(
        'Автоматический переход не объясняет остановку.',
        'The automatic switchover does not explain the shutdown.',
      ),
      details: pair(
        'Резервный генератор включился автоматически, но вентиляцию отключили отдельной ручной командой за минуту до этого. Время ручного переключения совпадает с началом доступа к охлаждаемому боксу.',
        'The backup generator started automatically, but ventilation was stopped by a separate manual command one minute earlier. The manual switch time matches the start of access to the cooled case.',
      ),
      conclusion: pair(
        'Сверь код ручной команды с журналом мастерской и следами у замка.',
        'Compare the manual command code with the workshop log and traces on the lock.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '23:06',
      icon: '◷',
    },
  },
  'case-05': {
    personId: 'w0',
    interview: {
      question: pair(
        'Когда заметили исправление стойла?',
        'When did you notice the stall correction?',
      ),
      answer: pair(
        'В журнале сначала было одно назначение, а после 18:04 появилось второе. Исправление внесли уже после того, как Искра покинул выставочное стойло.',
        'The log first showed one stall assignment; a second appeared after 18:04. The correction was entered after Sparks had left the show stall.',
      ),
      tag: pair('Время исправления', 'Correction time'),
    },
    evidence: {
      id: 'hard-followup-05',
      title: pair('Копия журнала стойл', 'Duplicate stall log'),
      summary: pair(
        'В копии виден порядок двух записей.',
        'The duplicate shows the order of the two entries.',
      ),
      details: pair(
        'В архивной копии сохранена первая версия назначения. Запись об исправлении добавлена в 18:04; в этот момент стойло уже было отмечено пустым, а разрешение владельца отсутствовало.',
        'The archive copy preserves the first stall assignment. The correction was added at 18:04, when the stall was already marked empty and no owner approval was recorded.',
      ),
      conclusion: pair(
        'Сопоставь время правки с маршрутом и карточкой, оставленной у Искры.',
        'Compare the correction time with the route and the card left with Sparks.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '18:04',
      icon: '▤',
    },
  },
  'case-06': {
    personId: 'w1',
    interview: {
      question: pair(
        'Когда итог попал в объявление?',
        'When was the final score put into the announcement?',
      ),
      answer: pair(
        'Секретарь передал подписанный лист до подготовки объявления. Позже в печатной копии появилась другая сумма, хотя подписанный оригинал не менялся.',
        'The secretary handed over the signed sheet before the announcement was prepared. A different total appeared later in the print copy, while the signed original stayed unchanged.',
      ),
      tag: pair('Оригинал и копия протокола', 'Original and copy of the minutes'),
    },
    evidence: {
      id: 'hard-followup-06',
      title: pair('Сверка копий протокола', 'Minutes copy comparison'),
      summary: pair(
        'Итог изменён после подписания оригинала.',
        'The total changed after the original was signed.',
      ),
      details: pair(
        'В подписанном протоколе и архивной копии сумма совпадает. Только в экземпляре для объявления заменена одна цифра; правка внесена после выдачи листа из кабинета жюри.',
        'The signed minutes and archive copy have the same total. One digit differs only in the announcement copy; the change was made after the sheet left the jury room.',
      ),
      conclusion: pair(
        'Проверь, кто получил лист после заседания и имел возможность подготовить объявление.',
        'Check who received the sheet after the meeting and could prepare the announcement.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '17:20',
      icon: '▤',
    },
  },
  'case-07': {
    personId: 'w2',
    interview: {
      question: pair(
        'Что именно вложили в пачку бюллетеня?',
        'What exactly was placed in the newsletter batch?',
      ),
      answer: pair(
        'В пачке лежали готовые листы выпуска и отдельный конверт без почтовой марки. Он попал туда до того, как копии отправили на стойку.',
        'The batch contained finished newsletter sheets and a separate unstamped envelope. It was placed there before the copies were sent to reception.',
      ),
      tag: pair('Пачка из копировальной', 'Copy room batch'),
    },
    evidence: {
      id: 'hard-followup-07',
      title: pair('Лист комплектования выпуска', 'Newsletter assembly sheet'),
      summary: pair(
        'Конверт добавили к пачке до передачи на стойку.',
        'The envelope was added before the batch reached reception.',
      ),
      details: pair(
        'В листе комплектования рядом с пачкой выпуска стоит отметка о дополнительном конверте. Почтовой марки и входящего номера нет; запись сделана в копировальной до передачи бюллетеня.',
        'The assembly sheet notes an extra envelope beside the newsletter batch. It has no postage stamp or incoming number; the entry was made in the copy room before the newsletter was handed over.',
      ),
      conclusion: pair(
        'Сопоставь комплектование пачки с маршрутом конверта и запиской о требовании денег.',
        'Compare the batch assembly with the envelope route and the note about the money demand.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '09:42',
      icon: '▤',
    },
  },
  'case-08': {
    personId: 'w0',
    interview: {
      question: pair(
        'Какие приборы были в помещении до протечки?',
        'Which equipment was in the room before the leak?',
      ),
      answer: pair(
        'Часть приборов вывезли до осмотра. Их не было в повреждённом помещении, хотя в первом заявлении они ещё числились внутри.',
        'Some equipment had been removed before the inspection. It was not in the damaged room, although the first claim still listed it there.',
      ),
      tag: pair('Состояние помещения', 'Room condition'),
    },
    evidence: {
      id: 'hard-followup-08',
      title: pair('Отметка о вывозе', 'Removal record'),
      summary: pair(
        'Вывоз состоялся до фиксации ущерба.',
        'The items were removed before the damage was recorded.',
      ),
      details: pair(
        'В журнале склада указаны время и состав вывезенного оборудования. Они совпадают с позициями, позже включёнными в страховое заявление, но план осмотра помещает склад за пределами зоны протечки.',
        'The storage log records when the equipment was removed and what it contained. Those items later appeared in the insurance claim, but the inspection plan places the storage room outside the leak area.',
      ),
      conclusion: pair(
        'Проверь, кто знал о вывозе и кто подписал позднюю опись.',
        'Check who knew about the removal and who signed the later inventory.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '08:50',
      icon: '▤',
    },
  },
  'case-09': {
    personId: 'w0',
    interview: {
      question: pair('Кто получил исходную сводку?', 'Who received the source summary?'),
      answer: pair(
        'Полную сводку выдали до подготовки отчёта. В ней спорная строка была на месте, и получатель расписался за копию.',
        'The full summary was issued before the report was prepared. It still contained the disputed row, and the recipient signed for the copy.',
      ),
      tag: pair('Получение исходных данных', 'Receipt of source data'),
    },
    evidence: {
      id: 'hard-followup-09',
      title: pair('Квитанция выдачи сводки', 'Summary receipt'),
      summary: pair(
        'Полные данные получили до правки отчёта.',
        'The complete data was received before the report changed.',
      ),
      details: pair(
        'В квитанции указаны полный состав сводки и время получения. Сверка с архивной версией показывает, что спорная строка исчезла позже, уже при подготовке итогового отчёта.',
        'The receipt lists the full summary and its delivery time. Comparing it with the archive version shows that the disputed row disappeared later, during preparation of the final report.',
      ),
      conclusion: pair(
        'Сверь время получения с историей правок и автором итогового отчёта.',
        'Compare the delivery time with the edit history and the author of the final report.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '12:30',
      icon: '▤',
    },
  },
  'case-10': {
    personId: 'w0',
    interview: {
      question: pair('Что ответил деловой партнёр?', 'What did the business partner reply?'),
      answer: pair(
        'Партнёр подтвердил, что платёж не поступал. Его ответ пришёл до того, как пояснение отправили на согласование.',
        'The partner confirmed that the payment had not arrived. Their reply came before the explanation was sent for approval.',
      ),
      tag: pair('Ответ партнёра', 'Partner response'),
    },
    evidence: {
      id: 'hard-followup-10',
      title: pair('Журнал входящих ответов', 'Incoming response log'),
      summary: pair(
        'Отрицательный ответ зарегистрирован до согласования.',
        'The negative response was logged before approval.',
      ),
      details: pair(
        'Журнал сохраняет оригинальный ответ партнёра с отказом подтвердить платёж. В отчёт приложена другая справка, относящаяся к соседней операции; обе версии файла сохранены в архиве.',
        'The log preserves the partner’s original reply refusing to confirm the payment. A different statement, belonging to a neighboring transaction, was attached to the report; both file versions remain in the archive.',
      ),
      conclusion: pair(
        'Сопоставь источник приложенной справки с историей замен в отчёте.',
        'Compare the attached statement’s source with the report’s replacement history.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '14:05',
      icon: '▤',
    },
  },
  'case-11': {
    personId: 'w3',
    interview: {
      question: pair(
        'Когда вы попросили закончить встречу?',
        'When did you ask to end the meeting?',
      ),
      answer: pair(
        'Я попросил закончить разговор до того, как в журнале отметили его окончание. После этого кто-то передал мою просьбу через стойку.',
        'I asked to end the conversation before its end was entered in the log. After that, someone relayed my request through reception.',
      ),
      tag: pair('Просьба закончить встречу', 'Request to end the meeting'),
    },
    evidence: {
      id: 'hard-followup-11',
      title: pair('Запись сообщения со стойки', 'Reception message record'),
      summary: pair(
        'Просьба уйти поступила до закрытия встречи.',
        'The request to leave came before the meeting was closed.',
      ),
      details: pair(
        'В журнале стойки записана просьба профессора закончить разговор. Сообщение принято, когда встреча ещё числилась открытой; журнал комнаты отмечает, что внутри оставались двое.',
        'The reception log records the professor asking to end the conversation. The message was received while the meeting was still marked open; the room log shows two people remained inside.',
      ),
      conclusion: pair(
        'Сверь время просьбы с журналом встречи и записями о присутствовавших.',
        'Compare the request time with the meeting log and attendance records.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '16:42',
      icon: '◷',
    },
  },
  'case-12': {
    personId: 'w2',
    interview: {
      question: pair('Что вы слышали после ужина?', 'What did you hear after dinner?'),
      answer: pair(
        'Я слышала спор о наследстве. Голос одного участника напоминал Валерию, но из столовой я не видела, кто именно был в кабинете.',
        'I heard an argument about the inheritance. One voice sounded like Valeria, but from the dining room I could not see who was in the study.',
      ),
      tag: pair('Голос из кабинета', 'Voice from the study'),
    },
    evidence: {
      id: 'hard-followup-12',
      title: pair('Время последней беседы', 'Time of the final conversation'),
      summary: pair(
        'Запись уточняет, кто оставался в кабинете.',
        'The record clarifies who remained in the study.',
      ),
      details: pair(
        'В журнале последняя беседа началась после ужина и не была отмечена как завершённая. Гостья слышала спор о наследстве в тот же промежуток, но не могла видеть собеседников.',
        'The log shows the final conversation began after dinner and was never marked complete. A guest heard an argument about the inheritance during that same period but could not see the people involved.',
      ),
      conclusion: pair(
        'Сопоставь время разговора, голосовое свидетельство и письмо о наследстве.',
        'Compare the conversation time, the voice testimony, and the inheritance letter.',
      ),
      type: pair('Дополнительный материал', 'Follow-up evidence'),
      time: '22:15',
      icon: '◷',
    },
  },
};
