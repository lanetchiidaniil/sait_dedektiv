import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 10,
  title: 'Тихий партнёр~The Silent Partner',
  location: 'Фонд «Маяк»~Beacon Foundation',
  category: 'Отмывание денег~Money laundering',
  object: 'Отчёт о платежах фонда~Foundation payment report',
  symbol: '◈',
  summary:
    'Проверка фонда выявила платежи с неподтверждённым происхождением. Установи, кто сознательно одобрил ' +
    'ложное обоснование.~A foundation review found payments with unverified origins. Determine who ' +
    'knowingly approved a false explanation.',
  note: 'Сотрудники проверяли разные части отчёта о платежах.~Staff reviewed different parts of the payment report.',
  sceneTitle: 'Платёж без объяснения.~A payment without an explanation.',
  sceneLead:
    'В отчёте фонда есть платёж, которого не подтверждают документы партнёра.~The foundation report ' +
    'contains a payment not supported by the partner’s documents.',
  incidentTime: '15:00',
  interval: '12:00 — 15:00',
  metric: '3',
  metricLabel: 'набора записей~sets of records',
  rooms:
    'Приёмная фонда~Foundation reception|Кабинет правления~Board office|Отдел проверки~Review ' +
    'office|Служебный коридор~Staff corridor|Архив фонда~Foundation archive',
  witnesses: `
    Елена Светлая
      ~Elena Svetlaya
      |Секретарь фонда
      ~Foundation secretary
      |Синий жакет и белый платок.
      ~Blue jacket and white scarf.
      |0
      |Я регистрирую документы правления.
      ~I register board documents.
    Вадим Озеров
      ~Vadim Ozerov
      |Представитель партнёра
      ~Partner representative
      |Серый костюм и зелёная папка.
      ~Grey suit and green folder.
      |1
      |Я подтверждаю сведения партнёра.
      ~I confirm the partner’s records.
    Полина Веткина
      ~Polina Vetkina
      |Проверяющая
      ~Reviewer
      |Бежевый кардиган и очки.
      ~Beige cardigan and glasses.
      |2
      |Я сверяю подтверждения платежей.
      ~I compare payment confirmations.
    Антон Листов
      ~Anton Listov
      |Архивист
      ~Archivist
      |Коричневый жилет и светлая рубашка.
      ~Brown vest and light shirt.
      |4
      |Я сохраняю версии отчётов.
      ~I retain report versions.`,
  suspects: `
    Рита Грачева
      ~Rita Gracheva
      |Председатель фонда
      ~Foundation chair
      |Бордовый жакет с серебряной брошью.
      ~Burgundy jacket with a silver brooch.
      |1
      |Я утверждаю отчёты фонда.
      ~I approve foundation reports.
      |Рита подписала отчёт по старой справке.
      ~Rita signed the report using an old statement.
    Олег Тихонов
      ~Oleg Tikhonov
      |Финансовый руководитель
      ~Finance lead
      |Тёмно-синий костюм и красный галстук.
      ~Navy suit and red tie.
      |2
      |Я готовлю финансовые пояснения.
      ~I prepare financial explanations.
      |Олег перенёс неверную сумму из черновика.
      ~Oleg copied an incorrect amount from a draft.
    Яна Полянская
      ~Yana Polyanskaya
      |Координатор партнёров
      ~Partner coordinator
      |Зелёный жакет с белой папкой.
      ~Green jacket with a white folder.
      |0
      |Я собираю подтверждения партнёров.
      ~I collect partner confirmations.
      |Яна приложила справку не того партнёра.
      ~Yana attached the wrong partner’s statement.
    Фёдор Мирный
      ~Fyodor Mirny
      |Редактор отчёта
      ~Report editor
      |Чёрный свитер и жёлтый блокнот.
      ~Black sweater and yellow notebook.
      |4
      |Я оформляю итоговый отчёт.
      ~I format the final report.
      |Фёдор неверно подписал приложение.
      ~Fyodor mislabelled an attachment.`,
  clues: `
    Отчёт фонда
      ~Foundation report
      |15:00
      |1
      |В отчёте есть платёж без подтверждённого объяснения.
      ~The report contains a payment without a verified explanation.
    Ответ партнёра
      ~Partner response
      |12:00
      |1
      |Партнёр подтвердил только часть сведений.
      ~The partner confirmed only part of the information.
    Лист проверки
      ~Review sheet
      |13:00
      |2
      |Проверяющая отметила спорную запись.
      ~The reviewer flagged the disputed entry.
    Лист согласования
      ~Approval sheet
      |13:30
      |1
      |На листе отмечены изменения и подписи.
      ~The sheet records changes and signatures.
    Журнал передачи
      ~Handover log
      |13:40
      |3
      |Записана передача материалов между отделами.
      ~The log records handovers between departments.
    Архивная справка
      ~Archived statement
      |14:30
      |4
      |Сохранены исходная справка и пояснение к отчёту.
      ~The original statement and report note were retained.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Рита хотела скрыть связь фонда с заинтересованным партнёром.~Rita wanted to conceal the foundation’s link to an interested partner.',
      solution:
        'Рита утвердила ложное обоснование платежа, хотя получила ответ партнёра. Её указание на листе ' +
        'согласования подтверждает знание расхождения.~Rita approved a false explanation despite receiving ' +
        'the partner’s response. Her instruction on the approval sheet shows she knew of the discrepancy.',
      solutionDetails:
        'До подписи Рита получила ответ партнёра, где спорный платёж не подтверждался. Несмотря на это, она ' +
        'оставила в отчёте отметку о подтверждённом платеже и утвердила его. Её указание на листе ' +
        'согласования и ранняя версия отчёта показывают, что она знала о расхождении.~Before signing, Rita ' +
        'received the partner’s response, which did not confirm the disputed payment. Despite that, she left ' +
        'the report marked as confirmed and approved it. Her instruction on the approval sheet and the early ' +
        'report version show she knew about the discrepancy.',
      charge:
        'Рита сознательно утвердила ложное объяснение платежа.~Rita knowingly approved a false payment explanation.',
      testimony: `
        Я передала Рите ответ партнёра до подписи.~I gave Rita the partner’s response before signing.
        Наш ответ не подтверждал спорную запись.~Our response did not support the disputed entry.
        Я отметила расхождение до согласования.~I flagged the discrepancy before approval.
        В архиве есть лист с указанием Риты.~The archive holds the sheet with Rita’s instruction.`,
      alibis: `
        Я проверила ответ и подписала отчёт.~I reviewed the response and signed the report.
        Я подготовил пояснение для согласования.~I prepared the explanation for approval.
        Я собрала ответы партнёров.~I collected partner responses.
        Я оформил приложения.~I formatted the attachments.`,
      clues: `
        Независимая проверка установила преступное происхождение средств. В отчёте платёж назван подтверждённым партнёром.
          ~An independent review established the criminal origin of the funds. The report calls the payment partner-confirmed.
          |Ложное подтверждение скрывает происхождение средств.
          ~The false confirmation conceals the funds’ origin.
        Ответ партнёра не подтверждает спорную запись.
          ~The partner’s response does not confirm the entry.
          |Подтверждение в отчёте отсутствует.
          ~The report lacks supporting confirmation.
        Лист проверки содержит предупреждение до подписи Риты.
          ~The review sheet flags the issue before Rita signed.
          |Риту предупредили о расхождении.
          ~Rita was warned.
        Рита подписала указание оставить спорный статус.
          ~Rita signed an instruction to retain the disputed status.
          |Изменение утверждено сознательно.
          ~The approval was deliberate.
        Журнал подтверждает передачу ответа в правление.
          ~The log confirms delivery of the response to the board.
          |Ответ был доступен до решения.
          ~The response was available before the decision.
        В архиве указание Риты хранится рядом с ответом партнёра.
          ~Rita’s instruction is archived beside the partner’s response.
          |Документы связывают решение с Ритой.
          ~The records connect Rita to the decision.`,
      falseLead:
        'Олег готовил пояснение, но предупреждение появилось до решения Риты.~Oleg prepared the explanation, but the warning preceded Rita’s decision.',
    },
    {
      culprit: 1,
      motive:
        'Олег хотел скрыть свою ответственность за неподтверждённый платёж.~Oleg wanted to conceal his responsibility for an unverified payment.',
      solution:
        'Олег заменил пояснение после проверки. Архивная версия и лист проверки показывают, что он знал об ' +
        'отсутствии подтверждения.~Oleg replaced the explanation after review. The archived version and ' +
        'review sheet show he knew confirmation was missing.',
      solutionDetails:
        'Олег получил ответ партнёра с отметкой о расхождении и подготовил пояснение к платежу. После ' +
        'проверки он заменил предупреждение нейтральным текстом, чтобы неподтверждённый платёж прошёл ' +
        'согласование. Архивная версия, реестр ответов и история отчёта фиксируют его доступ к ответу и ' +
        'замену текста.~Oleg received the partner’s response marked with a discrepancy and prepared the ' +
        'payment explanation. After review, he replaced the warning with neutral wording so the unconfirmed ' +
        'payment would pass approval. The archived version, response register, and report history establish ' +
        'his access to the response and the text replacement.',
      charge:
        'Олег заменил пояснение после предупреждения о расхождении.~Oleg replaced the explanation after being warned of the discrepancy.',
      testimony: `
        Олег передал в правление позднюю версию.~Oleg sent the later version to the board.
        Я не подтверждал спорный платёж.~I did not confirm the disputed payment.
        Я передала предупреждение Олегу до замены.~I gave Oleg the warning before the change.
        Архив хранит пояснение до исправления.~The archive holds the explanation before revision.`,
      alibis: `
        Я подписала полученный отчёт.~I signed the report I received.
        Я готовил пояснение после проверки.~I prepared the explanation after review.
        Я собирала ответы партнёров.~I collected partner responses.
        Я оформлял приложения.~I formatted the attachments.`,
      clues: `
        Независимая проверка установила преступное происхождение средств. Отчёт содержит позднее пояснение Олега.
          ~An independent review established the criminal origin of the funds. The report contains Oleg’s later explanation.
          |Спорный текст появился после проверки.
          ~The disputed text appeared after review.
        Ответ партнёра не подтверждает платежа.
          ~The partner response does not confirm the payment.
          |Исходное подтверждение отсутствует.
          ~The original confirmation is absent.
        В листе проверки есть отметка о передаче предупреждения Олегу.
          ~The review sheet records the warning delivered to Oleg.
          |Олег знал о расхождении.
          ~Oleg knew of the discrepancy.
        На листе согласования новая версия появилась до подписи Риты.
          ~The new version reached the approval sheet before Rita signed.
          |Подпись Риты не объясняет замену.
          ~Rita’s signature does not explain the substitution.
        Журнал отмечает выдачу пояснения Олегу после проверки.
          ~The log records the explanation issued to Oleg after review.
          |У Олега была возможность изменить текст.
          ~Oleg could change the text.
        Архивная версия содержит его пометку убрать предупреждение.
          ~The archived version contains his note to remove the warning.
          |Пометка подтверждает намеренную замену.
          ~The note establishes deliberate replacement.`,
      falseLead:
        'Рита подписала отчёт после замены пояснения.~Rita signed after the explanation was replaced.',
    },
    {
      culprit: 2,
      motive:
        'Яна хотела скрыть конфликт интересов при выборе партнёра.~Yana wanted to hide a conflict of interest in the choice of partner.',
      solution:
        'Яна передала справку другого партнёра как подтверждение платежа. Ответ партнёра и её ' +
        'сопроводительная записка раскрывают подмену.~Yana submitted another partner’s statement as payment ' +
        'confirmation. The response and her note reveal the substitution.',
      solutionDetails:
        'Яна получила справку, относившуюся к другому партнёру, и приложила её к спорному платежу как ' +
        'подтверждение. Затем она попросила перенести документ в нужное приложение, хотя исходное название ' +
        'партнёра было известно заранее. Реестр, архивная справка и история отчёта показывают, что это была ' +
        'сознательная подмена.~Yana received a statement belonging to a different partner and attached it ' +
        'to the disputed payment as confirmation. She then requested that the document be moved into the ' +
        'relevant attachment even though its original partner name was already known. The register, archived ' +
        'statement, and report history show the substitution was deliberate.',
      charge:
        'Яна сознательно выдала чужую справку за подтверждение.~Yana knowingly presented another partner’s statement as confirmation.',
      testimony: `
        Яна передала справку вместе с пояснением.~Yana supplied the statement with an explanation.
        В справке указано другое название партнёра.~The statement names a different partner.
        Я отметила несовпадение названий.~I flagged the mismatch in names.
        В архиве есть исходная справка с пометкой Яны.~The archive has the original statement with Yana’s note.`,
      alibis: `
        Я утверждала отчёт по приложенной справке.~I approved the report using the attachment.
        Я сверял суммы по полученным бумагам.~I checked totals against the papers received.
        Я передала справку партнёра.~I supplied the partner’s statement.
        Я оформлял название приложения.~I formatted the attachment title.`,
      clues: `
        Независимая проверка установила преступное происхождение средств. Отчёт относит справку к спорному платежу.
          ~An independent review established the criminal origin of the funds. The report links the statement to the disputed payment.
          |Приложение служит обоснованием платежа.
          ~The attachment is used to justify the payment.
        Ответ партнёра называет другую организацию в приложении.
          ~The response identifies a different organization in the attachment.
          |Справка не относится к этому платежу.
          ~The statement does not cover this payment.
        Проверяющая отметила несовпадение названий.
          ~The reviewer flagged the mismatched names.
          |Ошибка была замечена до утверждения.
          ~The mismatch was noticed before approval.
        На листе передачи стоит подпись Яны и исходное название.
          ~The handover sheet bears Yana’s signature and the original name.
          |Яна видела исходное название.
          ~Yana saw the original name.
        Журнал отмечает выдачу справки Яне.
          ~The log records the statement issued to Yana.
          |Источник приложения установлен.
          ~The attachment’s source is established.
        Архивная записка Яны предписывает использовать справку для спорного платежа.
          ~Yana’s archived note directs use of the statement for the disputed payment.
          |Записка подтверждает сознательное использование чужой справки.
          ~The note confirms deliberate use of the wrong statement.`,
      falseLead:
        'Фёдор оформил приложение, но исходную справку передала Яна.~Fyodor formatted the attachment, but Yana supplied the original statement.',
    },
  ],
});
