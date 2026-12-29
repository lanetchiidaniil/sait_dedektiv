import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 8,
  title: 'Страховой случай~The Insurance Claim',
  location: 'Мастерская «Контур»~Contour Workshop',
  category: 'Страховое мошенничество~Insurance fraud',
  object: 'Заявление об ущербе~Damage claim',
  symbol: '▤',
  summary:
    'Мастерская заявила об ущербе после протечки. Страховщик обнаружил несовпадения в описи и ' +
    'фотографиях.~A workshop claimed for water damage. The insurer found discrepancies in the inventory ' +
    'and photographs.',
  note: 'Сотрудники отвечали за разные документы и помещения.~Staff handled different documents and rooms.',
  sceneTitle: 'Опись не сходится.~The inventory does not match.',
  sceneLead:
    'После осмотра страховщик сравнивает заявление с журналом мастерской.~After the inspection, the insurer compares the claim with the workshop log.',
  incidentTime: '11:00',
  interval: '09:00 — 11:00',
  metric: '3',
  metricLabel: 'версии описи~inventory versions',
  rooms:
    'Мастерская~Workshop|Кабинет директора~Director’s office|Бухгалтерия~Accounts office|Рабочий коридор~Work corridor|Архив описи~Inventory archive',
  witnesses: `
    Тамара Ясная
      ~Tamara Yasnaya
      |Мастер смены
      ~Shift supervisor
      |Синяя рабочая куртка и серый фартук.
      ~Blue work jacket and grey apron.
      |0
      |Я веду сменный журнал оборудования.
      ~I keep the shift equipment log.
    Рустам Невин
      ~Rustam Nevin
      |Инженер здания
      ~Building engineer
      |Охристый жилет и тёмные брюки.
      ~Ochre vest and dark trousers.
      |3
      |Я записываю результаты осмотра здания.
      ~I record building inspections.
    Люба Белова
      ~Lyuba Belova
      |Специалист страховщика
      ~Insurance assessor
      |Светлый плащ и бордовая папка.
      ~Light coat and burgundy folder.
      |1
      |Я сверяю заявление с описью.
      ~I compare claims with inventories.
    Семён Листин
      ~Semyon Listin
      |Архивист
      ~Archivist
      |Коричневый свитер и очки.
      ~Brown sweater and glasses.
      |4
      |Я храню подписанные описи.
      ~I retain signed inventories.`,
  suspects: `
    Марина Долина
      ~Marina Dolina
      |Директор мастерской
      ~Workshop director
      |Красный жакет с круглой брошью.
      ~Red jacket with a round brooch.
      |1
      |Я подписываю заявления мастерской.
      ~I sign workshop claims.
      |Марина подписала заявление по устаревшей описи.
      ~Marina signed a claim using an outdated inventory.
    Юрий Камень
      ~Yuri Kamen
      |Бухгалтер
      ~Accountant
      |Тёмно-синий костюм и полосатый галстук.
      ~Navy suit and striped tie.
      |2
      |Я сверяю суммы по ведомостям.
      ~I reconcile amounts in statements.
      |Юрий ошибся при переносе суммы.
      ~Yuri copied an amount incorrectly.
    Ольга Зорина
      ~Olga Zorina
      |Начальник склада
      ~Stock manager
      |Зелёный жилет с белой нашивкой.
      ~Green vest with a white patch.
      |0
      |Я отмечаю выдачу оборудования.
      ~I record equipment issues.
      |Ольга перепутала списанное и рабочее оборудование.
      ~Olga confused retired and working equipment.
    Павел Берег
      ~Pavel Bereg
      |Фотограф осмотра
      ~Inspection photographer
      |Серая куртка и жёлтая сумка.
      ~Grey jacket and yellow bag.
      |4
      |Я передаю снимки осмотра в архив.
      ~I send inspection photos to the archive.
      |Павел приложил снимок не той смены.
      ~Pavel attached an image from the wrong shift.`,
  clues: `
    Заявление об ущербе
      ~Damage claim
      |11:00
      |1
      |Заявленная сумма не совпадает с частью записей.
      ~The claimed amount differs from some records.
    Сменный журнал~Shift log|09:00|0|Журнал фиксирует состояние оборудования.~The log records equipment condition.
    Ведомость сумм~Amount statement|10:00|2|Ведомость приложена к заявлению.~The statement accompanies the claim.
    Снимки осмотра
      ~Inspection images
      |09:30
      |0
      |Снимки датированы во время осмотра.
      ~The images are dated during inspection.
    Лист выдачи~Issue sheet|10:15|3|В листе отмечено движение оборудования.~The sheet records equipment movements.
    Подписанная опись
      ~Signed inventory
      |10:45
      |4
      |Архивная опись предшествует протечке.
      ~The archived inventory predates the leak.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Марина хотела получить выплату за оборудование, которого уже не было в мастерской.~Marina sought payment for equipment no longer at the workshop.',
      solution:
        'Марина включила в заявление отсутствующее оборудование. Подписанная опись и её пояснение показывают ' +
        'сознательное расхождение.~Marina included absent equipment in the claim. The signed inventory and ' +
        'her note show the deliberate discrepancy.',
      solutionDetails:
        'До протечки часть приборов уже вывезли, и Марина знала об этом: она сама попросила оставить старый ' +
        'список. Затем она подписала заявление, где вывезенное оборудование указала как повреждённое. ' +
        'Сменный журнал и подписанная опись показывают, что расхождение было сознательным.~Some equipment ' +
        'had been removed before the leak, and Marina knew it: she asked to keep the old list. She then signed ' +
        'a claim listing the removed equipment as damaged. The shift log and signed inventory show the ' +
        'discrepancy was deliberate.',
      charge:
        'Марина подписала заведомо завышенное заявление ради выплаты.~Marina knowingly signed an inflated claim to obtain payment.',
      testimony: `
        До протечки часть оборудования уже вывезли.~Some equipment had left before the leak.
        Протечка затронула только одну комнату.~Only one room was affected by the leak.
        Марина попросила оставить в заявлении старый список.~Marina asked me to keep the old list in the claim.
        В подписанной описи вывезенные приборы уже отсутствуют.
          ~The signed inventory already excludes the removed items.`,
      alibis: `
        Я подписала заявление по старому списку.~I signed the claim from the old list.
        Я проверял суммы в бухгалтерии.~I checked amounts in accounts.
        Я отмечала выдачу приборов.~I logged equipment issues.
        Я передавал снимки в архив.~I sent the images to the archive.`,
      clues: `
        В заявлении есть приборы, вывезенные до протечки.
          ~The claim includes items removed before the leak.
          |Эти приборы не могли пострадать здесь.
          ~Those items could not have been damaged here.
        Журнал отмечает их отсутствие ещё до осмотра.
          ~The log records their absence before inspection.
          |Отсутствие предшествовало ущербу.
          ~Their absence preceded the damage.
        Суммы верны для указанного списка.
          ~The totals match the listed items.
          |Арифметическая ошибка не объясняет список.
          ~An arithmetic error does not explain the list.
        На снимках видна пустая площадка для этих приборов.
          ~Images show the empty equipment area.
          |Снимки подтверждают отсутствие приборов.
          ~Images confirm the items were absent.
        Лист выдачи подписан до протечки.
          ~The issue sheet was signed before the leak.
          |Приборы вывезли заранее.
          ~The items were removed earlier.
        На описи и записке Марины разные даты, записка просит оставить старый список.
          ~The inventory and Marina’s note differ in date; her note asks to retain the old list.
          |Марина знала об обновлении описи.
          ~Marina knew the inventory had changed.`,
      falseLead:
        'Юрий сверял суммы, и они соответствуют списку в заявлении.~Yuri checked the totals, which match the claim’s list.',
    },
    {
      culprit: 1,
      motive:
        'Юрий хотел покрыть недостачу в отчёте мастерской.~Yuri wanted to cover a shortfall in the workshop accounts.',
      solution:
        'Юрий увеличил сумму заявления после осмотра. Его пояснение к ведомости не совпадает с подписанной ' +
        'описью.~Yuri increased the claim amount after inspection. His statement conflicts with the signed ' +
        'inventory.',
      solutionDetails:
        'После осмотра Юрий изменил итог в ведомости, хотя состав приборов остался прежним и снимки не ' +
        'показывали нового ущерба. Он передал увеличенную сумму как окончательную. Его записка прямо ' +
        'связывает поправку с недостачей, а ранняя и поздняя версии показывают, когда он изменил расчёт.~' +
        'After the inspection, Yuri changed the total in the statement even though the equipment list stayed ' +
        'the same and the photos showed no new damage. He submitted the higher amount as final. His note ' +
        'directly links the adjustment to the shortfall, and the earlier and later versions show when he ' +
        'changed the calculation.',
      charge:
        'Юрий изменил сумму заявления, чтобы скрыть недостачу.~Yuri changed the claim amount to conceal a shortfall.',
      testimony: `
        Состояние приборов я записала до подготовки заявления.~I logged the items before the claim was prepared.
        Осмотр не выявил новых повреждений после 09:30.~No new damage was found after 09:30.
        Юрий прислал мне новую ведомость после осмотра.~Yuri sent me a new statement after inspection.
        Подписанная опись содержит меньшую стоимость.~The signed inventory has a lower value.`,
      alibis: `
        Я согласовывала осмотр.~I coordinated the inspection.
        Я готовил итоговую ведомость после осмотра.~I prepared the final statement after inspection.
        Я проверяла складские остатки.~I checked stock balances.
        Я оформлял снимки.~I filed the images.`,
      clues: `
        В заявлении сумма выше стоимости повреждённых приборов по описи.
          ~The claim exceeds the inventory value of damaged items.
          |Разница не подтверждена осмотром.
          ~The inspection does not support the difference.
        Сменный журнал не отмечает дополнительного ущерба.
          ~The shift log records no additional damage.
          |Нового повреждения после осмотра не было.
          ~There was no later damage.
        Ведомость Юрия содержит увеличенный итог при прежних позициях.
          ~Yuri’s statement has a higher total for the same items.
          |Изменена сумма, а не состав имущества.
          ~The amount changed, not the inventory.
        Снимки совпадают с первой описью.
          ~Images match the first inventory.
          |Фотографии не подтверждают рост суммы.
          ~The images do not support the increase.
        Лист выдачи не содержит новых перемещений.
          ~The issue sheet shows no new movements.
          |Перемещения не объясняют разницу.
          ~Movements do not explain the difference.
        К ведомости приложена записка Юрия о покрытии недостачи.
          ~Yuri’s note about covering the shortfall accompanies the statement.
          |Записка связывает изменение с недостачей.
          ~The note connects the change to the shortfall.`,
      falseLead:
        'Марина согласовала осмотр, но увеличение суммы появилось в ведомости Юрия.~Marina approved the ' +
        'inspection, but the increase appeared in Yuri’s statement.',
    },
    {
      culprit: 2,
      motive:
        'Ольга хотела получить выплату за приборы, списанные со склада.~Olga sought payment for items already retired from stock.',
      solution:
        'Ольга представила списанные приборы как повреждённые. Лист выдачи и её записка показывают, что они ' +
        'были списаны раньше.~Olga presented retired equipment as damaged. The issue sheet and her note show ' +
        'it had been retired earlier.',
      solutionDetails:
        'Ольга составила перечень после протечки, но включила в него приборы, уже списанные со склада и ' +
        'находившиеся вне зоны повреждения. Она знала их статус: подписала лист списания, а в записке ' +
        'попросила вернуть эти позиции в заявление. План осмотра, история описи и её подпись показывают, ' +
        'как она подготовила ложное требование.~Olga prepared the list after the leak but included equipment ' +
        'already retired from storage and outside the damaged area. She knew its status: she signed the ' +
        'retirement sheet and asked in a note to restore the items to the claim. The inspection plan, ' +
        'inventory history, and her signature show how she prepared the false claim.',
      charge:
        'Ольга включила списанные приборы в перечень повреждённых.~Olga added retired equipment to the damaged-items list.',
      testimony: `
        В сменном журнале приборы отмечены как списанные.~The shift log marks the items as retired.
        Протечка была в рабочей комнате, склад не пострадал.~The leak affected the workshop, not the store.
        Ольга передала мне перечень повреждённых приборов.~Olga gave me the damaged-items list.
        В описи есть отдельная отметка о списании.~The inventory has a separate retirement mark.`,
      alibis: `
        Я подписывала документы по осмотру.~I signed inspection papers.
        Я проверял стоимость по списку.~I checked prices against the list.
        Я готовила перечень со склада.~I prepared the stockroom list.
        Я снимал рабочую комнату.~I photographed the workshop.`,
      clues: `
        В заявлении списанные приборы названы повреждёнными.
          ~The claim calls retired items damaged.
          |Статус приборов указан неверно.
          ~The items’ status is incorrect.
        Журнал отмечает их списание до протечки.
          ~The log records retirement before the leak.
          |Приборы не находились в рабочей комнате.
          ~The items were not in the workshop.
        Ведомость повторяет перечень Ольги без поправок.
          ~The statement repeats Olga’s list unchanged.
          |Источник неверного списка установлен.
          ~The source of the incorrect list is clear.
        На снимках списанных приборов нет.
          ~The retired items do not appear in the images.
          |Осмотр не подтверждает их повреждение.
          ~The inspection does not confirm damage to them.
        Лист выдачи подписала Ольга при списании.
          ~Olga signed the issue sheet when the items were retired.
          |Ольга знала об их статусе.
          ~Olga knew their status.
        К описи приложена записка Ольги вернуть списанные позиции в перечень.
          ~The inventory includes Olga’s note asking to restore retired items to the list.
          |Записка подтверждает намеренное включение.
          ~The note establishes deliberate inclusion.`,
      falseLead:
        'Павел передал снимки осмотра, на них нет списанных приборов.~Pavel supplied the inspection images, which show none of the retired items.',
    },
  ],
});
