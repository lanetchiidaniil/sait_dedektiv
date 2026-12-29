import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 9,
  title: 'Двойная бухгалтерия~Double Accounts',
  location: 'Компания «Сосна»~Pine Company',
  category: 'Налоговое мошенничество~Tax fraud',
  object: 'Налоговая отчётность~Tax records',
  symbol: '▥',
  summary:
    'В отчётности компании обнаружены расхождения с подписанными первичными документами. Выясни, кто ' +
    'отвечает за ложные сведения.~The company’s tax report conflicts with signed source records. Find who ' +
    'is responsible for the false information.',
  note: 'Сотрудники работали с разными версиями отчёта.~Staff worked with different versions of the report.',
  sceneTitle: 'Две версии отчёта.~Two versions of a report.',
  sceneLead:
    'Проверяющий сопоставляет отчёт с архивом компании.~The reviewer compares the report with the company archive.',
  incidentTime: '14:00',
  interval: '12:00 — 14:00',
  metric: '3',
  metricLabel: 'набора документов~document sets',
  rooms:
    'Приёмная компании~Company reception|Кабинет директора~Director’s office|Бухгалтерия~Accounts ' +
    'office|Рабочий коридор~Work corridor|Архив отчётов~Report archive',
  witnesses: `
    Вера Тихая
      ~Vera Tikhaya
      |Секретарь
      ~Secretary
      |Светлая блузка с синим воротником.
      ~Light blouse with a blue collar.
      |0
      |Я регистрирую поступающие документы.
      ~I register incoming documents.
    Антон Мельник
      ~Anton Melnik
      |Руководитель отдела продаж
      ~Sales lead
      |Серый костюм и зелёный галстук.
      ~Grey suit and green tie.
      |1
      |Я подписываю сводки продаж.
      ~I sign sales summaries.
    Нина Кравцова
      ~Nina Kravtsova
      |Помощница бухгалтера
      ~Accounts assistant
      |Бежевый кардиган и чёрные очки.
      ~Beige cardigan and black glasses.
      |2
      |Я сверяю ведомости с отчётом.
      ~I reconcile statements with the report.
    Григорий Лесин
      ~Grigory Lesin
      |Архивист
      ~Archivist
      |Коричневый жилет и белая рубашка.
      ~Brown vest and white shirt.
      |4
      |Я сохраняю подписанные версии.
      ~I retain signed versions.`,
  suspects: `
    Дарья Полевая
      ~Darya Polevaya
      |Директор
      ~Director
      |Бордовый жакет с золотой брошью.
      ~Burgundy jacket with a gold brooch.
      |1
      |Я утверждаю итоговые отчёты.
      ~I approve final reports.
      |Дарья утвердила отчёт, не заметив старой версии.
      ~Darya approved the report without noticing an old version.
    Игорь Вьюгин
      ~Igor Vyugin
      |Главный бухгалтер
      ~Chief accountant
      |Тёмно-синий костюм и серый галстук.
      ~Navy suit and grey tie.
      |2
      |Я готовлю итоговые ведомости.
      ~I prepare final statements.
      |Игорь перенёс неверную сумму из черновика.
      ~Igor copied an incorrect total from a draft.
    Светлана Луговая
      ~Svetlana Lugovaya
      |Аналитик
      ~Analyst
      |Зелёный жакет и белый блокнот.
      ~Green jacket and white notebook.
      |2
      |Я готовлю аналитические сводки.
      ~I prepare analytical summaries.
      |Светлана использовала неполную сводку продаж.
      ~Svetlana used an incomplete sales summary.
    Марк Камышев
      ~Mark Kamyshev
      |Специалист по архиву
      ~Records specialist
      |Чёрная куртка и жёлтая папка.
      ~Black jacket and yellow folder.
      |4
      |Я выдаю старые версии отчётов.
      ~I issue older report versions.
      |Марк выдал устаревшую копию отчёта.
      ~Mark issued an outdated report copy.`,
  clues: `
    Поданный отчёт
      ~Filed report
      |14:00
      |1
      |Показатели отчёта расходятся с подписанными сводками.
      ~Report figures differ from signed summaries.
    Сводка продаж
      ~Sales summary
      |12:00
      |1
      |Подписанная сводка содержит итог продаж.
      ~The signed summary contains the sales total.
    Рабочая ведомость
      ~Working statement
      |13:00
      |2
      |Ведомость сохранена перед утверждением.
      ~The statement was saved before approval.
    Лист согласования
      ~Approval sheet
      |13:15
      |1
      |На листе отмечены участники согласования.
      ~The sheet records who approved the report.
    Журнал выдачи~Checkout log|13:30|3|Отмечена выдача копий между отделами.~Copies passed between departments.
    Архивная версия
      ~Archived version
      |13:45
      |4
      |Сохранена подписанная версия ведомости.
      ~A signed statement was archived.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Дарья хотела скрыть фактические результаты перед проверкой компании.~Darya wanted to conceal actual results before a company review.',
      solution:
        'Дарья утвердила изменённый отчёт, хотя получила верную сводку. Её пометка на листе согласования ' +
        'подтверждает намерение.~Darya approved the altered report despite receiving the correct summary. Her ' +
        'approval note establishes intent.',
      solutionDetails:
        'Дарья получила полную сводку продаж, но перед подписью утвердила отчёт с меньшим итогом. На листе ' +
        'согласования она отметила исключение строки, поэтому пропуск не был случайной ошибкой при передаче ' +
        'данных. Архивная версия, сводка и подпись показывают, где именно она изменила результат.~Darya ' +
        'received the complete sales summary but approved a report with a lower total before signing. She ' +
        'marked the row for exclusion on the approval sheet, so the omission was not an accidental transfer ' +
        'error. The archive version, summary, and signature show where she changed the result.',
      charge:
        'Дарья сознательно утвердила ложный итог, чтобы скрыть результаты.~Darya knowingly approved a false total to conceal results.',
      testimony: `
        Верную сводку я передала Дарье до согласования.~I gave Darya the correct summary before approval.
        Продажи в подписанной сводке выше итогового отчёта.~Signed sales exceed the final report.
        Ведомость до согласования содержала верный итог.~The statement had the correct total before approval.
        В архиве лежит версия с подписью Дарьи.~The archive holds a version signed by Darya.`,
      alibis: `
        Я проверяла итог перед подписью.~I checked the total before signing.
        Я готовил ведомость с исходной суммой.~I prepared the statement with the original total.
        Я сверяла аналитическую сводку.~I checked the analytical summary.
        Я выдавал архивные копии.~I issued archive copies.`,
      clues: `
        Итог отчёта ниже подписанной сводки.
          ~The report total is lower than the signed summary.
          |Расхождение подтверждено двумя документами.
          ~Two documents establish the discrepancy.
        Сводка с верным итогом передана Дарье.
          ~Darya received the summary with the correct total.
          |Она знала исходный показатель.
          ~She knew the original figure.
        Ведомость до согласования содержит верный итог.
          ~The pre-approval statement has the correct total.
          |Ошибка появилась после подготовки ведомости.
          ~The error appeared after preparation.
        Дарья подписала пометку заменить итог перед подачей.
          ~Darya signed a note to replace the total before filing.
          |Пометка связывает изменение с Дарьей.
          ~The note connects Darya to the change.
        Журнал отмечает передачу верной сводки в кабинет директора.
          ~The log records delivery of the correct summary to the director.
          |Доступ Дарьи к сводке подтверждён.
          ~Darya’s access to the summary is confirmed.
        Архив хранит подписанный лист с двумя итогами и указанием Дарьи.
          ~The archive holds the signed sheet with both totals and Darya’s instruction.
          |Указание подтверждает сознательное изменение.
          ~The instruction confirms a deliberate change.`,
      falseLead:
        'Игорь готовил ведомость с верной суммой.~Igor prepared the statement with the correct total.',
    },
    {
      culprit: 1,
      motive:
        'Игорь хотел скрыть недостачу в отчётности отдела.~Igor sought to conceal a shortfall in the department’s accounts.',
      solution:
        'Игорь изменил итог рабочей ведомости после сверки и передал его на подпись. Архивная версия и его ' +
        'пояснение показывают разницу.~Igor changed the working total after reconciliation and sent it for ' +
        'approval. The archive and his explanation reveal the difference.',
      solutionDetails:
        'После сверки Игорь изменил итог в рабочей ведомости, хотя исходная сводка уже содержала верные ' +
        'данные. Он передал исправленный вариант директору как готовый результат. История правок фиксирует ' +
        'его изменение до утверждения, а полная сводка доказывает, что он знал правильную сумму.~After ' +
        'reconciliation, Igor changed the total in the working statement even though the source summary ' +
        'already had the correct figures. He sent the altered version to the director as the final result. ' +
        'The revision history records his change before approval, and the full summary shows he knew the ' +
        'correct amount.',
      charge:
        'Игорь изменил итог ведомости, скрывая недостачу.~Igor changed the statement total to conceal a shortfall.',
      testimony: `
        Игорь принёс ведомость уже с новым итогом.~Igor brought the statement with a new total.
        Подписанная сводка продаж не менялась.~The signed sales summary did not change.
        После сверки Игорь попросил заменить итог ведомости.
          ~After reconciliation Igor requested a new statement total.
        Я сохранил версию до замены.~I retained the version before replacement.`,
      alibis: `
        Я подписала полученный итог.~I signed the total I received.
        Я готовил ведомость после сверки.~I prepared the statement after reconciliation.
        Я проверяла сводку продаж.~I checked the sales summary.
        Я выдал архивную копию.~I issued the archive copy.`,
      clues: `
        Отчёт повторяет поздний итог ведомости, расходящийся со сводкой.
          ~The report repeats the later statement total, which differs from the summary.
          |Источник расхождения находится в ведомости.
          ~The discrepancy originates in the statement.
        Подписанная сводка осталась без изменений.
          ~The signed summary remained unchanged.
          |Продажи не объясняют новый итог.
          ~Sales do not explain the new total.
        В рабочей ведомости итог заменён по запросу Игоря.
          ~The working total was replaced at Igor’s request.
          |Игорь инициировал изменение.
          ~Igor initiated the change.
        Лист согласования получил уже новый итог.
          ~The approval sheet already contained the new total.
          |Подпись директора появилась после изменения.
          ~The director signed after the change.
        Журнал отмечает выдачу ранней версии помощнице бухгалтера.
          ~The log records an early version issued to the accounts assistant.
          |Раннюю версию можно сравнить с поздней.
          ~The early and late versions can be compared.
        К ранней версии приложено пояснение Игоря о недостаче.
          ~Igor’s explanation of a shortfall accompanies the early version.
          |Пояснение связывает изменение с недостачей.
          ~The explanation connects the change to the shortfall.`,
      falseLead:
        'Дарья подписала полученный итог, но замена была сделана до её подписи.~Darya signed the total she received, after the replacement.',
    },
    {
      culprit: 2,
      motive:
        'Светлана хотела скрыть продажи своего отдела перед оценкой его работы.~Svetlana wanted to conceal her department’s sales before its review.',
      solution:
        'Светлана передала неполную аналитическую сводку как полную. Подписанная сводка и её пометка ' +
        'показывают исключённую строку.~Svetlana submitted an incomplete analytical summary as complete. The ' +
        'signed summary and her note identify the omitted row.',
      solutionDetails:
        'Светлана получила полную сводку до подготовки анализа, но удалила из своей версии строку продаж ' +
        'своего отдела. Затем она передала неполный файл как окончательный. Подписанная сводка сохранила ' +
        'строку, а история исправлений и её пометка подтверждают, что она убрала её намеренно.~Svetlana ' +
        'received the complete summary before preparing the analysis but removed the sales row for her ' +
        'department from her version. She then submitted the incomplete file as final. The signed summary ' +
        'preserved the row, while the revision history and her note confirm the omission was intentional.',
      charge:
        'Светлана сознательно исключила строку продаж из сводки.~Svetlana knowingly omitted a sales row from the summary.',
      testimony: `
        Светлана принесла аналитическую сводку для согласования.~Svetlana brought the analytical summary for approval.
        Подписанная сводка включает ещё одну строку продаж.~The signed summary includes one more sales row.
        Я получила сводку Светланы без этой строки.~I received Svetlana’s summary without that row.
        В архиве исходная строка есть.~The original row is in the archive.`,
      alibis: `
        Я согласовывала итоговую сводку.~I approved the final summary.
        Я сверял ведомость со сводкой аналитика.~I reconciled the statement with the analyst’s summary.
        Я готовила аналитическую сводку.~I prepared the analytical summary.
        Я хранил подписанные версии.~I retained the signed versions.`,
      clues: `
        В отчёте отсутствует строка из подписанной сводки.
          ~The report omits a row from the signed summary.
          |Итог отражает неполный список.
          ~The total reflects an incomplete list.
        Подписанная сводка содержит спорную строку.
          ~The signed summary includes the disputed row.
          |Продажа была учтена отделом.
          ~The department recorded the sale.
        Рабочая ведомость повторяет сводку Светланы.
          ~The working statement repeats Svetlana’s summary.
          |Ведомость не была источником пропуска.
          ~The statement was not the source of the omission.
        На листе согласования указана сводка Светланы.
          ~The approval sheet names Svetlana’s summary.
          |Директор получила уже неполный список.
          ~The director received an incomplete list.
        Журнал отмечает выдачу исходной сводки Светлане.
          ~The log records the original issued to Svetlana.
          |Она имела доступ к полной версии.
          ~She had access to the full version.
        В записке Светланы строка помечена для исключения до подачи.
          ~Svetlana’s note marks the row for exclusion before filing.
          |Пометка показывает намеренное исключение.
          ~The note establishes deliberate omission.`,
      falseLead:
        'Марк выдавал копии, но исходная архивная версия содержит строку.~Mark issued copies, but the archived original contains the row.',
    },
  ],
});
