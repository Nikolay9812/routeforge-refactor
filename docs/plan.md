RouteForge Manual Rebuild Plan

Цел

Да изградя RouteForge от нулата, без AI agent да пише проекта вместо мен.

AI може да се използва само като:

- учител
- reviewer
- debugger
- архитектурен съветник
- обяснител

AI не трябва да:

- генерира цели feature-и
- променя файлове автоматично
- решава структурата вместо мен
- добавя libraries без да разбирам защо
- строи backend, UI или business logic без мое разбиране

Основната цел не е просто проектът да работи.
Основната цел е аз да разбирам проекта.

---

0. Основно правило

Преди да създам файл, трябва да мога да отговоря на тези въпроси:

1. Защо този файл съществува?
2. Кой го използва?
3. Какво трябва да има вътре?
4. Какво не трябва да има вътре?
5. Как ще разбера дали работи?

Ако не мога да отговоря, не създавам файла още.

---

1. Какво правя със стария RouteForge

Старият RouteForge не се трие.

Той става:

routeforge-prototype

Използва се само като reference за:

- product idea
- screenshots
- context decisions
- business rules
- UI inspiration
- грешки, които не искам да повторя

Не копирам код от стария проект, ако не го разбирам.

Новият проект ще бъде:

routeforge-manual

или:

routeforge-clean

---

2. Новият принцип

Новият RouteForge се строи на малки стъпки.

Не правя:

- mobile app
- admin panel
- backend
- PDFs
- RLS
- storage
- exports

всичко наведнъж.

Първо строя най-важното ядро:

Courier mobile daily workflow

Тоест:

Куриерът отваря app-а
вижда днешния ден
стартира смяна
попълва отчет
подписва
потвърждава
отчетът се заключва
на следващия ден има нов ден

---

3. Финална product посока за mobile

В mobile app няма отделен "Bericht" tab.

Home е главният работен екран.

Bottom tabs:

Home
Historie
Postfach
Profil

Home съдържа целия daily workflow:

1. Преди смяна
2. Стартирана смяна
3. Попълване на дневен отчет
4. Подпис
5. Потвърждение
6. Завършен ден / няма повече задачи

Това е по-добро за куриер, защото куриерът не мисли в “страници”.
Той мисли в “какво трябва да направя днес”.

---

4. Технологии — първа версия

Първата чиста версия използва само mobile.

Phase A stack

Expo React Native
TypeScript
Expo Router
React Native StyleSheet или NativeWind
AsyncStorage по-късно

Не добавям backend още.

Не добавям admin още.

Не добавям InsForge още.

Не добавям monorepo още, ако не ми трябва.

---

5. Първо решение: simple repo или monorepo?

Препоръка

За manual rebuild започвам просто:

routeforge-clean/
├── app/
├── components/
├── constants/
├── features/
├── lib/
├── types/
├── docs/
└── package.json

Не започвам веднага с:

apps/mobile
apps/admin
packages/shared
insforge

Причина:

Monorepo е добро за голям проект, но в началото добавя шум.
Първо трябва да разбера mobile core.

Когато mobile core стане стабилен, тогава мога да премина към monorepo.

---

6. Milestone 1 — Project setup

Цел

Да създам чист Expo проект и да разбера как работи структурата.

Стъпки

1. Създай нов проект

npx create-expo-app@latest routeforge-clean

2. Влез в проекта

cd routeforge-clean

3. Стартирай app-а

npx expo start

4. Провери

Трябва да можеш да отвориш app-а на телефон или emulator.

Какво трябва да разбера

- Какво е "app/"
- Как работи Expo Router
- Как се стартира app
- Къде е root layout
- Къде се добавят screens
- Какво прави "package.json"

Не продължавам, ако

- не мога да стартирам проекта
- не знам къде е началният screen
- не разбирам как app-ът зарежда първата страница

---

7. Milestone 2 — Clean folder structure

Цел

Да създам минимална структура, която разбирам.

Структура

app/
├── _layout.tsx
└── (tabs)/
    ├── _layout.tsx
    ├── index.tsx
    ├── history.tsx
    ├── mailbox.tsx
    └── profile.tsx

components/
├── ui/
└── layout/

features/
└── daily-workflow/

constants/
├── colors.ts
├── spacing.ts
└── typography.ts

