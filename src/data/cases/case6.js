import { makeStory } from './storyBuilder.js';

export default makeStory({
  number: 6,
  title: 'Чужая победа~Someone Else’s Victory',
  location: 'Дом городских конкурсов~City Contest Hall',
  category: 'Мошенничество~Fraud',
  object: 'Приз конкурса проектов~Project contest prize',
  symbol: '◇',
  summary:
    'Победитель конкурса получил приз за проект, авторство которого оспорили. Проверь протоколы и ' +
    'материалы участников.~The winner received a prize for a project whose authorship is disputed. ' +
    'Examine the records and entries.',
  note: 'Участники видели только отдельные этапы конкурса.~Participants saw only parts of the contest.',
  sceneTitle: 'Авторство оспорено.~Authorship is disputed.',
  sceneLead:
    'После объявления результатов поступила жалоба на подмену заявки.~A complaint about a substituted entry arrived after the results.',
  incidentTime: '16:30',
  interval: '15:40 — 16:30',
  metric: '3',
  metricLabel: 'этапа конкурса~contest stages',
  rooms:
    'Зал конкурса~Contest hall|Кабинет жюри~Jury room|Регистрационная~Registration room|Коридор участников~Entrants’ corridor|Архив заявок~Entry archive',
  witnesses: `
    Ася Белова
      ~Asya Belova
      |Ведущая
      ~Host
      |Белый жакет и зелёный шарф.
      ~White jacket and green scarf.
      |0
      |Я объявляю результаты со сцены.
      ~I announce results on stage.
    Пётр Ланин
      ~Pyotr Lanin
      |Секретарь жюри
      ~Jury secretary
      |Серый костюм и синие очки.
      ~Grey suit and blue glasses.
      |1
      |Я храню подписанные протоколы.
      ~I keep signed minutes.
    Ева Рудина
      ~Eva Rudina
      |Регистратор
      ~Registrar
      |Синяя кофта с круглым значком.
      ~Blue sweater with a round badge.
      |2
      |Я отмечаю приём заявок.
      ~I log entry submissions.
    Роман Озёрный
      ~Roman Ozerny
      |Архивист
      ~Archivist
      |Коричневый жилет и светлая рубашка.
      ~Brown vest and light shirt.
      |4
      |Я выдаю архивные копии по журналу.
      ~I issue archive copies against the log.`,
  suspects: `
    Мила Котова
      ~Mila Kotova
      |Координатор конкурса
      ~Contest coordinator
      |Красный жакет с серебристой застёжкой.
      ~Red jacket with a silver clasp.
      |2
      |Я свожу списки участников.
      ~I consolidate entrant lists.
      |Мила перепутала две заявки при регистрации.
      ~Mila mixed up two entries during registration.
    Глеб Тихов
      ~Gleb Tikhov
      |Член жюри
      ~Juror
      |Тёмный костюм и белая бабочка.
      ~Dark suit and white bow tie.
      |1
      |Я проверяю оценки жюри.
      ~I check jury scores.
      |Глеб пересмотрел оценку по просьбе жюри.
      ~Gleb revised a score at the jury’s request.
    Алла Речная
      ~Alla Rechnaya
      |Редактор сборника
      ~Anthology editor
      |Фиолетовый жакет и жёлтый блокнот.
      ~Purple jacket and yellow notebook.
      |4
      |Я готовлю проекты к публикации.
      ~I prepare projects for publication.
      |Алла использовала черновик вместо финального текста.
      ~Alla used a draft instead of the final text.
    Илья Вестин
      ~Ilya Vestin
      |Представитель участника
      ~Entrant representative
      |Светлое пальто и красный портфель.
      ~Light coat and red briefcase.
      |0
      |Я помогаю участнику с презентацией.
      ~I help an entrant present.
      |Илья передал жюри неверную копию проекта.
      ~Ilya gave the jury the wrong project copy.`,
  clues: `
    Спорная заявка
      ~Disputed entry
      |16:30
      |0
      |В заявке обнаружено расхождение с авторской копией.
      ~The entry differs from the author’s copy.
    Протокол жюри~Jury minutes|16:10|1|Подписанные оценки и список проектов.~Signed scores and project list.
    Журнал приёма
      ~Intake register
      |15:40
      |2
      |Отметки о версиях поступивших файлов.
      ~Records of submitted file versions.
    Кадр у стойки
      ~Desk image
      |15:45
      |2
      |На кадре видна одежда человека у стойки.
      ~A still shows the clothing of someone at the desk.
    Лист выдачи копий
      ~Copy checkout sheet
      |15:55
      |3
      |Отметки о перемещении копий между комнатами.
      ~Records of copies moving between rooms.
    Архивный экземпляр
      ~Archive copy
      |16:25
      |4
      |Сохранённая версия проекта и сопроводительная записка.
      ~A preserved project version and accompanying note.`,
  versions: [
    {
      culprit: 0,
      motive:
        'Мила хотела помочь знакомому участнику победить.~Mila wanted a participant she knew to win.',
      solution:
        'Мила подменила зарегистрированную заявку версией знакомого. Архивная копия сохранила исходную ' +
        'запись.~Mila substituted the registered entry with her acquaintance’s version. The archive retained ' +
        'the original.',
      solutionDetails:
        'После приёма заявок Мила обновила регистрационный список и внесла туда версию проекта своего ' +
        'знакомого. Жюри получило уже изменённые данные и оценило заявку под новым названием. Квитанция и ' +
        'архивная копия сохранили исходное название и подпись автора, поэтому подмену удалось обнаружить.~After ' +
        'entries were received, Mila updated the registration list with her acquaintance’s version of the ' +
        'project. The jury received the altered information and scored the entry under its new title. The ' +
        'receipt and archive copy preserved the original title and author’s signature, revealing the substitution.',
      charge:
        'Мила намеренно заменила заявку на этапе регистрации.~Mila deliberately replaced the entry during registration.',
      testimony: `
        Я объявляла имя из списка, который принесли со стойки.
          ~I announced the name from the list brought from the desk.
        Подписанные оценки соответствуют проекту из списка.~The signed scores match the project on the list.
        Мила попросила меня отойти, пока она обновляла список.~Mila asked me to step away while she updated the list.
        Исходная копия отличается от версии у жюри.~The original copy differs from the jury’s version.`,
      alibis: `
        Я обновляла список после приёма заявок.~I updated the list after intake.
        Я сверял оценки в кабинете.~I checked scores in the jury room.
        Я готовила сборник в архиве.~I prepared the anthology in the archive.
        Я ждал начала презентации в зале.~I waited in the hall for the presentation.`,
      clues: `
        В объявленной заявке изменён титульный лист.
          ~The announced entry has a changed title page.
          |Различие возникло до объявления.
          ~The difference predates the announcement.
        Оценки выставлены проекту из списка регистрации.
          ~Scores refer to the registered project.
          |Жюри оценивало уже изменённый список.
          ~The jury used the altered list.
        Обновление списка записано под именем Милы.
          ~The list update is recorded under Mila’s name.
          |Мила отвечала за изменение списка.
          ~Mila was responsible for the change.
        На кадре красный жакет у стойки.
          ~The still shows a red jacket at the desk.
          |Одежда совпадает с одеждой Милы.
          ~The clothing matches Mila’s.
        Копию из архива в это время не выдавали.
          ~No archive copy was issued then.
          |Подмена произошла в регистрационном списке.
          ~The substitution occurred in the registration list.
        На исходной копии есть записка автора с другим названием.
          ~The original copy includes the author’s note with a different title.
          |Архив подтверждает исходное авторство.
          ~The archive establishes the original authorship.`,
      falseLead:
        'Глеб работал с оценками, но подписанные оценки не менялись.~Gleb handled scores, but the signed scores did not change.',
    },
    {
      culprit: 1,
      motive:
        'Глеб хотел обеспечить победу проекту партнёра.~Gleb wanted his partner’s project to win.',
      solution:
        'Глеб изменил итоговый протокол после заседания жюри. Подписанная копия сохранила первоначальные ' +
        'оценки.~Gleb changed the final minutes after the jury meeting. The signed copy retained the original ' +
        'scores.',
      solutionDetails:
        'После заседания Глеб получил итоговый лист, свёл результаты и заменил сумму в версии для объявления, ' +
        'чтобы победил проект его партнёра. Подписанный протокол и архивная копия сохранили прежние оценки; ' +
        'журнал выдачи подтверждает, что именно Глеб забрал итоговый лист.~After the jury meeting, Gleb ' +
        'collected the final sheet, compiled the results, and changed the total in the announcement copy so ' +
        'his partner’s project would win. The signed minutes and archive copy preserve the original scores, ' +
        'and the checkout log shows Gleb took the final sheet.',
      charge:
        'Глеб заменил итоговый протокол ради партнёра.~Gleb replaced the final minutes to favour his partner.',
      testimony: `
        Я получила два разных итоговых списка.~I received two different final lists.
        Подписанный протокол отличается от списка ведущей.~The signed minutes differ from the host’s list.
        Регистрационные заявки после приёма не менялись.~The entries did not change after intake.
        Я сохранил подписанную копию до объявления.~I kept the signed copy before the announcement.`,
      alibis: `
        Я передала жюри исходный список.~I gave the jury the original list.
        Я сводил итоги после заседания.~I compiled the totals after the meeting.
        Я готовила материалы для печати.~I prepared materials for printing.
        Я ждал объявления в зале.~I waited in the hall for the announcement.`,
      clues: `
        В списке победителей один итог отличается от подписанной копии.
          ~One total in the winner list differs from the signed copy.
          |Расхождение касается подсчёта, не авторства.
          ~The discrepancy concerns scoring, not authorship.
        Подписанные оценки дают другого победителя.
          ~The signed scores produce a different winner.
          |Итог изменили после голосования.
          ~The total changed after voting.
        Журнал заявок не содержит поздних изменений.
          ~The intake register shows no late changes.
          |Регистрация не объясняет расхождение.
          ~Registration does not explain the discrepancy.
        У стойки видна синяя кофта регистратора без документов.
          ~The registrar’s blue sweater appears at the desk without papers.
          |Кадр не показывает работу с протоколом.
          ~The still does not show work on the minutes.
        В листе выдачи Глеб расписался за итоговый лист.
          ~Gleb signed for the final sheet on the checkout log.
          |Он получил лист между заседанием и объявлением.
          ~He obtained the sheet between meeting and announcement.
        Архивная копия содержит исходные суммы и подпись жюри.
          ~The archive copy holds the original totals and jury signature.
          |Подмена видна при сравнении двух протоколов.
          ~The two versions reveal the replacement.`,
      falseLead:
        'Мила вела регистрацию, но записи заявок остались прежними.~Mila managed registration, but the entry records remained unchanged.',
    },
    {
      culprit: 2,
      motive:
        'Алла хотела присвоить авторство для сборника.~Alla wanted to claim authorship in the anthology.',
      solution:
        'Алла выдала редакторский черновик за авторскую заявку. Архивная версия и лист выдачи показывают ' +
        'замену.~Alla passed an editorial draft off as the author’s entry. The archive version and checkout ' +
        'sheet show the substitution.',
      solutionDetails:
        'До заседания Алла забрала из архива редакторский черновик под кодом Р-4 и передала его вместо ' +
        'принятого авторского текста. Жюри оценивало уже подменённую версию, а ведущая объявила её название. ' +
        'Квитанция приёма и архивный экземпляр сохранили исходный текст и подпись автора; лист выдачи ' +
        'связывает черновик с Аллой.~Before the meeting, Alla collected the editorial draft marked R-4 from ' +
        'the archive and submitted it in place of the accepted author’s text. The jury scored the substituted ' +
        'version, and the host announced its title. The intake receipt and archive copy preserve the original ' +
        'text and author’s signature; the checkout sheet links the draft to Alla.',
      charge:
        'Алла подменила авторскую заявку редакторским черновиком.~Alla substituted an editorial draft for the author’s entry.',
      testimony: `
        В объявлении прозвучало название из редакторского черновика.
          ~The announcement used the editorial draft’s title.
        Жюри оценивало текст без имени редактора.~The jury scored a text without the editor’s name.
        На приёме название было другим.~The title was different at intake.
        Алла получила черновик до заседания, оригинал остался у меня.
          ~Alla collected the draft before judging; I kept the original.`,
      alibis: `
        Я зарегистрировала оригинал без изменений.~I registered the original unchanged.
        Я сверял оценки в кабинете жюри и оставался там до передачи протокола.~I checked scores in the jury room and stayed there until I handed over the minutes.
        Я готовила редакторский вариант в архиве.~I prepared an editorial version in the archive.
        Я помогал участнику перед выходом.~I helped the entrant before going on stage.`,
      clues: `
        Спорная заявка содержит редакторские пометки.
          ~The disputed entry contains editorial marks.
          |Это не чистовая авторская копия.
          ~It is not the author’s clean copy.
        Оценки совпадают с подписанным протоколом.
          ~Scores match the signed minutes.
          |Изменение баллов не объясняет спор.
          ~Changed scores do not explain the dispute.
        При регистрации отмечено исходное название.
          ~The original title appears in the intake log.
          |Подмена случилась после приёма.
          ~The substitution happened after intake.
        Кадр показывает передачу папки у архива, но лица и одежду разобрать нельзя.
          ~The image shows a folder being handed over by the archive, but the face and clothing are unclear.
          |Кадр подтверждает передачу черновика, но не опознаёт человека.
          ~The image confirms a draft was handed over but does not identify the person.
        В листе выдачи код Р-4 стоит рядом с редакторской копией.
          ~The checkout sheet pairs code R-4 with the editorial copy.
          |Код связывает получателя с черновиком.
          ~The code connects the recipient to the draft.
        Оригинал хранит подпись автора, отсутствующую в черновике.
          ~The original bears the author’s signature, absent from the draft.
          |Архив различает две версии и их авторство.
          ~The archive distinguishes the versions and authorship.`,
      falseLead:
        'Илья передавал презентацию, но не получал редакторский черновик.~Ilya handled the presentation but never collected the editorial draft.',
    },
  ],
});
