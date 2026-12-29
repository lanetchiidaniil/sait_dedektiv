import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 11,
  title: 'Исчезнувший учёный~The Missing Scientist',
  location: 'Научный форум «Спектр»~Spectrum Science Forum',
  category: 'Похищение человека~Abduction',
  object: 'Дело о пропаже учёного~Missing scientist case',
  symbol: '◎',
  summary:
    'После форума учёный не вернулся к коллегам. Записки и показания указывают, что его удерживали против ' +
    'воли. Установи виновного.~A scientist failed to return to colleagues after a forum. Notes and ' +
    'testimony indicate he was held against his will. Identify the culprit.',
  note:
    'Учёного нашли в безопасности. Участники форума сообщают, что видели лично.~The scientist was found ' +
    'safe. Forum participants report what they personally saw.',
  sceneTitle: 'Учёный найден.~The scientist was found.',
  sceneLead:
    'После сообщения о пропаже учёного нашли в комнате форума. Он рассказал, что не мог уйти по своей ' +
    'воле.~After the missing-person report, the scientist was found in a forum room. He said he could not ' +
    'leave freely.',
  incidentTime: '17:20',
  interval: '16:00 — 17:20',
  metric: '3',
  metricLabel: 'записи встречи~meeting records',
  rooms:
    'Зал форума~Forum hall|Переговорная~Meeting room|Кабинет организаторов~Organizers’ office|Коридор форума~Forum corridor|Комната ожидания~Waiting room',
  witnesses: `
    Алексей Миров
      ~Alexey Mirov
      |Ведущий форума
      ~Forum host
      |Синий пиджак и серебристый значок.
      ~Blue blazer and silver badge.
      |0
      |Я веду программу выступлений.
      ~I manage the talks schedule.
    Лидия Сова
      ~Lidia Sova
      |Секретарь форума
      ~Forum secretary
      |Белая рубашка и красный блокнот.
      ~White shirt and red notebook.
      |2
      |Я записываю встречи участников.
      ~I record participant meetings.
    Тимур Озеров
      ~Timur Ozerov
      |Сотрудник стойки
      ~Reception worker
      |Серый жилет и тёмная рубашка.
      ~Grey vest and dark shirt.
      |3
      |Я принимаю сообщения участников.
      ~I receive participant messages.
    Профессор Ильин
      ~Professor Ilyin
      |Учёный
      ~Scientist
      |Бежевое пальто и очки в тонкой оправе.
      ~Beige coat and thin-framed glasses.
      |4
      |Я выступал на форуме и сообщил коллегам, что меня удерживали против воли.
      ~I spoke at the forum and told colleagues I had been held against my will.`,
  suspects: `
    Кира Лесная
      ~Kira Lesnaya
      |Координатор форума
      ~Forum coordinator
      |Бордовый жакет с белой брошью.
      ~Burgundy jacket with a white brooch.
      |2
      |Я согласую встречи.
      ~I coordinate meetings.
      |Кира назначила обычную встречу, не зная об удержании.
      ~Kira arranged an ordinary meeting without knowing about the confinement.
    Роман Тверин
      ~Roman Tverin
      |Представитель спонсора
      ~Sponsor representative
      |Чёрное пальто и зелёный шарф.
      ~Black coat and green scarf.
      |1
      |Я обсуждаю участие спонсора.
      ~I discuss the sponsor’s involvement.
      |Роман попросил задержать встречу из-за спора.
      ~Roman requested a meeting delay because of a dispute.
    Ирина Вереск
      ~Irina Veresk
      |Редактор сборника
      ~Proceedings editor
      |Фиолетовый жакет и жёлтая папка.
      ~Purple jacket and yellow folder.
      |0
      |Я собираю материалы выступлений.
      ~I collect presentation materials.
      |Ирина просила учёного остаться для согласования текста.
      ~Irina asked the scientist to stay to review a text.
    Павел Кедров
      ~Pavel Kedrov
      |Администратор площадки
      ~Venue administrator
      |Зелёная куртка с круглым значком.
      ~Green jacket with a round badge.
      |4
      |Я проверяю готовность комнат.
      ~I check room readiness.
      |Павел записал неверное время встречи.
      ~Pavel recorded the wrong meeting time.`,
  clues: `
    Сообщение профессора
      ~Professor’s statement
      |17:20
      |4
      |Профессор сообщил, что его удерживали против воли.
      ~The professor said he had been held against his will.
    Программа форума
      ~Forum schedule
      |16:00
      |0
      |Программа содержит время выступления и встречи.
      ~The schedule lists the talk and meeting.
    Журнал встреч
      ~Meeting log
      |16:20
      |2
      |В журнале отмечена встреча после выступления.
      ~The log records a meeting after the talk.
    Запись о присутствии
      ~Presence record
      |16:35
      |1
      |Участники встречи указаны в записи.
      ~The record lists meeting participants.
    Сообщение со стойки
      ~Reception message
      |16:45
      |3
      |Со стойки передали сообщение о задержке профессора.
      ~Reception relayed a message about the professor’s delay.
    Записка встречи
      ~Meeting note
      |17:10
      |4
      |Сохранилась записка о том, почему встреча продолжалась.
      ~A note explains why the meeting continued.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Кира хотела заставить профессора отказаться от публичной критики форума.~Kira sought to make the professor withdraw his public criticism of the forum.',
      solution:
        'Кира удерживала профессора против его воли, требуя отказаться от критики. Его показание и её записка ' +
        'подтверждают связь.~Kira held the professor against his will to demand a withdrawal of criticism. ' +
        'His account and her note connect her to it.',
      solutionDetails:
        'После выступления Кира назначила профессору отдельную встречу и настояла, чтобы он остался, хотя он ' +
        'просил закончить разговор. В своей записке она поставила окончание встречи в зависимость от отказа ' +
        'от публичной критики форума. Журнал встречи, обращение со стойки и показание профессора ' +
        'подтверждают время, условие и то, что он не соглашался оставаться.~After the talk, Kira arranged a ' +
        'private meeting and insisted the professor stay even though he asked to end it. Her note made the ' +
        'meeting’s end conditional on withdrawing his public criticism of the forum. The meeting log, ' +
        'reception message, and the professor’s account establish the timing, condition, and lack of consent.',
      charge:
        'Кира удерживала профессора, добиваясь отказа от критики.~Kira held the professor to force him to withdraw criticism.',
      testimony: `
        Я не видел профессора после выступления, встречу согласовала Кира.
          ~I did not see the professor after the talk; Kira arranged the meeting.
        В журнале встречу записала Кира.~Kira entered the meeting in the log.
        Кира сообщила, что профессор останется до отказа от критики.
          ~Kira said the professor would stay until he withdrew the criticism.
        Я хотел уйти, но Кира настаивала, чтобы я остался до отказа от критики.
          ~I wanted to leave, but Kira insisted I stay until I withdrew my criticism.`,
      alibis: `
        Я согласовывала встречу с профессором.~I was arranging the meeting with the professor.
        Я обсуждал программу спонсора.~I was discussing the sponsor’s program.
        Я собирала материалы в зале.~I was collecting materials in the hall.
        Я проверял комнаты.~I was checking rooms.`,
      clues: `
        Профессор сообщает, что не мог уйти по своей воле.
          ~The professor says he could not leave freely.
          |Он описывает удержание против воли.
          ~He describes being held against his will.
        Выступление закончилось до назначенной встречи.
          ~The talk ended before the meeting.
          |Удержание началось после выступления.
          ~The confinement followed the talk.
        Встреча записана Кирой без согласия профессора на продолжение.
          ~Kira logged the meeting without the professor’s agreement to stay longer.
          |Запись связывает встречу с Кирой.
          ~The entry connects Kira to the meeting.
        Профессор назвал Киру человеком, который не давал ему уйти.
          ~The professor named Kira as the person preventing him from leaving.
          |Его показание прямо указывает на Киру.
          ~His account directly identifies Kira.
        Со стойки передали просьбу профессора закончить встречу.
          ~Reception relayed the professor’s request to end the meeting.
          |Просьба уйти подтверждена независимо.
          ~His request to leave is independently supported.
        В записке Киры условием окончания встречи назван отказ от критики.
          ~Kira’s note makes withdrawal of criticism a condition for ending the meeting.
          |Записка подтверждает мотив удержания.
          ~The note supports the motive for confinement.`,
      falseLead:
        'Роман участвовал в форуме, но встречу не согласовывал.~Roman attended the forum but did not arrange the meeting.',
    },
    {
      culprit: 1,
      motive:
        'Роман хотел вынудить профессора поддержать позицию спонсора.~Roman wanted to force the professor to endorse the sponsor’s position.',
      solution:
        'Роман удерживал профессора до согласия поддержать спонсора. Запись встречи и показание профессора ' +
        'подтверждают это.~Roman held the professor until he would endorse the sponsor. The meeting record ' +
        'and the professor’s account establish this.',
      solutionDetails:
        'Роман сам запросил встречу после выступления и записал её под своим именем. Во время разговора он ' +
        'не позволял профессору уйти, пока тот не согласится поддержать позицию спонсора. Запись ' +
        'присутствия подтверждает, что они были вдвоём, а записка Романа и сообщение со стойки ' +
        'подтверждают условие и просьбу профессора закончить встречу.~Roman requested the meeting after the ' +
        'talk and entered it in the log under his name. During the conversation, he would not let the professor ' +
        'leave until he agreed to support the sponsor. The attendance record confirms they were together, ' +
        'while Roman’s note and the reception message confirm the condition and the professor’s request to end it.',
      charge:
        'Роман удерживал профессора ради поддержки спонсора.~Roman held the professor to obtain support for the sponsor.',
      testimony: `
        Роман попросил отдельную встречу после выступления.~Roman requested a separate meeting after the talk.
        В журнале встреча записана по запросу Романа.~The meeting log lists Roman as requester.
        Со стойки передали просьбу профессора выйти со встречи.
          ~Reception relayed the professor’s request to leave the meeting.
        Роман не отпускал меня, пока я не соглашусь поддержать спонсора.
          ~Roman would not let me leave until I endorsed the sponsor.`,
      alibis: `
        Я зарегистрировала запрос Романа.~I registered Roman’s request.
        Я обсуждал поддержку спонсора.~I was discussing the sponsor’s support.
        Я готовила сборник в зале.~I was preparing the proceedings in the hall.
        Я проверял готовность комнат.~I checked room readiness.`,
      clues: `
        Профессор назвал Романа человеком, удерживавшим его.
          ~The professor named Roman as the person holding him.
          |Показание указывает на Романа.
          ~The account identifies Roman.
        Запрос встречи поступил после выступления.
          ~The meeting request followed the talk.
          |Удержание относится к этому периоду.
          ~The confinement occurred in this period.
        Запрос в журнале подписан Романом.
          ~Roman signed the meeting request in the log.
          |Встречу инициировал Роман.
          ~Roman initiated the meeting.
        Запись присутствия указывает Романа и профессора.
          ~The presence record lists Roman and the professor.
          |Роман был на встрече.
          ~Roman attended the meeting.
        Со стойки передали просьбу закончить встречу.
          ~Reception relayed a request to end the meeting.
          |Профессор хотел уйти.
          ~The professor wanted to leave.
        В записке Романа окончание встречи связано с поддержкой спонсора.
          ~Roman’s note conditions the end of the meeting on sponsor support.
          |Записка подтверждает мотив Романа.
          ~The note supports Roman’s motive.`,
      falseLead:
        'Кира зарегистрировала запрос, но условие встречи записал Роман.~Kira registered the request, but Roman wrote the condition.',
    },
    {
      culprit: 2,
      motive:
        'Ирина хотела добиться согласия на публикацию спорного текста.~Irina sought consent to publish a disputed text.',
      solution:
        'Ирина удерживала профессора, требуя согласия на публикацию. Записка встречи и показание профессора ' +
        'подтверждают её действия.~Irina held the professor to demand publication consent. The meeting note ' +
        'and the professor’s account establish her actions.',
      solutionDetails:
        'Ирина попросила обсудить с профессором спорный текст и сама внесла встречу в журнал. Когда он ' +
        'попытался уйти, она продолжила удерживать его и требовала согласия на публикацию. Профессор ' +
        'передал просьбу закончить разговор через стойку; записка Ирины и запись присутствия связывают ' +
        'условие и встречу с ней.~Irina asked the professor to discuss a disputed text and entered the ' +
        'meeting in the log herself. When he tried to leave, she kept him there and demanded consent to ' +
        'publish it. The professor sent a request to end the conversation through reception; Irina’s note and ' +
        'the attendance record connect the condition and meeting to her.',
      charge:
        'Ирина удерживала профессора ради согласия на публикацию.~Irina held the professor to obtain publication consent.',
      testimony: `
        Ирина попросила профессора обсудить текст после выступления.
          ~Irina asked the professor to discuss the text after the talk.
        Я записала встречу по запросу Ирины.~I logged the meeting at Irina’s request.
        Профессор передал со стойки просьбу закончить встречу.
          ~The professor sent a request through reception to end the meeting.
        Человек, с которым я обсуждал текст, не отпускал меня без согласия на публикацию.
          ~The person I discussed the text with would not let me leave without publication consent.`,
      alibis: `
        Я регистрировала запрос встречи.~I registered the meeting request.
        Я обсуждал программу спонсора.~I discussed the sponsor’s program.
        Я обсуждала с профессором текст.~I discussed the text with the professor.
        Я проверял комнаты.~I checked the rooms.`,
      clues: `
        Профессор сообщил, что собеседник не отпускал его без согласия на публикацию.
          ~The professor said his conversation partner would not let him leave without publication consent.
          |Условие нужно сопоставить с журналом встречи и запиской.
          ~The condition must be compared with the meeting log and note.
        Программа отмечает конец выступления до встречи.
          ~The schedule places the talk before the meeting.
          |Период совпадает с показанием.
          ~The timing matches the account.
        Запрос встречи подписан Ириной.
          ~Irina signed the meeting request.
          |Ирина инициировала встречу.
          ~Irina initiated the meeting.
        В записи присутствия указаны Ирина и профессор.
          ~The presence record lists Irina and the professor.
          |Они находились на встрече вместе.
          ~They attended together.
        Со стойки передали просьбу профессора уйти.
          ~Reception relayed the professor’s request to leave.
          |Просьба уйти подтверждена независимо.
          ~The request to leave is independently supported.
        Записка Ирины связывает окончание встречи с согласием на публикацию.
          ~Irina’s note links the end of the meeting to publication consent.
          |Записка объясняет мотив удержания.
          ~The note explains the motive for confinement.`,
      falseLead:
        'Павел проверял комнаты, но запись встречи не содержит его имени.~Pavel checked rooms, but the meeting record does not name him.',
    },
  ],
});