types/
└── index.ts

docs/
└── manual-rebuild-plan.md

Правило

Не създавам папка, ако нямам файл за нея.

Не създавам “архитектурни” папки само защото звучат професионално.

---

8. Milestone 3 — Bottom tabs

Цел

Да направя navigation с 4 tab-а.

Tabs:

Home
Historie
Postfach
Profil

Home

Показва placeholder:

Heute
Keine aktive Schicht
Schicht starten

Historie

Показва placeholder:

Noch keine abgeschlossenen Tage

Postfach

Показва placeholder:

Keine neuen Nachrichten

Profil

Показва placeholder:

Ivan Ivanov
Ivanov Transport
Kurier

Какво трябва да разбера

- Как работи tab navigation
- Как се създават tab screens
- Как се сменят иконки/labels
- Как се задава header
- Какво е layout route

---

9. Milestone 4 — Design tokens

Цел

Да не пиша random colors навсякъде.

Създавам:

constants/colors.ts
constants/spacing.ts
constants/typography.ts

Примерна идея

primary
background
card
text
mutedText
border
success
warning
danger

Правило

Не използвам random hex стойности директно в components.

Грешно:

backgroundColor: "#2563eb"

По-добре:

backgroundColor: colors.primary

Какво трябва да разбера

- Как се централизира стил
- Какво е design token
- Защо не се дублират цветове
- Как после се сменя цял visual language от едно място

---

10. Milestone 5 — Home daily workflow states

Цел

Home да не бъде просто page, а workflow.

Създавам local state:

idle
running
filling_report
ready_to_submit
submitted
done

State 1 — idle

Показва:

Heute
Keine aktive Schicht
00:00:00
Schicht starten

State 2 — running

Показва:

Schicht läuft
Timer
Tagesbericht vorbereiten

State 3 — filling_report

Показва формата за деня.

State 4 — ready_to_submit

Показва summary + signature.

State 5 — submitted/done

Показва:

Bericht eingereicht
Keine Aufgaben mehr für heute
Zur Historie

Важно

Първо това може да е само mock state с buttons.

Няма истински timer още.

---

11. Milestone 6 — Home UI before logic

Цел

Да направя UI за Home без сложна логика.

Компоненти:

DailyHeader
ShiftTimerCard
WorkflowStatusCard
PrimaryButton
InfoCard

Правило

Всеки компонент трябва да е малък.

Грешно:

Home screen с 800 реда код

По-добре:

Home screen сглобява малки компоненти

Какво трябва да разбера

- props
- component composition
- StyleSheet
- responsive spacing
- reusable buttons/cards

---

12. Milestone 7 — Daily report form

Цел

Да направя формата, но без validation.

Полетата:

Tournummer
Kennzeichen
Start-KM
End-KM
Zustellungen
Rückläufer
Abholungen
Stops
Anmerkungen

Всички тези стойности се въвеждат всеки ден от куриера.

Причина:

- tour number е различен всеки ден
- vehicle plate е различен често
- kilometer values са различни всеки ден
- package counters са различни всеки ден

Правило

Не ги третирам като fixed assigned values.

Може да има mock default, но user трябва да може да ги промени.

---

13. Milestone 8 — Controlled inputs

Цел

Да разбера как работят формите.

За всяко поле използвам local state.

Примерна структура на report state:

tourNumber
vehiclePlate
startKm
endKm
delivered
returned
pickups
stops
note

Какво трябва да разбера

- TextInput
- onChangeText
- string vs number
- защо number input в React Native пак идва като string
- кога да convert-вам към number
- как да не счупя form state

---

14. Milestone 9 — Package counters

Цел

Package counters да са свободно editable.

Полетата:

Zustellungen
Rückläufer
Abholungen
Stops

Правила

- стойностите не могат да са negative
- user може директно да пише число
- по-късно може да добавя plus/minus controls
- няма backend validation още

Не правя

Не заключвам counters като read-only cards.

---

15. Milestone 10 — Proof photo placeholders

Цел

Да добавя UI за required proof photos без реална camera още.

Expected proof photos:

Start-KM
End-KM
Fahrtenbuch
Mentor Screenshot

Business rule

Всички са expected/required в процеса.

Но app-ът трябва да позволи submit без снимка, ако courier даде обяснение.

UI state за всяка снимка

