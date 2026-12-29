import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 7,
  title: 'Письмо без подписи~The Unsigned Letter',
  location: 'Гостиница «Липа»~Linden Hotel',
  category: 'Шантаж~Blackmail',
  object: 'Письмо управляющему~Letter to the manager',
  symbol: '✉',
  summary:
    'Управляющий получил письмо с требованием денег и угрозой раскрыть личную переписку. Установи ' +
    'отправителя.~The manager received a demand for money accompanied by a threat to disclose private ' +
    'correspondence. Identify the sender.',
  note: 'Сотрудники видели письмо на разных этапах его передачи.~Staff saw the letter at different points in its handling.',
  sceneTitle: 'Письмо на стойке.~A letter at reception.',
  sceneLead:
    'Конверт передан управляющему. Сотрудники сверяют записи о корреспонденции.~The envelope has reached ' +
    'the manager. Staff are checking correspondence records.',
  incidentTime: '10:20',
  interval: '09:30 — 10:20',
  metric: '3',
  metricLabel: 'журнала передачи~handover logs',
  rooms:
    'Стойка приёма~Reception desk|Кабинет управляющего~Manager’s office|Копировальная~Copy room|Служебный коридор~Staff corridor|Почтовая комната~Mail room',
  witnesses: `
    Надежда Лукина
      ~Nadezhda Lukina
      |Администратор стойки
      ~Receptionist
      |Синий пиджак и белый платок.
      ~Blue blazer and white scarf.
      |0
      |Я принимаю письма для управляющего.
      ~I receive letters for the manager.
    Виктор Рощин
      ~Viktor Roshchin
      |Сменный администратор
      ~Duty supervisor
      |Серый жилет с именным значком.
      ~Grey vest with a name badge.
      |1
      |Я фиксирую время передачи документов.
      ~I record document handover times.
    Зоя Мирова
      ~Zoya Mirova
      |Секретарь
      ~Secretary
      |Зелёная блузка и очки в чёрной оправе.
      ~Green blouse and black-framed glasses.
      |2
      |Я храню служебные копии.
      ~I keep office copies.
    Лев Туманов
      ~Lev Tumanov
      |Почтовый служащий
      ~Mail room clerk
      |Тёмно-синяя рубашка и серый фартук.
      ~Navy shirt and grey apron.
      |4
      |Я веду журнал входящей почты.
      ~I maintain the incoming mail log.`,
  suspects: `
    Анна Ветрова
      ~Anna Vetrova
      |Помощница управляющего
      ~Manager’s assistant
      |Бордовый кардиган с белой брошью.
      ~Burgundy cardigan with a white brooch.
      |1
      |Я готовлю бумаги управляющему.
      ~I prepare the manager’s papers.
      |Анна передала письмо как служебную записку.
      ~Anna passed the letter on as an office note.
    Борис Клин
      ~Boris Klin
      |Менеджер смены
      ~Shift manager
      |Чёрный пиджак и красный галстук.
      ~Black jacket and red tie.
      |0
      |Я согласую смены сотрудников.
      ~I coordinate staff shifts.
      |Борис передал письмо при смене дежурства.
      ~Boris passed the letter on during the shift change.
    Лада Берегова
      ~Lada Beregova
      |Редактор гостиничного бюллетеня
      ~Newsletter editor
      |Фиолетовый жакет с серебряным значком.
      ~Purple jacket with a silver pin.
      |2
      |Я готовлю материалы бюллетеня.
      ~I prepare newsletter material.
      |Лада оставила письмо среди материалов бюллетеня.
      ~Lada left the letter among newsletter materials.
    Михаил Даль
      ~Mikhail Dal
      |Сотрудник хозяйственной службы
      ~Facilities worker
      |Зелёный свитер и рабочие брюки.
      ~Green sweater and work trousers.
      |4
      |Я проверяю доставку служебных бумаг.
      ~I check delivery of office papers.
      |Михаил передал конверт по ошибке.
      ~Mikhail forwarded the envelope by mistake.`,
  clues: `
    Письмо с требованием
      ~Demand letter
      |10:20
      |1
      |Управляющий передал письмо для проверки.
      ~The manager provided the letter for review.
    Журнал передачи~Handover log|10:10|0|Время передачи отмечено на стойке.~The desk recorded the handover time.
    Лист копирования~Copy log|09:45|2|Список служебных копий за утро.~A list of office copies made that morning.
    Запись у стойки
      ~Desk observation
      |10:05
      |0
      |Сотрудник описал человека у стойки.
      ~A staff member described the person at the desk.
    Маршрут конверта
      ~Envelope route
      |10:00
      |3
      |В журнале отмечена передача через коридор.
      ~The log notes a handover through the corridor.
    Записка о письме
      ~Letter note
      |10:15
      |4
      |Сохранена сопроводительная запись к конверту.
      ~The envelope’s accompanying note was retained.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Анна пыталась получить деньги, угрожая раскрыть переписку.~Anna sought money by threatening to disclose correspondence.',
      solution:
        'Анна передала управляющему письмо с требованием денег как служебную записку. Её сопроводительная ' +
        'запись связывает её с письмом.~Anna passed the demand letter to the manager as an office note. Her ' +
        'accompanying record connects her to it.',
      solutionDetails:
        'Анна вложила требование денег в обычный пакет бумаг для управляющего и передала его до смены ' +
        'дежурства. В письме она угрожала раскрыть переписку, а её пометка на копии показывает, что она ' +
        'знала о содержимом конверта. Журнал передачи исключает версию о случайной путанице при смене.~' +
        'Anna placed the demand for money in an ordinary packet for the manager and passed it before the ' +
        'duty shift changed. The letter threatened to expose correspondence, and her note on the copy shows ' +
        'she knew what the envelope contained. The handover log rules out an accidental mix-up during the shift.',
      charge:
        'Анна передала требование денег с угрозой раскрытия переписки.~Anna delivered the demand for money with a threat to disclose correspondence.',
      testimony: `
        Анна принесла конверт как записку для управляющего.~Anna brought the envelope as a note for the manager.
        В журнале передачу отметили до смены дежурства.~The handover was logged before the shift change.
        Анна попросила подготовить копию служебной записки.~Anna requested a copy of an office note.
        Записку к конверту оставила помощница управляющего.~The manager’s assistant left the note with the envelope.`,
      alibis: `
        Я передавала управляющему бумаги.~I was passing papers to the manager.
        Я готовил смену на стойке.~I was preparing the shift at reception.
        Я редактировала бюллетень.~I was editing the newsletter.
        Я проверял входящую почту.~I was checking incoming mail.`,
      clues: `
        Письмо содержит требование денег и угрозу раскрытия переписки.
          ~The letter demands money and threatens to disclose correspondence.
          |Содержание подтверждает шантаж.
          ~The content establishes blackmail.
        Передача записана за Анной до смены дежурства.
          ~The log records Anna’s handover before the shift change.
          |Борис не принимал конверт на смене.
          ~Boris did not receive it during the shift change.
        В листе копирования указана служебная записка по запросу Анны.
          ~The copy log lists an office note requested by Anna.
          |Анна работала с запиской до передачи.
          ~Anna handled the note before delivery.
        На стойке видели бордовую одежду с белой брошью.
          ~A burgundy garment with a white brooch was seen at reception.
          |Описание совпадает с одеждой Анны.
          ~The description matches Anna’s clothes.
        Конверт пришёл из кабинета через служебный коридор.
          ~The envelope came from the office through the staff corridor.
          |Маршрут соответствует передаче помощницы.
          ~The route fits the assistant’s handover.
        Сопроводительная записка подписана Анной и повторяет требование.
          ~Anna signed the accompanying note, which repeats the demand.
          |Подпись и содержание связывают Анну с требованием.
          ~The signature and content connect Anna to the demand.`,
      falseLead:
        'Борис работал на стойке позже передачи письма.~Boris worked at reception after the letter was delivered.',
    },
    {
      culprit: 1,
      motive:
        'Борис требовал деньги после спора с управляющим.~Boris demanded money after a dispute with the manager.',
      solution:
        'Борис передал письмо при смене дежурства. Запись смены и его записка связывают его с ' +
        'требованием.~Boris delivered the letter during the shift change. The shift record and his note ' +
        'connect him to the demand.',
      solutionDetails:
        'Борис принёс конверт на стойку, когда принимал дежурство, и оформил его как служебную записку. ' +
        'Досрочная смена дала ему возможность передать письмо незаметно; копия и его собственная записка ' +
        'содержат то же требование денег. Почтовый журнал подтверждает, что конверт не пришёл извне.~' +
        'Boris brought the envelope to reception while taking over the shift and filed it as an office note. ' +
        'The early handover gave him a chance to pass it unnoticed; the copy and his own note contain the ' +
        'same demand for money. The mail log confirms the envelope did not arrive from outside.',
      charge:
        'Борис передал требование денег во время смены дежурства.~Boris delivered the demand during the shift change.',
      testimony: `
        Конверт принёс Борис, когда принимал стойку.~Boris brought the envelope when he took over reception.
        Смена началась раньше, я отметил это в журнале.~The shift began early; I logged it.
        Копию письма Борис попросил сохранить у стойки.~Boris asked for a copy to be kept at reception.
        Входящего конверта в утреннем журнале не было.~The morning incoming log had no such envelope.`,
      alibis: `
        Я была в кабинете с документами.~I was in the office with documents.
        Я принимал стойку от смены.~I was taking over reception.
        Я готовила бюллетень.~I was preparing the newsletter.
        Я проверял входящую почту.~I was checking incoming mail.`,
      clues: `
        В письме требуют деньги за молчание о переписке.
          ~The letter demands money in exchange for silence about correspondence.
          |Требование носит характер шантажа.
          ~The demand is blackmail.
        Передача совпадает с досрочной сменой Бориса.
          ~The handover coincides with Boris’s early shift change.
          |У Бориса был конверт на стойке.
          ~Boris had the envelope at reception.
        Копия оформлена как запись смены Бориса.
          ~The copy is filed as a note from Boris’s shift.
          |Копия появилась при его дежурстве.
          ~The copy appeared during his duty.
        У стойки видели чёрный пиджак и красный галстук.
          ~A black jacket and red tie were seen at reception.
          |Одежда совпадает с одеждой Бориса.
          ~The clothing matches Boris’s.
        Почтовая комната не отмечала входящего конверта.
          ~The mail room logged no incoming envelope.
          |Письмо поступило через стойку.
          ~The letter entered through reception.
        Записка Бориса о передаче содержит то же требование.
          ~Boris’s handover note contains the same demand.
          |Записка связывает Бориса с содержанием письма.
          ~The note connects Boris to the letter’s content.`,
      falseLead:
        'Анна имела доступ к бумагам, но конверт не получала.~Anna handled papers but did not receive this envelope.',
    },
    {
      culprit: 2,
      motive:
        'Лада хотела заставить управляющего оплатить спорный выпуск.~Lada sought to force payment for a disputed issue.',
      solution:
        'Лада передала письмо вместе с материалами бюллетеня. Сопроводительная записка связывает требование с ' +
        'её спором об оплате.~Lada sent the letter with newsletter materials. The note connects the demand to ' +
        'her payment dispute.',
      solutionDetails:
        'Лада вложила письмо с требованием оплаты в пачку бюллетеня в копировальной и отправила её через ' +
        'служебный коридор. Опись показывает, что письмо шло вместе с выпуском, а её сопроводительная ' +
        'записка связывает сумму требования со спором об оплате этого выпуска.~Lada put the payment demand ' +
        'inside the newsletter batch at the copy room and sent it through the service corridor. The inventory ' +
        'shows the letter travelled with the issue, and her cover note links the demanded amount to the payment ' +
        'dispute over that issue.',
      charge:
        'Лада передала письмо с угрозой, добиваясь оплаты выпуска.~Lada sent the threatening letter to force payment for the issue.',
      testimony: `
        Письмо лежало среди материалов бюллетеня.~The letter was among the newsletter materials.
        Передача была до смены Бориса.~The handover was before Boris’s shift.
        Лада забрала копии выпуска и приложила отдельную записку.
          ~Lada collected issue copies and attached a separate note.
        Конверт пришёл из копировальной, не с внешней почтой.~The envelope came from the copy room, not external mail.`,
      alibis: `
        Я передавала обычные документы.~I was passing ordinary documents.
        Я готовил смену позже.~I prepared the later shift.
        Я собирала материалы выпуска.~I was collecting issue materials.
        Я проверял почтовые записи.~I was checking mail records.`,
      clues: `
        В письме требуют оплатить выпуск под угрозой публикации переписки.
          ~The letter demands payment for the issue under threat of publishing correspondence.
          |Требование связано со спорной оплатой.
          ~The demand concerns the disputed payment.
        Передача отмечена до дежурства Бориса.
          ~The handover was logged before Boris’s shift.
          |Его смена не объясняет появление письма.
          ~His shift does not explain the letter’s arrival.
        В листе копирования письмо лежит в пачке Лады.
          ~The copy log places the letter in Lada’s batch.
          |Письмо сопровождало материалы редактора.
          ~The letter accompanied the editor’s materials.
        Кадр у стойки показывает передачу пачки, но не позволяет различить лицо или одежду.
          ~The reception image shows a packet being handed over but does not reveal a face or clothing.
          |Снимок подтверждает передачу, но не опознаёт отправителя.
          ~The image confirms a handover but does not identify the sender.
        Конверт прошёл из копировальной через служебный коридор.
          ~The envelope went from the copy room through the staff corridor.
          |Маршрут совпадает с передачей бюллетеня.
          ~The route matches the newsletter handover.
        В записке Лады указаны спорная оплата и требование письма.
          ~Lada’s note mentions both the payment dispute and the demand.
          |Записка связывает содержание с Ладой.
          ~The note connects Lada to the content.`,
      falseLead:
        'Михаил доставлял почту, но внешний конверт не регистрировал.~Mikhail handled mail but did not register an external envelope.',
    },
  ],
});
