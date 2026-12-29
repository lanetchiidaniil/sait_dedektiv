import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 12,
  title: 'Последний гость~The Last Guest',
  location: 'Загородный дом «Ива»~Willow Country House',
  category: 'Убийство~Homicide',
  object: 'Дело о смерти хозяина дома~Death of the house owner',
  symbol: '◐',
  summary:
    'Хозяина дома нашли мёртвым после вечерней встречи. Заключение указывает на убийство. Сопоставь ' +
    'показания и записи гостей.~The owner was found dead after an evening gathering. The report indicates ' +
    'homicide. Compare the guests’ accounts and records.',
  note:
    'Гости видели разные части вечера. Медицинское заключение не раскрывает личность виновного.~Guests ' +
    'saw different parts of the evening. The medical report does not identify the culprit.',
  sceneTitle: 'После встречи.~After the gathering.',
  sceneLead:
    'Хозяин дома погиб. Проверь время встречи, показания гостей и записи о последнем разговоре.~The owner ' +
    'died. Compare the meeting time, guest accounts and records of the last conversation.',
  incidentTime: '21:40',
  interval: '20:50 — 21:40',
  metric: '4',
  metricLabel: 'гостя на встрече~guests at the gathering',
  rooms:
    'Гостиная~Drawing room|Кабинет хозяина~Owner’s study|Столовая~Dining room|Галерея дома~House gallery|Комната гостей~Guest room',
  witnesses: `
    Анна Светова
      ~Anna Svetova
      |Экономка
      ~Housekeeper
      |Серый фартук поверх синего платья.
      ~Grey apron over a blue dress.
      |0
      |Я готовила гостиную к встрече.
      ~I prepared the drawing room.
    Михаил Озимов
      ~Mikhail Ozimov
      |Повар
      ~Cook
      |Белый китель и тёмный фартук.
      ~White jacket and dark apron.
      |2
      |Я подавал ужин в столовой.
      ~I served dinner in the dining room.
    Зинаида Лесная
      ~Zinaida Lesnaya
      |Гостья
      ~Guest
      |Зелёное платье и серебряный шарф.
      ~Green dress and silver scarf.
      |3
      |Я ждала беседы в галерее.
      ~I waited in the gallery.
    Доктор Белин
      ~Dr Belin
      |Врач
      ~Doctor
      |Тёмный костюм и коричневая сумка.
      ~Dark suit and brown bag.
      |4
      |Я составил медицинское заключение.
      ~I prepared the medical report.`,
  suspects: `
    Наталья Ветрова
      ~Natalya Vetrova
      |Деловая партнёрша хозяина
      ~Business partner
      |Бордовый жакет с золотой брошью.
      ~Burgundy jacket with a gold brooch.
      |1
      |Я обсуждала договор.
      ~I discussed the contract.
      |Наталья ушла после спора и не возвращалась.
      ~Natalya left after the argument and did not return.
    Дмитрий Каменев
      ~Dmitry Kamenev
      |Управляющий домом
      ~House manager
      |Чёрный костюм и красный галстук.
      ~Black suit and red tie.
      |0
      |Я следил за порядком встречи.
      ~I managed the gathering.
      |Дмитрий остался в гостиной после разговора.
      ~Dmitry stayed in the drawing room after the conversation.
    Валерия Речная
      ~Valeria Rechnaya
      |Наследница
      ~Heir
      |Фиолетовый жакет и белый платок.
      ~Purple jacket and white scarf.
      |2
      |Я ждала разговора о наследстве.
      ~I waited to discuss the inheritance.
      |Валерия ушла в столовую до конца встречи.
      ~Valeria went to the dining room before the meeting ended.
    Павел Берёзин
      ~Pavel Beryozin
      |Друг семьи
      ~Family friend
      |Зелёное пальто с круглым значком.
      ~Green coat with a round badge.
      |4
      |Я ждал в комнате гостей.
      ~I waited in the guest room.
      |Павел перепутал время назначенной встречи.
      ~Pavel confused the meeting time.`,
  clues: `
    Медицинское заключение
      ~Medical report
      |21:40
      |4
      |Врач установил, что смерть была насильственной.
      ~The doctor concluded that the death was a homicide.
    Запись встречи
      ~Meeting record
      |20:50
      |0
      |Запись указывает время последней беседы.
      ~The record gives the time of the last conversation.
    Лист договорённостей
      ~Appointment sheet
      |21:00
      |2
      |На листе отмечены участники беседы.
      ~The sheet lists the conversation’s participants.
    Описание одежды
      ~Clothing description
      |21:10
      |3
      |Гостья описала человека после разговора.
      ~A guest described someone after the conversation.
    Запись со слов свидетеля
      ~Witness record
      |21:15
      |3
      |Свидетель записал увиденное и услышанное во время встречи.
      ~A witness recorded what they saw and heard during the meeting.
    Письмо хозяина
      ~Owner’s letter
      |20:55
      |1
      |Письмо касается спорного решения хозяина.
      ~The letter concerns a disputed decision by the owner.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Наталья опасалась, что хозяин расторгнет договор и потребует возврата средств.~Natalya feared the owner would end the contract and demand repayment.',
      solution:
        'Наталья убила хозяина после спора о договоре. Её присутствие, показание гостьи и письмо хозяина ' +
        'подтверждают версию.~Natalya killed the owner after a dispute about the contract. Her presence, the ' +
        'guest’s account and the owner’s letter support the conclusion.',
      solutionDetails:
        'Наталья пришла к хозяину после ужина, поспорила с ним о расторжении договора и ушла после ' +
        'нападения. Свидетельница видела её у кабинета, а врач установил, что смерть наступила во время ' +
        'последней беседы. Письмо хозяина подтверждает, что договор действительно собирались расторгнуть ' +
        'и требовать возврат денег.~Natalya met the owner after dinner, argued with him about ending the ' +
        'contract, and left after the attack. A witness saw her by the study, and the doctor established that ' +
        'the death occurred during the final conversation. The owner’s letter confirms that the contract was ' +
        'to be ended and repayment demanded.',
      charge:
        'Наталья убила хозяина после спора о расторжении договора.~Natalya killed the owner after a dispute over ending the contract.',
      testimony: `
        Последней к хозяину я проводила Наталью.~Natalya was the last person I took to the owner.
        После их спора я видел Наталью у кабинета.~After their argument, I saw Natalya by the study.
        Я видела Наталью в бордовом жакете в момент нападения на хозяина.
          ~I saw Natalya in a burgundy jacket when she attacked the owner.
        Время смерти соответствует последней беседе. Причина смерти указывает на убийство.
          ~The time of death matches the last conversation. The cause indicates homicide.`,
      alibis: `
        Я обсуждала договор и ушла после спора.~I discussed the contract and left after the argument.
        Я готовил гостиную к завершению встречи.~I prepared the drawing room for the end of the gathering.
        Я ждала в столовой.~I waited in the dining room.
        Я был в комнате гостей.~I was in the guest room.`,
      clues: `
        Заключение устанавливает насильственную смерть в период встречи.
          ~The report establishes homicide during the gathering.
          |Смерть требует расследования как убийство.
          ~The death is a homicide.
        Последняя беседа отмечена до 21:15.
          ~The last conversation is recorded before 21:15.
          |Время согласуется с заключением.
          ~The timing matches the report.
        В листе беседы указаны хозяин и Наталья.
          ~The sheet lists the owner and Natalya.
          |Наталья присутствовала на беседе.
          ~Natalya attended the conversation.
        В описании гостьи бордовый жакет с золотой брошью.
          ~The guest describes a burgundy jacket with a gold brooch.
          |Описание совпадает с одеждой Натальи.
          ~The description matches Natalya’s clothing.
        Свидетель видел нападение Натальи и записал её спор с хозяином.
          ~The witness saw Natalya attack and recorded her dispute with the owner.
          |Запись связывает Наталью с нападением и конфликтом.
          ~The record connects Natalya to the attack and conflict.
        Письмо сообщает о расторжении договора с Натальей.
          ~The letter states that Natalya’s contract would end.
          |Письмо объясняет предмет спора.
          ~The letter explains the dispute.`,
      falseLead:
        'Дмитрий организовал встречу, но свидетели указывают на Наталью во время последней беседы.~Dmitry ' +
        'organized the gathering, but witnesses place Natalya at the last conversation.',
    },
    {
      culprit: 1,
      motive:
        'Дмитрий хотел скрыть обнаруженную хозяином недостачу.~Dmitry wanted to conceal a shortfall the owner had discovered.',
      solution:
        'Дмитрий убил хозяина после разговора о недостаче. Запись беседы и письмо связывают Дмитрия с ' +
        'конфликтом.~Dmitry killed the owner after a conversation about the shortfall. The conversation ' +
        'record and letter connect Dmitry to the dispute.',
      solutionDetails:
        'После ужина Дмитрий остался с хозяином наедине для разговора о недостаче. Во время этой беседы ' +
        'он напал на хозяина, а затем попытался представить встречу обычным завершением вечера. Свидетель ' +
        'узнал его голос во время спора; лист беседы и письмо о недостаче подтверждают время и причину ' +
        'конфликта.~After dinner, Dmitry stayed alone with the owner to discuss the shortfall. During that ' +
        'conversation, he attacked him and then tried to make the meeting look like an ordinary end to the ' +
        'evening. A witness recognized his voice during the dispute; the meeting sheet and the letter about ' +
        'the shortfall confirm the timing and motive.',
      charge:
        'Дмитрий убил хозяина, чтобы скрыть недостачу.~Dmitry killed the owner to conceal the shortfall.',
      testimony: `
        После гостей хозяин попросил Дмитрия остаться для разговора.
          ~After the guests left, the owner asked Dmitry to stay for a conversation.
        Я слышал спор о недостаче, узнал голос Дмитрия и видел нападение.
          ~I heard the dispute about the shortfall, recognized Dmitry’s voice and saw the attack.
        Я видела Дмитрия в чёрном костюме с красным галстуком.~I saw Dmitry in a black suit and red tie.
        Время смерти совпадает с разговором; заключение указывает на убийство.
          ~The time of death matches the conversation; the report indicates homicide.`,
      alibis: `
        Я ушла после обсуждения договора.~I left after discussing the contract.
        Я остался в гостиной после беседы.~I stayed in the drawing room after the conversation.
        Я ждала в столовой.~I waited in the dining room.
        Я был в комнате гостей.~I was in the guest room.`,
      clues: `
        Заключение указывает на насильственную смерть в период встречи.
          ~The report indicates homicide during the gathering.
          |Причина смерти исключает естественную смерть.
          ~The cause rules out natural death.
        Запись отмечает разговор хозяина с управляющим после ужина.
          ~The record notes a conversation between the owner and house manager after dinner.
          |Разговор совпадает с указанным периодом.
          ~The conversation matches the relevant period.
        На листе беседы подпись Дмитрия.
          ~Dmitry signed the conversation sheet.
          |Он присутствовал на беседе.
          ~He attended the conversation.
        Свидетель описал чёрный костюм с красным галстуком.
          ~The witness describes a black suit and red tie.
          |Одежда соответствует одежде Дмитрия.
          ~The clothing matches Dmitry’s.
        В записи свидетель описывает нападение и узнаёт голос Дмитрия в споре о недостаче.
          ~The witness describes the attack and identifies Dmitry’s voice in the dispute about the shortfall.
          |Запись связывает Дмитрия с нападением и конфликтом.
          ~The record connects Dmitry to the attack and conflict.
        Письмо хозяина требует от Дмитрия объяснить недостачу.
          ~The owner’s letter asks Dmitry to explain the shortfall.
          |Письмо объясняет причину конфликта.
          ~The letter explains the conflict.`,
      falseLead:
        'Наталья спорила о договоре раньше, но последний разговор был с Дмитрием.~Natalya argued about the ' +
        'contract earlier, but the last conversation was with Dmitry.',
    },
    {
      culprit: 2,
      motive:
        'Валерия хотела помешать пересмотру наследства.~Valeria wanted to prevent a change to the inheritance.',
      solution:
        'Валерия убила хозяина после разговора о пересмотре наследства. Показание гостьи и письмо ' +
        'подтверждают её присутствие и мотив.~Valeria killed the owner after a conversation about changing ' +
        'the inheritance. The guest’s account and letter support her presence and motive.',
      solutionDetails:
        'После ужина Валерия встретилась с хозяином, чтобы обсудить наследство. Во время разговора она ' +
        'напала на него, а затем пыталась создать впечатление, что ждала беседы в столовой. Свидетельница ' +
        'слышала спор и голос, похожий на голос Валерии, но не смогла надёжно опознать человека по одежде. ' +
        'Лист встречи, журнал визитов и письмо о пересмотре наследства вместе связывают её с последней ' +
        'беседой и мотивом.~After dinner, Valeria met the owner to discuss the inheritance. During the ' +
        'conversation, she attacked him and then tried to make it appear that she had been waiting in the ' +
        'dining room. A witness heard the argument and a voice resembling Valeria’s but could not reliably ' +
        'identify anyone by clothing. The meeting sheet, visitor log, and letter about revising the inheritance ' +
        'together connect her to the final conversation and motive.',
      charge:
        'Валерия убила хозяина из-за пересмотра наследства.~Valeria killed the owner over the inheritance change.',
      testimony: `
        Валерия попросила беседу с хозяином после ужина.~Valeria requested a conversation with the owner after dinner.
        Я видел Валерию в столовой до беседы, а не после неё.
          ~I saw Valeria in the dining room before the conversation, not after.
        Я слышала спор о наследстве и голос, похожий на голос Валерии, но лица не видела.
          ~I heard an argument about inheritance and a voice resembling Valeria’s, but did not see a face.
        Заключение указывает на убийство во время последней беседы.
          ~The report indicates homicide during the last conversation.`,
      alibis: `
        Я ушла после обсуждения договора.~I left after discussing the contract.
        Я готовил гостиную к завершению встречи.~I prepared the drawing room for the end of the gathering.
        Я ждала разговора в столовой.~I waited for the conversation in the dining room.
        Я был в комнате гостей.~I was in the guest room.`,
      clues: `
        Заключение устанавливает насильственную смерть во время встречи.
          ~The report establishes homicide during the gathering.
          |Смерть рассматривается как убийство.
          ~The death is a homicide.
        Запись отмечает беседу после ужина.
          ~The record notes a conversation after dinner.
          |Валерия была в столовой раньше этого времени.
          ~Valeria was in the dining room earlier.
        Лист беседы подписан Валерией и хозяином.
          ~Valeria and the owner signed the conversation sheet.
          |Валерия участвовала в последней беседе.
          ~Valeria attended the last conversation.
        Гостья слышала спор о наследстве, но не видела лица нападавшего.
          ~The guest heard an argument about inheritance but did not see the attacker’s face.
          |Одежда не даёт надёжного опознания.
          ~Clothing does not provide a reliable identification.
        В записи свидетель отметил похожий на голос Валерии голос, но не смог опознать человека уверенно.
          ~The witness recorded a voice resembling Valeria’s but could not identify the person with certainty.
          |Голос требует сопоставить запись встречи и мотив.
          ~The voice must be compared with the meeting record and motive.
        Письмо хозяина сообщает о намерении пересмотреть наследство.
          ~The owner’s letter states his intention to revise the inheritance.
          |Письмо объясняет мотив Валерии.
          ~The letter explains Valeria’s motive.`,
      falseLead:
        'Дмитрий готовил встречу, но запись беседы, голос и письмо о наследстве указывают на Валерию.~Dmitry prepared ' +
        'the gathering, but the meeting record, voice clue, and inheritance letter point to Valeria.',
    },
  ],
});