missing
added_mock
missing_with_explanation

Ако снимка липсва

Показвам:

Pflichtfoto fehlt
Erklärung erforderlich

И поле:

Warum fehlt dieses Foto?

или едно общо поле:

Erklärung für fehlende Nachweise

Първа версия

Без image picker.
Само buttons:

Mock Foto hinzufügen
Entfernen

---

16. Milestone 11 — Notes and incidents

Цел

Да не правя notes винаги задължителни.

Правило

General note е optional.

Note/explanation става required само ако:

има missing required photo
има incident
има unusual state

Немски labels

Anmerkungen
Keine besonderen Vorkommnisse
Vorfall / Abweichung melden
Erklärung erforderlich

---

17. Milestone 12 — Signature placeholder

Цел

Първо да направя signature behavior без реален canvas.

State:

unsigned
signed

Buttons:

Mock-Unterschrift hinzufügen
Löschen
Bestätigen

След signed:

Signiert am ...

Правило

Signature е required преди submit.

По-късно

Истински signature canvas.

---

18. Milestone 13 — Validation без library

Цел

Първо ръчна validation, за да разбера правилата.

Validation rules:

Tournummer required
Kennzeichen required
Start-KM required
End-KM required
End-KM >= Start-KM
Counters >= 0
Signature required
Missing proof photos require explanation

Защо без Zod първо

За да разбера логиката.

След това мога да преместя validation към Zod.

---

19. Milestone 14 — Submit lock

Цел

След submit courier не може да редактира отчета.

Когато натисне:

Bericht einreichen

state става:

submitted
locked
pending_sync

Записвам:

submittedAt
reportDate
syncStatus

След submit

User не може да променя:

Tournummer
Kennzeichen
Start-KM
End-KM
Package counters
Photos
Notes
Signature

Показвам read-only screen:

Bericht eingereicht
Dieser Bericht kann nicht mehr bearbeitet werden.
Sync wartet auf Backend-Anbindung.
Keine Aufgaben mehr für heute.

---

20. Milestone 15 — Read-only submitted report

Цел

След submit Home показва завършен ден.

Показвам:

Status
Submitted time
Tournummer
Kennzeichen
Start-KM
End-KM
Zustellungen
Rückläufer
Abholungen
Stops
Nachweisfotos status
Signature status
Notes/explanations

Bottom action:

Zur Historie

Няма edit buttons.

---

21. Milestone 16 — Local persistence with AsyncStorage

Цел

Submitted report да не изчезва при restart.

Инсталирам AsyncStorage само когато вече разбирам local state.

npx expo install @react-native-async-storage/async-storage

Пазя:

currentReport
workflowStatus
submittedAt
reportDate

Какво трябва да разбера

- async save
- async load
- JSON.stringify
- JSON.parse
- loading state
- какво става ако data липсва
- какво става ако data е corrupt

---

22. Milestone 17 — Next day reset

Цел

На следващия ден Home да започва нов workflow.

Business rule:

Новият ден започва в 00:00 local German time.

Ако:

currentDate > reportDate

тогава:

Home показва нов празен ден
старият submitted report остава в history

Първа версия

Може да пазя history в AsyncStorage като array.

reports[]

---

23. Milestone 18 — History

Цел

Historie показва минали submitted reports.

Първа версия:

Списък с дни
Дата
Статус
Работено време
Пакети
Button: Details

Details screen:

readonly report summary

Няма PDFs още.

---

24. Milestone 19 — Real timer

Цел

Да добавя timer, който не разчита само на counter.

При start:

startedAt = now

Timer display се изчислява от:

now - startedAt

Не пазя само:

seconds++

защото при restart ще се счупи.

State

startedAt
endedAt
isRunning

Stop shift

Когато спра:

endedAt = now
isRunning = false

---

25. Milestone 20 — Real photo picker

Цел

Да заменя mock photo buttons с real picker/camera.

Инсталирам:

expo-image-picker

После по-късно:

expo-image-manipulator

за compression.

Правило

Не качвам backend още.

Пазя local URI.

---

26. Milestone 21 — Real signature canvas

Цел

Да заменя mock signature с реално рисуване.

Избирам library само след research.

Преди install питам:

Защо тази library?
Поддържа ли Expo?
Поддържа ли Android?
Как пази signature?
Може ли clear?
Може ли да export-не image/base64?

