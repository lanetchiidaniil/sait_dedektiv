import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 5,
  title: 'Последний фаворит~The Last Favourite',
  location: 'Конный комплекс «Ветер»~Wind Equestrian Centre',
  category: 'Похищение животного~Animal abduction',
  object: 'Жеребец Искра~Sparks the stallion',
  symbol: '♞',
  summary:
    'Перед финалом соревнований из выставочного стойла исчез призовой жеребец Искра. Кто-то увёл его без ' +
    'согласия владельца и отказался вернуть до выполнения своего условия.~Before the final, prize ' +
    'stallion Sparks vanished from his show stall. Someone took him without the owner’s consent and ' +
    'refused to return him until a condition was met.',
  note:
    'Сотрудники видели разные части комплекса. Сверяй их наблюдения с журналами.~Staff saw different ' +
    'parts of the centre. Compare their observations with the records.',
  sceneTitle: 'Стойло пусто.~The stall is empty.',
  sceneLead:
    'Искру не нашли в выставочном стойле. Ветеринар проверяет соседние помещения.~Sparks is missing from his show stall. The vet is checking nearby rooms.',
  incidentTime: '18:10',
  interval: '18:00 — 18:10',
  metric: '4',
  metricLabel: 'зоны комплекса~areas of the centre',
  rooms:
    'Выставочные стойла~Show stalls|Манеж~Arena|Кабинет судей~Judges’ office|Служебный проход~Service passage|Отдыховые стойла~Rest stalls',
  witnesses: `
    Никита Ларин
      ~Nikita Larin
      |Конюх
      ~Groom
      |Зелёная куртка, серые брюки и резиновые сапоги.
      ~Green jacket, grey trousers and rubber boots.
      |0
      |Я готовлю стойла и отмечаю, кому выдали щётки и поводья.
      ~I prepare the stalls and note who received brushes and lead ropes.
    Денис Волков
      ~Denis Volkov
      |Тренер разминки
      ~Warm-up coach
      |Синяя ветровка и чёрная кепка.
      ~Blue windbreaker and black cap.
      |1
      |Я веду очередь на разминку.
      ~I manage the warm-up queue.
    Ирина Левина
      ~Irina Levina
      |Секретарь судей
      ~Judges’ secretary
      |Бежевый жакет и очки в тонкой оправе.
      ~Beige jacket and thin-framed glasses.
      |2
      |Я записываю время выхода участников.
      ~I record competitors’ departure times.
    Олег Серов
      ~Oleg Serov
      |Ветеринар
      ~Veterinarian
      |Белая куртка и тёмные рабочие брюки.
      ~White jacket and dark work trousers.
      |4
      |Я осматриваю лошадей в отдыховых стойлах.
      ~I examine horses in the rest stalls.`,
  suspects: `
    Максим Громов
      ~Maxim Gromov
      |Тренер Искры
      ~Sparks’ trainer
      |Бордовый жилет с белой полосой и тёмная кепка.
      ~Burgundy vest with a white stripe and dark cap.
      |1
      |Я готовлю Искру к выходу.
      ~I prepare Sparks for the show.
      |Максим отвёл Искру на разминку, перепутав очередь.
      ~Maxim took Sparks to warm up after mixing up the queue.
    Вера Остина
      ~Vera Ostina
      |Распорядительница
      ~Event manager
      |Серое пальто и оранжевый бейдж.
      ~Grey coat and orange badge.
      |2
      |Я согласую расписание финала.
      ~I coordinate the final schedule.
      |Вера перенесла Искру из-за изменения расписания.
      ~Vera moved Sparks because the schedule changed.
    Антон Рябов
      ~Anton Ryabov
      |Смотритель комплекса
      ~Stable manager
      |Тёмно-зелёная куртка с жёлтой нашивкой.
      ~Dark green jacket with a yellow patch.
      |4
      |Я распределяю места в стойлах.
      ~I assign stall space.
      |Антон занял выставочное стойло для другого участника.
      ~Anton reassigned the show stall to another entrant.
    Лидия Мороз
      ~Lidia Moroz
      |Представительница владельца
      ~Owner’s representative
      |Синее пальто и серебристый шарф.
      ~Blue coat and silver scarf.
      |2
      |Я проверяю документы владельца.
      ~I check the owner’s paperwork.
      |Лидия распорядилась перевести Искру по ошибочной записи.
      ~Lidia ordered a transfer based on an incorrect entry.`,
  clues: `
    Запись о пропаже
      ~Missing horse report
      |18:10
      |0
      |В журнале стойла отмечено отсутствие Искры.
      ~The stall log notes that Sparks is missing.
    Очередь разминки
      ~Warm-up queue
      |18:00
      |2
      |Список выхода участников с отметками времени.
      ~A timed list of competitors.
    Лист перемещений~Transfer sheet|18:04|2|Записи о переводе между стойлами.~Records of transfers between stalls.
    Кадр манежа
      ~Arena still
      |18:06
      |1
      |На снимке видна часть прохода у манежа.
      ~The image shows part of the arena passage.
    След у прохода
      ~Passage observation
      |18:09
      |3
      |Смотритель отметил следы у служебного прохода.
      ~A caretaker noted activity in the service passage.
    Карточка отдыха
      ~Rest stall card
      |18:25
      |4
      |Карточка найденного Искры в отдыховом стойле.
      ~The rest stall card for the recovered Sparks.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Максим хотел вынудить владельца снять Искру с финала после спора о нагрузке.~Maxim wanted to force ' +
        'the owner to withdraw Sparks after a workload dispute.',
      solution:
        'Максим без согласия владельца увёл Искру и потребовал снять его с финала перед возвращением. ' +
        'Ветеринар нашёл жеребца и записку.~Maxim took Sparks without the owner’s consent and demanded ' +
        'withdrawal from the final before returning him. The vet found the horse and the note.',
      solutionDetails:
        'До своей очереди Максим вывел Искру с разминки и провёл его по служебному маршруту в отдыховое ' +
        'стойло. Там он оставил карточку с условием: владелец должен снять жеребца с финала, прежде чем ' +
        'Максим вернёт его. Следы подтверждают маршрут, а карточка — требование.~Before his turn, Maxim ' +
        'took Sparks from warm-up through the service route to a rest stall. He left a card saying the owner ' +
        'had to withdraw the stallion from the final before he would return him. The tracks support the route, ' +
        'and the card establishes the demand.',
      charge:
        'Максим увёл Искру и потребовал снять его с финала ради возвращения.~Maxim took Sparks and demanded withdrawal from the final before returning him.',
      testimony: `
        Я видела бордовый жилет с белой полосой рядом с Искрой.
          ~I saw a burgundy vest with a white stripe beside Sparks.
        Очередь Максима ещё не наступила, он ушёл с разминки раньше.
          ~Maxim’s turn had not come; he left the warm-up area early.
        В моём списке перевода не было разрешения распорядителя.
          ~My list contained no transfer approval from the manager.
        Искра стоял спокойно. На карточке было требование снять его с финала перед возвращением.
          ~Sparks was calm. The card demanded his withdrawal from the final before his return.`,
      alibis: `
        Я беспокоился о нагрузке и проверял состояние Искры.~I was concerned about his workload and checked Sparks.
        Я составляла очередь в кабинете.~I was preparing the queue in the office.
        Я проверял свободные стойла.~I was checking vacant stalls.
        Я сверяла документы владельца.~I was checking the owner’s documents.`,
      clues: `
        В 18:10 стойло отмечено пустым, следов беспокойства нет.
          ~At 18:10 the stall was empty, with no signs of distress.
          |Искру, вероятно, спокойно перевели.
          ~Sparks was probably moved calmly.
        Выход Максима назначен после 18:10.
          ~Maxim’s turn was after 18:10.
          |Разминка не объясняет его ранний уход.
          ~The warm-up does not explain his early departure.
        Лист перевода не подписан распорядителем.
          ~The transfer sheet lacks the manager’s approval.
          |Официального перевода не было.
          ~There was no official transfer.
        На кадре в 18:06 виден бордовый жилет с белой полосой.
          ~The 18:06 still shows a burgundy vest with a white stripe.
          |Одежда совпадает с жилетом Максима.
          ~The clothing matches Maxim’s vest.
        Нина отметила движение из выставочных стоил в отдыховые.
          ~Nina noted movement from show stalls to rest stalls.
          |Маршрут согласуется с переводом на отдых.
          ~The route fits a move to rest.
        На карточке Максим подписал требование снять Искру с финала перед возвращением.
          ~Maxim signed the card demanding withdrawal from the final before returning Sparks.
          |Подпись связывает Максима с требованием.
          ~The signature connects Maxim to the demand.`,
      falseLead:
        'Вера меняла расписание, но перевод она не утверждала.~Vera changed the schedule but did not approve a transfer.',
    },
    {
      culprit: 1,
      motive:
        'Вера хотела скрыть ошибку в расписании финала.~Vera wanted to conceal a scheduling error.',
      solution:
        'Вера без согласия владельца распорядилась увести Искру и потребовала подписать исправленное ' +
        'расписание перед возвращением жеребца.~Vera ordered Sparks taken without the owner’s consent and ' +
        'demanded a signed revised schedule before his return.',
      solutionDetails:
        'После двойной записи в очереди Вера распорядилась перевести Искру из выставочного стойла в ' +
        'отдыховое и подписала лист перемещения без согласования судей. Затем она оставила карточку с ' +
        'условием вернуть жеребца после подписи под исправленным расписанием. Подпись, маршрут и карточка ' +
        'показывают, что это был намеренный перевод, а не ошибка персонала.~After Sparks was listed twice ' +
        'in the warm-up queue, Vera ordered him moved from the show stall to a rest stall and signed the ' +
        'transfer sheet without the judges’ approval. She then left a card making his return conditional on ' +
        'signing the revised schedule. The signature, route, and card show this was deliberate, not a staff mistake.',
      charge:
        'Вера распорядилась увести Искру и поставила условием возвращения подпись под расписанием.~Vera ' +
        'ordered Sparks taken and made his return conditional on a signed schedule.',
      testimony: `
        Я слышала распоряжение подождать возле стойл, голос был похож на голос Веры.
          ~I heard someone tell us to wait by the stalls; it sounded like Vera.
        На разминке очередь дважды поменяли местами.~The warm-up order was changed twice.
        В расписании есть исправление Веры без отметки судей.
          ~The schedule has Vera’s correction without a judge’s mark.
        Искру привели по распоряжению распорядителя. В записке требовали подписать новое расписание перед возвращением.
          ~Sparks was brought in on the event manager’s instruction. The note demanded a signed new schedule before his return.`,
      alibis: `
        Я готовил следующего коня в манеже.~I was preparing the next horse in the arena.
        Я сверяла очередь после ошибки.~I was checking the queue after an error.
        Я проверял стойла у прохода.~I was checking stalls by the passage.
        Я связывалась с владельцем по поводу списка.~I was contacting the owner about the list.`,
      clues: `
        Журнал показывает пустое стойло в 18:10.
          ~The log shows an empty stall at 18:10.
          |Пропажа совпала с перестановкой очереди.
          ~The disappearance coincided with the reordered queue.
        В версии списка на 18:00 Искра записан дважды.
          ~The 18:00 list includes Sparks twice.
          |Ошибка создала конфликт двух выходов.
          ~The error created a conflict between two turns.
        На листе перевода стоит подпись Веры без согласования судей.
          ~The transfer sheet bears Vera’s signature without judges’ approval.
          |Вера распорядилась переводом.
          ~Vera ordered the transfer.
        Кадр в 18:06 показывает оранжевый бейдж у выставочных стоил.
          ~The 18:06 still shows an orange badge by the show stalls.
          |Бейдж совпадает с бейджем Веры.
          ~The badge matches Vera’s.
        Отмечен путь от стойл к месту отдыха, без выхода из комплекса.
          ~The route leads to the rest stalls, with no exit from the centre.
          |Искра оставался в комплексе.
          ~Sparks remained at the centre.
        К карточке приложена записка Веры с требованием подписать новое расписание перед возвращением Искры.
          ~The card includes Vera’s note demanding a signed new schedule before Sparks’ return.
          |Записка связывает удержание с расписанием.
          ~The note connects the withholding to the schedule.`,
      falseLead:
        'Максим следил за нагрузкой, но в этот раз перевод не оформлял.~Maxim monitored workload but did not arrange this move.',
    },
    {
      culprit: 2,
      motive:
        'Антон хотел скрыть ошибку при распределении стойл.~Anton wanted to hide a stall allocation error.',
      solution:
        'Антон увёл Искру без согласия владельца и потребовал утвердить исправленное назначение стойла перед ' +
        'возвращением жеребца.~Anton took Sparks without the owner’s consent and demanded approval of the ' +
        'corrected stall assignment before returning him.',
      solutionDetails:
        'В 18:04 Антон обнаружил двойное назначение стойла и исправил запись под кодом С-2. Вместо того ' +
        'чтобы сообщить об ошибке владельцу, он перевёл Искру через служебный проход в отдыховое стойло и ' +
        'оставил карточку: жеребца вернут после утверждения исправленного назначения. Код в листе и на ' +
        'карточке, а также маршрут подтверждают последовательность действий. Снимок не позволяет опознать ' +
        'человека по одежде.~At 18:04, Anton found a duplicate stall assignment and corrected the record ' +
        'under code C-2. Instead of telling the owner about the error, he moved Sparks through the service ' +
        'passage to a rest stall and left a card requiring approval of the corrected assignment before the ' +
        'stallion’s return. The matching code and route support the sequence. The image does not identify ' +
        'the person by clothing.',
      charge:
        'Антон увёл Искру и потребовал утвердить исправление до его возвращения.~Anton took Sparks and ' +
        'demanded approval of the correction before returning him.',
      testimony: `
        У прохода стоял человек, но в темноте свидетель не смог разобрать его лицо и одежду.
          ~A person was by the passage, but the witness could not make out their face or clothing in the dark.
        Искра в тот момент не выходил на разминку.~Sparks was not due to warm up then.
        В журнале два назначения одного стойла.~The log has two assignments for the same stall.
        Антон привёл Искру в отдыховое стойло. На карточке было условие возвращения — утвердить исправление.
          ~Anton brought Sparks to the rest stall. The card made his return conditional on approval of the correction.`,
      alibis: `
        Я работал с очередью в манеже.~I was handling the arena queue.
        Я проверяла расписание судей.~I was checking the judges’ schedule.
        Я распределял стойла и исправлял записи.~I was assigning stalls and correcting entries.
        Я проверяла документы владельца.~I was checking the owner’s documents.`,
      clues: `
        В 18:10 в выставочном стойле не было Искры.
          ~Sparks was absent from the show stall at 18:10.
          |Стойло освободили до финала.
          ~The stall was vacated before the final.
        Очередь Максима не менялась.
          ~Maxim’s slot did not change.
          |Расписание не требовало перевода Искры.
          ~The schedule did not require a move.
        В листе два назначения, у исправления стоит код С-2.
          ~The sheet has two assignments; the correction bears code C-2.
          |Код нужно сверить со списком бейджей.
          ~The code can be checked against the badge list.
        Кадр показывает фигуру у прохода, но не позволяет разобрать лицо или одежду.
          ~The still shows a figure by the passage, but the face and clothing cannot be made out.
          |Кадр подтверждает маршрут, но не опознаёт человека.
          ~The still supports the route but does not identify the person.
        Отметка прохода указывает на путь к отдыховым стойлам.
          ~The passage log points toward the rest stalls.
          |Маршрут совпадает с показанием ветеринара.
          ~The route matches the vet’s account.
        В карточке отдыха код С-2 стоит рядом с требованием утвердить исправление до возвращения Искры.
          ~The rest card puts code C-2 beside a demand to approve the correction before returning Sparks.
          |Один код связывает удержание с исправленным назначением.
          ~The shared code connects the withholding to the corrected allocation.`,
      falseLead:
        'Лидия проверяла бумаги владельца, но не назначала стойла.~Lidia checked the owner’s papers but did not assign stalls.',
    },
  ],
});