Signature rules

solid stroke
clear
confirm
signedAt
readonly after submit

---

27. Milestone 22 — Shared validation

Цел

Когато ръчната validation работи, я премествам в shared/helper функции.

Създавам:

lib/validation/reportValidation.ts

или ако вече имам shared package:

packages/shared/src/schemas/shift.ts

Не добавям Zod преди да разбирам ръчните правила.

---

28. Milestone 23 — Decide monorepo

Едва когато mobile core работи, решавам дали да премина към monorepo.

Ако да:

apps/mobile
apps/admin
packages/shared
docs

Тогава премествам:

types
validation
business rules
translations
tokens

към:

packages/shared

---

29. Milestone 24 — Admin skeleton

Admin се започва едва когато mobile workflow е ясен.

Admin първа версия:

Dashboard
Schichten
Kuriere
Dokumente
Einstellungen

Не започвам с backend.

Само mock data.

---

30. Milestone 25 — Backend planning

InsForge идва след:

mobile local workflow works
history works
submit lock works
admin mock review direction is clear

Първо описвам backend contract:

Company
Depot
Profile
Shift
DailyReport
ShiftPhoto
Signature
Document
MailboxItem
AuditLog

После правя schema.

Не започвам backend преди да знам UI какви данни реално иска.

---

31. Как използвам AI по време на rebuild

Позволено

Мога да питам:

Обясни ми как работи Expo Router tabs.
Провери този component.
Защо този state update не работи?
Как да структурирам този файл?
Каква е разликата между props и state?
Какво е по-добро: един голям component или няколко малки?

Забранено

Не питам:

Build the whole feature.
Create all files.
Implement the full workflow.
Fix everything.
Generate complete backend.

Правилен prompt към AI

Обясни ми концепцията. Не ми давай готов код.

или:

Ето моя код. Направи review, но не го пренаписвай целия.

или:

Дай ми следващата малка стъпка.

---

32. Daily learning routine

Всеки ден работя по една малка задача.

Формат

1. Какво строя днес?
2. Кои файлове ще пипна?
3. Какво трябва да разбера?
4. Как ще тествам?
5. Какво научих?

Пример

Днес строя package counters.

Ще пипна:
- app/(tabs)/index.tsx
- components/CounterInput.tsx

Трябва да разбера:
- TextInput with numeric keyboard
- string to number conversion
- controlled component

Ще тествам:
- мога да въведа 98
- не мога да въведа negative
- submit показва стойността

---

33. Definition of done

Една задача е готова само ако:

работи на телефона
разбирам кода
мога да обясня защо файловете съществуват
няма random магия
няма copy-paste, което не разбирам
няма console errors
няма dead code

---

34. Какво не правя в началото

Не правя:

InsForge
RLS
Storage
PDF
Admin
Multi-tenant
Invite auth
Payroll complexity
Push notifications
File uploads
Company stamp
Exports

Тези неща идват по-късно.

Първо печеля контрол.

---

35. Първите 10 реални задачи

Task 1

Създай Expo project и го стартирай.

Task 2

Създай tabs:

Home
Historie
Postfach
Profil

Task 3

Създай colors/spacing tokens.

Task 4

Създай Home idle screen.

Task 5

Добави mock workflow state.

Task 6

Създай Daily Report form секция вътре в Home.

Task 7

Направи editable fields:

Tournummer
Kennzeichen
Start-KM
End-KM

Task 8

Направи editable package counters.

Task 9

Добави proof photo placeholders + missing explanation.

Task 10

Добави submit lock и read-only submitted state.

---

36. Главната философия

Не строя RouteForge, за да изглежда голям.

Строя RouteForge, за да го разбирам.

Първо контрол.

После скорост.

Първо простота.

После архитектура.

Първо mobile workflow.

После admin.

Първо local state.

После backend.

Първо ръчно.

После tools.

---

37. Финална цел на manual rebuild

Когато завърша първия manual cycle, трябва да мога сам да обясня:

Как стартира app-ът
Как работят tabs
Как работи Home workflow
Къде се пази form state
Как се validate-ва report
Как се заключва submit-нат report
Как се пази local data
Как се reset-ва нов ден
Как history чете старите reports

Когато мога да обясня това, RouteForge отново става мой проект.