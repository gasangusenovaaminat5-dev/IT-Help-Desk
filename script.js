
/* =====================================================
   IT HELP DESK — ENTERPRISE EDITION
   JavaScript / Knowledge Base / 2026
===================================================== */

"use strict";

/* =====================================================
   1. DATABASE — COMPUTER PROBLEMS
===================================================== */

const problems = [

{
 id: 1,
 title: "Компьютер не включается",
 category: "Оборудование",
 icon: "⚡",
 level: "Средняя",
 symptoms: "При нажатии кнопки питания компьютер не реагирует.",
 cause: "Отсутствие питания, неисправность блока питания, кабеля или кнопки включения.",
 solution: [
  "Проверьте, подключён ли кабель питания к розетке и компьютеру.",
  "Убедитесь, что выключатель на блоке питания находится в положении I.",
  "Проверьте исправность розетки другим устройством.",
  "Осмотрите кабель на наличие повреждений.",
  "Если компьютер всё ещё не включается, обратитесь к специалисту для проверки блока питания."
 ],
 prevention: "Используйте исправные кабели, не перегружайте розетку и применяйте сетевой фильтр.",
 commands: [],
 warning: "Не разбирайте блок питания самостоятельно: внутри могут сохраняться опасные электрические заряды."
},

{
 id: 2,
 title: "Компьютер зависает",
 category: "Windows",
 icon: "❄",
 level: "Лёгкая",
 symptoms: "Программы перестают отвечать, изображение не обновляется, мышь может не двигаться.",
 cause: "Перегрузка оперативной памяти, высокая нагрузка процессора, ошибки программ или перегрев.",
 solution: [
  "Подождите 1–2 минуты: программа может временно выполнять сложную операцию.",
  "Нажмите Ctrl + Shift + Esc для открытия Диспетчера задач.",
  "Посмотрите, какие процессы используют много CPU, памяти или диска.",
  "Закройте зависшую программу через Диспетчер задач.",
  "Если система полностью перестала отвечать, выполните перезагрузку.",
  "Проверьте температуру компонентов и свободное место на диске."
 ],
 prevention: "Не запускайте одновременно слишком много тяжёлых программ, обновляйте систему и следите за температурой.",
 commands: ["taskmgr"],
 warning: "Принудительное выключение может привести к потере несохранённых данных."
},

{
 id: 3,
 title: "Компьютер работает медленно",
 category: "Windows",
 icon: "🐢",
 level: "Лёгкая",
 symptoms: "Долгая загрузка Windows, медленное открытие папок и программ.",
 cause: "Недостаток оперативной памяти, большое количество автозагрузки, заполненный диск или вредоносные программы.",
 solution: [
  "Откройте Диспетчер задач сочетанием Ctrl + Shift + Esc.",
  "Перейдите во вкладку Автозагрузка приложений.",
  "Отключите ненужные программы, запускающиеся вместе с Windows.",
  "Проверьте свободное место на системном диске.",
  "Удалите ненужные временные файлы через Параметры → Система → Память.",
  "Выполните проверку системы антивирусом."
 ],
 prevention: "Регулярно очищайте накопитель, контролируйте автозагрузку и устанавливайте обновления.",
 commands: ["taskmgr", "cleanmgr"],
 warning: "Не отключайте неизвестные системные процессы."
},

{
 id: 4,
 title: "Синий экран смерти (BSOD)",
 category: "Windows",
 icon: "▣",
 level: "Сложная",
 symptoms: "Windows показывает синий экран с сообщением об ошибке и перезагружает компьютер.",
 cause: "Проблемы драйверов, оперативной памяти, накопителя или повреждение системных файлов.",
 solution: [
  "Запишите STOP CODE, указанный на экране.",
  "Вспомните, устанавливались ли недавно новые драйверы или программы.",
  "Если Windows запускается, проверьте историю надёжности системы.",
  "Выполните проверку системных файлов командой sfc /scannow.",
  "Проверьте накопитель и оперативную память.",
  "При повторении ошибки обратитесь к специалисту с кодом ошибки."
 ],
 prevention: "Устанавливайте драйверы из официальных источников и не прерывайте обновления Windows.",
 commands: ["perfmon /rel", "sfc /scannow"],
 warning: "Не удаляйте системные файлы для устранения BSOD."
},

{
 id: 5,
 title: "Windows долго загружается",
 category: "Windows",
 icon: "◷",
 level: "Лёгкая",
 symptoms: "После включения компьютера приходится долго ждать появления рабочего стола.",
 cause: "Большое количество программ в автозагрузке, медленный HDD, обновления или нехватка ресурсов.",
 solution: [
  "Откройте Диспетчер задач.",
  "Перейдите в раздел Автозагрузка приложений.",
  "Отключите программы, которые не нужны сразу после запуска.",
  "Проверьте состояние и свободное место накопителя.",
  "Установите доступные обновления Windows.",
  "Если используется HDD, рассмотрите переход на SSD."
 ],
 prevention: "Поддерживайте порядок в автозагрузке и не устанавливайте ненужные программы.",
 commands: ["taskmgr"],
 warning: "Не отключайте антивирус и важные системные службы без понимания их назначения."
},

{
 id: 6,
 title: "Не работает Wi-Fi",
 category: "Сеть",
 icon: "⌁",
 level: "Лёгкая",
 symptoms: "Компьютер не подключается к беспроводной сети или не видит Wi-Fi.",
 cause: "Выключенный Wi-Fi-адаптер, неверный пароль, сбой роутера или драйвера.",
 solution: [
  "Убедитесь, что Wi-Fi включён на компьютере.",
  "Проверьте, не включён ли режим полёта.",
  "Перезагрузите роутер и подождите несколько минут.",
  "Попробуйте подключить к сети другое устройство.",
  "Удалите сохранённую сеть и подключитесь заново.",
  "Если проблема сохраняется, проверьте драйвер сетевого адаптера."
 ],
 prevention: "Размещайте роутер в открытом месте и используйте надёжный пароль.",
 commands: ["ncpa.cpl", "devmgmt.msc"],
 warning: "Не сбрасывайте настройки роутера до заводских без сохранения параметров подключения."
},

{
 id: 7,
 title: "Нет доступа к интернету",
 category: "Сеть",
 icon: "🌐",
 level: "Средняя",
 symptoms: "Wi-Fi подключён, но сайты не открываются.",
 cause: "Проблемы провайдера, DNS, IP-настроек, роутера или сетевого адаптера.",
 solution: [
  "Проверьте интернет на другом устройстве.",
  "Перезагрузите роутер.",
  "Откройте командную строку.",
  "Выполните команду ipconfig.",
  "Проверьте, получил ли компьютер IP-адрес.",
  "Попробуйте выполнить ipconfig /flushdns.",
  "Если проблема не устранена, обратитесь к интернет-провайдеру."
 ],
 prevention: "Следите за состоянием роутера и не меняйте сетевые настройки без необходимости.",
 commands: ["ipconfig", "ipconfig /flushdns", "ping 8.8.8.8"],
 warning: "Если интернет отсутствует у всех устройств, вероятнее всего, проблема не в компьютере."
},

{
 id: 8,
 title: "Ошибка IP-адреса",
 category: "Сеть",
 icon: "#",
 level: "Средняя",
 symptoms: "Компьютер не получает сетевой адрес или появляется сообщение о конфликте IP.",
 cause: "Неправильные сетевые настройки, конфликт IP-адресов или сбой DHCP.",
 solution: [
  "Откройте командную строку.",
  "Введите ipconfig /all для просмотра параметров подключения.",
  "Проверьте, включено ли автоматическое получение IP-адреса.",
  "Если сеть использует DHCP, выполните ipconfig /release.",
  "Затем выполните ipconfig /renew.",
  "Проверьте подключение командой ping."
 ],
 prevention: "Не назначайте одинаковые статические IP-адреса нескольким устройствам.",
 commands: ["ipconfig /all", "ipconfig /release", "ipconfig /renew"],
 warning: "В корпоративной сети не меняйте IP вручную без разрешения администратора."
},

{
 id: 9,
 title: "Не открываются сайты",
 category: "Сеть",
 icon: "↗",
 level: "Средняя",
 symptoms: "Интернет подключён, но некоторые или все сайты не загружаются.",
 cause: "Ошибка DNS, настройки прокси, ограничения сети или проблемы браузера.",
 solution: [
  "Проверьте открытие нескольких разных сайтов.",
  "Попробуйте другой браузер.",
  "Очистите кэш браузера.",
  "Проверьте настройки прокси в Windows.",
  "Выполните ipconfig /flushdns.",
  "Проверьте доступность сайта через ping или nslookup."
 ],
 prevention: "Обновляйте браузер и не устанавливайте неизвестные расширения.",
 commands: ["ipconfig /flushdns", "inetcpl.cpl", "nslookup"],
 warning: "Не отключайте защиту браузера ради открытия подозрительных сайтов."
},

{
 id: 10,
 title: "Принтер не печатает",
 category: "Периферия",
 icon: "▤",
 level: "Лёгкая",
 symptoms: "Документ отправлен на печать, но принтер не выполняет задание.",
 cause: "Нет бумаги, чернил, подключения или возникла ошибка очереди печати.",
 solution: [
  "Проверьте питание принтера.",
  "Убедитесь, что в лотке есть бумага.",
  "Проверьте наличие чернил или тонера.",
  "Проверьте USB- или Wi-Fi-подключение.",
  "Откройте очередь печати и удалите зависшие задания.",
  "Перезапустите принтер и компьютер."
 ],
 prevention: "Используйте подходящую бумагу и регулярно обслуживайте принтер.",
 commands: ["control printers", "services.msc"],
 warning: "Не разбирайте принтер, пока он подключён к электросети."
},

{
 id: 11,
 title: "Нет звука на компьютере",
 category: "Оборудование",
 icon: "♫",
 level: "Лёгкая",
 symptoms: "Звук отсутствует или воспроизводится не через то устройство.",
 cause: "Выключенная громкость, неправильное устройство вывода или ошибка аудиодрайвера.",
 solution: [
  "Проверьте уровень громкости Windows.",
  "Убедитесь, что звук не выключен.",
  "Откройте настройки звука.",
  "Выберите правильное устройство вывода.",
  "Проверьте подключение колонок или наушников.",
  "Если звук отсутствует, проверьте аудиодрайвер в Диспетчере устройств."
 ],
 prevention: "Используйте исправные аудиоустройства и обновляйте драйверы.",
 commands: ["mmsys.cpl", "devmgmt.msc"],
 warning: "Не удаляйте аудиодрайвер, если не знаете, как установить его повторно."
},

{
 id: 12,
 title: "Мышь не работает",
 category: "Периферия",
 icon: "⌖",
 level: "Лёгкая",
 symptoms: "Курсор не двигается или кнопки мыши не реагируют.",
 cause: "Повреждение кабеля, разряженная батарея, неисправный USB-порт или драйвер.",
 solution: [
  "Проверьте подключение мыши.",
  "Попробуйте другой USB-порт.",
  "Для беспроводной мыши замените батарейку.",
  "Проверьте работу мыши на другом компьютере.",
  "Проверьте состояние устройства в Диспетчере устройств."
 ],
 prevention: "Не натягивайте кабель и очищайте мышь от загрязнений.",
 commands: ["devmgmt.msc"],
 warning: "Не вытягивайте USB-разъём за кабель."
},

{
 id: 13,
 title: "Клавиатура не работает",
 category: "Периферия",
 icon: "⌨",
 level: "Лёгкая",
 symptoms: "Некоторые или все клавиши не реагируют.",
 cause: "Проблема подключения, повреждение клавиатуры, загрязнение или сбой драйвера.",
 solution: [
  "Проверьте подключение клавиатуры.",
  "Попробуйте другой USB-порт.",
  "Перезагрузите компьютер.",
  "Проверьте клавиатуру на другом устройстве.",
  "Проверьте настройки специальных возможностей Windows.",
  "При необходимости проверьте драйвер."
 ],
 prevention: "Не допускайте попадания жидкости и регулярно очищайте клавиатуру.",
 commands: ["devmgmt.msc"],
 warning: "Если клавиатура залита жидкостью, немедленно отключите её."
},

{
 id: 14,
 title: "Не хватает места на диске",
 category: "Накопители",
 icon: "▰",
 level: "Лёгкая",
 symptoms: "Windows сообщает о нехватке места, программы не устанавливаются.",
 cause: "Большое количество файлов, временных данных, загрузок и резервных копий.",
 solution: [
  "Откройте Параметры → Система → Память.",
  "Посмотрите, какие данные занимают больше всего места.",
  "Удалите ненужные файлы из папки Загрузки.",
  "Очистите корзину.",
  "Используйте встроенную очистку временных файлов.",
  "Перенесите личные файлы на другой накопитель."
 ],
 prevention: "Регулярно проверяйте свободное пространство и храните резервные копии важных файлов.",
 commands: ["cleanmgr", "ms-settings:storagesense"],
 warning: "Не удаляйте неизвестные системные папки и файлы Windows."
},

{
 id: 15,
 title: "Диск не определяется",
 category: "Накопители",
 icon: "▱",
 level: "Сложная",
 symptoms: "SSD, HDD или флешка не отображается в Проводнике.",
 cause: "Неисправность кабеля, USB-порта, накопителя или отсутствие буквы диска.",
 solution: [
  "Проверьте подключение накопителя.",
  "Попробуйте другой USB-порт или кабель.",
  "Откройте Управление дисками.",
  "Проверьте, отображается ли устройство в списке.",
  "Если накопитель виден, но не имеет буквы, назначьте её при необходимости.",
  "Если устройство не определяется, проверьте его на другом компьютере."
 ],
 prevention: "Безопасно извлекайте внешние накопители и создавайте резервные копии.",
 commands: ["diskmgmt.msc", "devmgmt.msc"],
 warning: "Не форматируйте накопитель, если на нём находятся важные данные."
},

{
 id: 16,
 title: "Перегрев компьютера",
 category: "Оборудование",
 icon: "♨",
 level: "Средняя",
 symptoms: "Корпус сильно нагревается, вентиляторы шумят, производительность падает.",
 cause: "Пыль, неисправное охлаждение, плохая вентиляция или высокая нагрузка.",
 solution: [
  "Проверьте, не закрыты ли вентиляционные отверстия.",
  "Поставьте ноутбук на твёрдую ровную поверхность.",
  "Проверьте температуру компонентов подходящей диагностической программой.",
  "Убедитесь, что вентиляторы вращаются.",
  "При сильном загрязнении обратитесь в сервис для чистки.",
  "Если перегрев сохраняется, проверьте систему охлаждения."
 ],
 prevention: "Не перекрывайте вентиляцию и периодически проводите обслуживание компьютера.",
 commands: ["taskmgr"],
 warning: "Не открывайте корпус ноутбука и не меняйте термопасту без необходимых навыков."
},

{
 id: 17,
 title: "Ошибка драйвера",
 category: "Драйверы",
 icon: "⚙",
 level: "Средняя",
 symptoms: "Устройство не работает, отображается предупреждающий значок или сообщение об ошибке.",
 cause: "Отсутствующий, повреждённый или несовместимый драйвер.",
 solution: [
  "Нажмите Win + X.",
  "Откройте Диспетчер устройств.",
  "Найдите устройство с предупреждающим значком.",
  "Откройте его свойства и посмотрите код ошибки.",
  "Обновите драйвер через Windows Update или сайт производителя.",
  "Если проблема возникла после обновления, рассмотрите откат драйвера."
 ],
 prevention: "Загружайте драйверы только с официальных сайтов производителей.",
 commands: ["devmgmt.msc"],
 warning: "Избегайте неизвестных программ автоматической установки драйверов."
},

{
 id: 18,
 title: "Программа не запускается",
 category: "Программы",
 icon: "▣",
 level: "Средняя",
 symptoms: "Приложение не открывается, закрывается или показывает ошибку.",
 cause: "Повреждённые файлы программы, несовместимость, отсутствие компонентов или права доступа.",
 solution: [
  "Перезагрузите компьютер.",
  "Проверьте системные требования программы.",
  "Запустите приложение от имени администратора, если это необходимо.",
  "Установите доступные обновления программы.",
  "Попробуйте восстановить приложение через настройки Windows.",
  "Если проблема сохраняется, удалите программу и установите её заново из официального источника."
 ],
 prevention: "Устанавливайте программы из проверенных источников и обновляйте их.",
 commands: ["appwiz.cpl"],
 warning: "Перед удалением программы сохраните важные пользовательские данные."
},

{
 id: 19,
 title: "Вирусы и вредоносные программы",
 category: "Безопасность",
 icon: "⛨",
 level: "Сложная",
 symptoms: "Появляются неизвестные окна, реклама, подозрительные процессы или меняются настройки браузера.",
 cause: "Заражение вредоносным ПО через опасные файлы, ссылки или ненадёжные программы.",
 solution: [
  "Отключите компьютер от сети, если есть признаки активного заражения.",
  "Не вводите пароли и банковские данные на подозрительных страницах.",
  "Запустите проверку через Безопасность Windows.",
  "Проведите полную проверку системы.",
  "Удалите обнаруженные угрозы средствами антивируса.",
  "Смените важные пароли с чистого устройства, если они могли быть скомпрометированы."
 ],
 prevention: "Не открывайте подозрительные вложения, обновляйте систему и используйте антивирус.",
 commands: ["windowsdefender:"],
 warning: "Не устанавливайте неизвестные антивирусы и не отключайте защиту Windows."
},

{
 id: 20,
 title: "Не удаётся войти в Windows",
 category: "Учётные записи",
 icon: "♙",
 level: "Средняя",
 symptoms: "Пользователь не может войти в систему или появляется сообщение об ошибке пароля.",
 cause: "Неверный пароль, проблема раскладки клавиатуры, блокировка учётной записи или сбой профиля.",
 solution: [
  "Проверьте раскладку клавиатуры и Caps Lock.",
  "Убедитесь, что выбрана правильная учётная запись.",
  "Проверьте подключение к интернету для сетевой учётной записи.",
  "Используйте официальный способ восстановления пароля.",
  "Если проблема связана с рабочей учётной записью, обратитесь к администратору."
 ],
 prevention: "Используйте надёжные пароли и актуальные способы восстановления доступа.",
 commands: [],
 warning: "Не пытайтесь обходить чужую учётную запись или изменять её данные без разрешения."
},

{
 id: 21,
 title: "Файлы не открываются",
 category: "Программы",
 icon: "▧",
 level: "Средняя",
 symptoms: "Файл не открывается, появляется ошибка или Windows не знает, какой программой его открыть.",
 cause: "Отсутствие нужного приложения, повреждение файла или неправильная ассоциация формата.",
 solution: [
  "Проверьте расширение файла.",
  "Убедитесь, что установлена подходящая программа.",
  "Нажмите правой кнопкой мыши и выберите Открыть с помощью.",
  "Попробуйте открыть файл на другом устройстве.",
  "Если файл повреждён, попробуйте восстановить его из резервной копии."
 ],
 prevention: "Храните резервные копии важных документов и используйте подходящие приложения.",
 commands: [],
 warning: "Не открывайте неизвестные исполняемые файлы из ненадёжных источников."
},

{
 id: 22,
 title: "Веб-камера не работает",
 category: "Периферия",
 icon: "◎",
 level: "Лёгкая",
 symptoms: "Камера не включается в приложениях или отображается чёрный экран.",
 cause: "Запрет доступа к камере, отсутствие драйвера или неисправность устройства.",
 solution: [
  "Проверьте физическую шторку камеры.",
  "Откройте Параметры → Конфиденциальность и безопасность → Камера.",
  "Разрешите доступ к камере нужным приложениям.",
  "Закройте программы, которые могут уже использовать камеру.",
  "Проверьте устройство в Диспетчере устройств.",
  "Попробуйте камеру в другом приложении."
 ],
 prevention: "Контролируйте разрешения приложений и обновляйте драйвер камеры.",
 commands: ["devmgmt.msc"],
 warning: "Не устанавливайте неизвестные приложения для управления камерой."
},

{
 id: 23,
 title: "Ошибка обновления Windows",
 category: "Windows",
 icon: "↻",
 level: "Средняя",
 symptoms: "Обновление не устанавливается или постоянно завершается ошибкой.",
 cause: "Недостаток свободного места, сбой служб обновления, повреждённые системные файлы.",
 solution: [
  "Проверьте подключение к интернету.",
  "Убедитесь, что на системном диске достаточно свободного места.",
  "Перезагрузите компьютер.",
  "Откройте Параметры → Центр обновления Windows.",
  "Запустите средство устранения неполадок Центра обновления Windows.",
  "Если ошибка повторяется, запишите её код и обратитесь к специалисту."
 ],
 prevention: "Не выключайте компьютер во время установки обновлений.",
 commands: ["ms-settings:windowsupdate"],
 warning: "Не прерывайте установку обновления принудительным выключением питания."
},

{
 id: 24,
 title: "Компьютер не видит флешку",
 category: "Накопители",
 icon: "▱",
 level: "Лёгкая",
 symptoms: "После подключения USB-флешки она не появляется в Проводнике.",
 cause: "Неисправный USB-порт, проблема драйвера или файловой системы.",
 solution: [
  "Подключите флешку к другому USB-порту.",
  "Проверьте её на другом компьютере.",
  "Откройте Диспетчер устройств.",
  "Проверьте, определяется ли USB-устройство.",
  "Откройте Управление дисками и проверьте наличие накопителя.",
  "Если данные важны, не форматируйте флешку до выяснения причины."
 ],
 prevention: "Безопасно извлекайте флешку и не отключайте её во время записи файлов.",
 commands: ["diskmgmt.msc", "devmgmt.msc"],
 warning: "Форматирование удаляет данные с накопителя."
}

];


/* =====================================================
   2. CATEGORIES
===================================================== */

const categories = [
 {name:"Windows", icon:"▣", description:"Операционная система"},
 {name:"Сеть", icon:"⌁", description:"Интернет и подключения"},
 {name:"Оборудование", icon:"⚙", description:"Комплектующие и устройства"},
 {name:"Программы", icon:"▤", description:"Приложения и файлы"},
 {name:"Накопители", icon:"▱", description:"SSD, HDD и USB"},
 {name:"Драйверы", icon:"⌘", description:"Устройства и драйверы"},
 {name:"Безопасность", icon:"⛨", description:"Защита компьютера"},
 {name:"Учётные записи", icon:"♙", description:"Пользователи и доступ"},
 {name:"Периферия", icon:"⌨", description:"Мышь, клавиатура, принтер"}
];


/* =====================================================
   3. IT GLOSSARY
===================================================== */

const glossary = [

 {term:"IP-адрес", group:"Сеть", description:"Уникальный сетевой адрес устройства, который используется для его идентификации и обмена данными в сети."},

 {term:"Локальная сеть (LAN)", group:"Сеть", description:"Сеть, объединяющая устройства на ограниченной территории: например, в кабинете, доме или учебном заведении."},

 {term:"DNS", group:"Сеть", description:"Система доменных имён. Преобразует понятные человеку адреса сайтов в IP-адреса."},

 {term:"DHCP", group:"Сеть", description:"Сетевой протокол, который автоматически выдаёт устройствам IP-адреса и другие параметры подключения."},

 {term:"Маршрутизатор", group:"Оборудование", description:"Устройство, которое соединяет разные сети и направляет между ними сетевые пакеты."},

 {term:"Модем", group:"Оборудование", description:"Устройство, обеспечивающее подключение к сети провайдера через соответствующую технологию связи."},

 {term:"Операционная система", group:"Windows", description:"Основное программное обеспечение, которое управляет компьютером, устройствами и приложениями."},

 {term:"Драйвер", group:"Windows", description:"Программа, позволяющая операционной системе взаимодействовать с конкретным устройством."},

 {term:"BIOS / UEFI", group:"Оборудование", description:"Микропрограмма, которая запускается при включении компьютера и выполняет начальную проверку оборудования."},

 {term:"Процессор (CPU)", group:"Оборудование", description:"Центральный вычислительный компонент компьютера, выполняющий команды программ."},

 {term:"Оперативная память (RAM)", group:"Оборудование", description:"Временная память, в которой хранятся данные и программы, используемые в данный момент."},

 {term:"SSD", group:"Накопители", description:"Твердотельный накопитель для хранения данных. Обычно обеспечивает более высокую скорость работы, чем HDD."},

 {term:"HDD", group:"Накопители", description:"Жёсткий диск, использующий магнитные пластины для хранения информации."},

 {term:"Файловая система", group:"Накопители", description:"Способ организации, хранения и управления файлами на накопителе."},

 {term:"Антивирус", group:"Безопасность", description:"Программа, которая обнаруживает, блокирует и помогает удалять вредоносное программное обеспечение."},

 {term:"Брандмауэр", group:"Безопасность", description:"Средство защиты, контролирующее сетевой трафик в соответствии с заданными правилами."},

 {term:"Вредоносное ПО", group:"Безопасность", description:"Программы, созданные для нанесения вреда системе, кражи данных или получения несанкционированного доступа."},

 {term:"Дистрибутив", group:"Программы", description:"Готовый комплект программного обеспечения для установки или распространения операционной системы либо приложения."},

 {term:"Командная строка (CMD)", group:"Windows", description:"Интерфейс Windows, позволяющий выполнять системные команды с помощью текста."},

 {term:"Терминал", group:"Windows", description:"Приложение для работы с командными оболочками, например CMD и PowerShell."},

 {term:"Сетевой протокол", group:"Сеть", description:"Набор правил, по которым устройства обмениваются данными."},

 {term:"TCP/IP", group:"Сеть", description:"Набор сетевых протоколов, который используется для передачи данных в интернете и локальных сетях."},

 {term:"MAC-адрес", group:"Сеть", description:"Аппаратный идентификатор сетевого интерфейса, используемый для связи на канальном уровне сети."},

 {term:"Ping", group:"Диагностика", description:"Команда для проверки доступности узла в сети и измерения времени ответа."},

 {term:"Сервер", group:"Сеть", description:"Компьютер или программа, предоставляющие ресурсы и услуги другим устройствам или программам."},

 {term:"Клиент", group:"Сеть", description:"Устройство или программа, которая обращается к серверу за данными или услугой."},

 {term:"Резервная копия", group:"Безопасность", description:"Дополнительная копия данных, которая позволяет восстановить информацию после потери или повреждения оригинала."},

 {term:"IP-конфликт", group:"Сеть", description:"Ситуация, когда нескольким устройствам в одной сети назначен одинаковый IP-адрес."},

 {term:"Обновление", group:"Windows", description:"Изменение программного обеспечения для исправления ошибок, повышения безопасности или добавления возможностей."},

 {term:"BSOD", group:"Windows", description:"Blue Screen of Death — критическая ошибка Windows, при которой система показывает синий экран и останавливает работу."}

];


/* =====================================================
   4. WINDOWS TOOLS
===================================================== */

const tools = [

 {
  name:"Диспетчер задач",
  description:"Просмотр запущенных процессов, нагрузки процессора, памяти и автозагрузки.",
  command:"taskmgr",
  note:"Ctrl + Shift + Esc"
 },

 {
  name:"Диспетчер устройств",
  description:"Просмотр установленного оборудования, драйверов и ошибок устройств.",
  command:"devmgmt.msc",
  note:"Проверка драйверов"
 },

 {
  name:"Управление дисками",
  description:"Просмотр накопителей, разделов, файловых систем и букв дисков.",
  command:"diskmgmt.msc",
  note:"SSD / HDD / USB"
 },

 {
  name:"Сетевые подключения",
  description:"Просмотр и изменение параметров сетевых адаптеров.",
  command:"ncpa.cpl",
  note:"Ethernet / Wi-Fi"
 },

 {
  name:"Службы Windows",
  description:"Просмотр системных служб и состояния их работы.",
  command:"services.msc",
  note:"Системные процессы"
 },

 {
  name:"Очистка диска",
  description:"Удаление временных и ненужных файлов для освобождения места.",
  command:"cleanmgr",
  note:"Освобождение памяти"
 },

 {
  name:"Сведения о системе",
  description:"Информация о процессоре, оперативной памяти, BIOS и компонентах компьютера.",
  command:"msinfo32",
  note:"Характеристики ПК"
 },

 {
  name:"Монитор ресурсов",
  description:"Подробный анализ использования процессора, памяти, диска и сети.",
  command:"resmon",
  note:"Расширенная диагностика"
 }

];


/* =====================================================
   5. APPLICATION STATE
===================================================== */

let currentCategory = "Все";
let currentView = "home";
let currentProblem = null;

let favorites = [];

try {
 favorites = JSON.parse(localStorage.getItem("itHelpDeskFavorites")) || [];
} catch (error) {
 favorites = [];
}


/* =====================================================
   6. DOM HELPERS
===================================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

function escapeHTML(value) {
 return String(value ?? "").replace(/[&<>"']/g, char => ({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#039;"
 }[char]));
}

function saveFavorites() {
 localStorage.setItem("itHelpDeskFavorites", JSON.stringify(favorites));
 updateFavoriteCount();
}

function showToast(message) {
 const toast = $("#toast");

 if (!toast) return;

 toast.textContent = message;
 toast.classList.add("show");

 clearTimeout(showToast.timer);

 showToast.timer = setTimeout(() => {
  toast.classList.remove("show");
 }, 2600);
}

function updateFavoriteCount() {
 $("#favCount").textContent = favorites.length;
}


/* =====================================================
   7. NAVIGATION
===================================================== */

const viewNames = {
 home:"Обзор",
 catalog:"Каталог проблем",
 article:"Карточка неисправности",
 diagnostics:"Диагностика",
 favorites:"Избранное",
 glossary:"IT-словарь",
 tools:"Инструменты"
};

function navigate(view) {

 const target = document.getElementById(view);

 if (!target) return;

 currentView = view;

 $$(".view").forEach(section => {
  section.classList.remove("active");
 });

 target.classList.add("active");

 $$(".nav").forEach(button => {
  button.classList.toggle(
   "active",
   button.dataset.view === view
  );
 });

 $("#crumb").textContent =
  "Рабочее пространство　/　" + (viewNames[view] || view);

 $("#sidebar").classList.remove("open");

 window.scrollTo({
  top:0,
  behavior:"smooth"
 });

 if (view === "favorites") renderFavorites();
 if (view === "catalog") renderProblems();
 if (view === "glossary") renderGlossary();
}

document.addEventListener("click", event => {

 const navigation = event.target.closest("[data-view]");

 if (navigation) {
  navigate(navigation.dataset.view);
 }

});

$("#menu").addEventListener("click", () => {
 $("#sidebar").classList.toggle("open");
});


/* =====================================================
   8. HOME PAGE
===================================================== */

function renderHome() {

 $("#mProblems").textContent = problems.length;
 $("#mCategories").textContent = categories.length;
 $("#navCount").textContent = problems.length;

 const categoryContainer = $("#categories");

 categoryContainer.innerHTML = categories.map(category => {

  const count = problems.filter(
   problem => problem.category === category.name
  ).length;

  return `
   <button class="category-card"
    data-category="${escapeHTML(category.name)}">

    <span class="category-icon">${category.icon}</span>

    <span>
     <strong>${escapeHTML(category.name)}</strong>
     <small>${escapeHTML(category.description)} · ${count} решений</small>
    </span>

   </button>
  `;

 }).join("");

 categoryContainer.querySelectorAll(".category-card").forEach(button => {

  button.addEventListener("click", () => {
   currentCategory = button.dataset.category;
   renderFilters();
   renderProblems();
   navigate("catalog");
  });

 });

 const popular = problems.slice(0, 4);

 $("#popular").innerHTML = popular.map(problem => `
  <article class="popular-card">

   <button class="open-problem" data-id="${problem.id}">
    <div class="problem-meta">
     <span>${problem.icon} ${escapeHTML(problem.category)}</span>
     <span class="difficulty">${escapeHTML(problem.level)}</span>
    </div>

    <strong>${escapeHTML(problem.title)}</strong>
    <p>${escapeHTML(problem.symptoms)}</p>
    <span class="card-arrow">↗</span>
   </button>

  </article>
 `).join("");

}

/* =====================================================
   9. CATEGORY FILTERS
===================================================== */

function renderFilters() {

 const all = ["Все", ...categories.map(category => category.name)];

 $("#filterList").innerHTML = all.map(category => `
  <button
   class="filter-btn ${currentCategory === category ? "active" : ""}"
   data-filter="${escapeHTML(category)}">
   ${escapeHTML(category)}
  </button>
 `).join("");

 $$("#filterList .filter-btn").forEach(button => {

  button.addEventListener("click", () => {

   currentCategory = button.dataset.filter;

   renderFilters();
   renderProblems();

  });

 });

}


/* =====================================================
   10. PROBLEM CATALOG
===================================================== */

function renderProblems() {

 const query = ($("#search")?.value || "").trim().toLowerCase();

 const level = $("#level")?.value || "all";

 const filtered = problems.filter(problem => {

  const matchesCategory =
   currentCategory === "Все" ||
   problem.category === currentCategory;

  const matchesLevel =
   level === "all" ||
   problem.level === level;

  const searchable = [
   problem.title,
   problem.category,
   problem.symptoms,
   problem.cause,
   problem.solution.join(" ")
  ].join(" ").toLowerCase();

  const matchesSearch = searchable.includes(query);

  return matchesCategory && matchesLevel && matchesSearch;

 });

 $("#resultTitle").textContent =
  currentCategory === "Все" ? "Все неисправности" : currentCategory;

 $("#resultCount").textContent =
  `${filtered.length} из ${problems.length}`;

 const container = $("#problemGrid");

 if (!filtered.length) {

  container.innerHTML = `
   <div class="empty">
    <strong>Ничего не найдено</strong>
    Попробуйте изменить запрос или категорию.
   </div>
  `;

  return;
 }

 container.innerHTML = filtered.map(problem => `
  <article class="problem-card">

   <button class="open-problem" data-id="${problem.id}">

    <div class="problem-meta">
     <span>${problem.icon} ${escapeHTML(problem.category)}</span>
     <span class="difficulty">${escapeHTML(problem.level)}</span>
    </div>

    <strong>${escapeHTML(problem.title)}</strong>

    <p>${escapeHTML(problem.symptoms)}</p>

    <span class="card-arrow">↗</span>

   </button>

   <button class="favorite-btn" data-favorite="${problem.id}">
    ${favorites.includes(problem.id) ? "★ В избранном" : "☆ Сохранить"}
   </button>

  </article>
 `).join("");

}


/* =====================================================
   11. OPEN PROBLEM ARTICLE
===================================================== */

function openProblem(id) {

 const problem = problems.find(item => item.id === Number(id));

 if (!problem) return;

 currentProblem = problem;

 $("#articleBody").innerHTML = `

  <header class="article-header">

   <div class="problem-meta">
    <span>${problem.icon} ${escapeHTML(problem.category)}</span>
    <span class="difficulty">${escapeHTML(problem.level)}</span>
   </div>

   <h1>${escapeHTML(problem.title)}</h1>

   <p>${escapeHTML(problem.symptoms)}</p>

  </header>

  <div class="article-content">

   <article class="article-main">

    <h2>01. Возможная причина</h2>

    <p>${escapeHTML(problem.cause)}</p>

    <h2>02. Порядок устранения</h2>

    <ol>
     ${problem.solution.map(step => `
      <li>${escapeHTML(step)}</li>
     `).join("")}
    </ol>

    <h2>03. Профилактика</h2>

    <p>${escapeHTML(problem.prevention)}</p>

    <h2>04. Команды для диагностики</h2>

    ${
     problem.commands.length
      ? problem.commands.map(command => `
        <p>
         <code>${escapeHTML(command)}</code>
         <button class="copy-command" data-command="${escapeHTML(command)}">
          Копировать
         </button>
        </p>
       `).join("")
      : "<p>Для этой неисправности отдельные команды не требуются.</p>"
    }

   </article>

   <aside class="article-side">

    <h3>Карточка проблемы</h3>

    <div>
     <p>КАТЕГОРИЯ</p>
     <strong>${escapeHTML(problem.category)}</strong>
    </div>

    <div>
     <p>СЛОЖНОСТЬ</p>
     <strong>${escapeHTML(problem.level)}</strong>
    </div>

    <div>
     <p>НОМЕР В БАЗЕ</p>
     <strong>IT-${String(problem.id).padStart(3, "0")}</strong>
    </div>

    <div>
     <p>ПРОФИЛАКТИКА</p>
     <strong>${escapeHTML(problem.prevention)}</strong>
    </div>

    <div>
     <p>ВАЖНОЕ ПРЕДУПРЕЖДЕНИЕ</p>
     <strong>${escapeHTML(problem.warning)}</strong>
    </div>

    <button class="primary" id="articleFavorite">
     ${favorites.includes(problem.id) ? "★ Убрать из избранного" : "☆ В избранное"}
    </button>

    <button class="secondary" id="printArticle">
     Распечатать инструкцию
    </button>

   </aside>

  </div>

 `;

 navigate("article");

}


/* =====================================================
   12. FAVORITES
===================================================== */

function toggleFavorite(id) {

 id = Number(id);

 if (favorites.includes(id)) {

  favorites = favorites.filter(item => item !== id);

  showToast("Удалено из избранного");

 } else {

  favorites.push(id);

  showToast("Добавлено в избранное");

 }

 saveFavorites();

 renderProblems();

 if (currentView === "favorites") {
  renderFavorites();
 }

 if (currentView === "article" && currentProblem) {
  openProblem(currentProblem.id);
 }

}

function renderFavorites() {

 const selected = problems.filter(problem =>
  favorites.includes(problem.id)
 );

 const container = $("#favoriteGrid");

 if (!selected.length) {

  container.innerHTML = `
   <div class="empty">
    <strong>Пока здесь пусто</strong>
    Откройте каталог и сохраните полезные инструкции.
   </div>
  `;

  return;
 }

 container.innerHTML = selected.map(problem => `
  <article class="problem-card">

   <button class="open-problem" data-id="${problem.id}">

    <div class="problem-meta">
     <span>${problem.icon} ${escapeHTML(problem.category)}</span>
     <span class="difficulty">${escapeHTML(problem.level)}</span>
    </div>

    <strong>${escapeHTML(problem.title)}</strong>

    <p>${escapeHTML(problem.symptoms)}</p>

   </button>

   <button class="favorite-btn" data-favorite="${problem.id}">
    ★ Удалить из избранного
   </button>

  </article>
 `).join("");

}


/* =====================================================
   13. GLOSSARY
===================================================== */

function renderGlossary() {

 const query = ($("#glossarySearch")?.value || "").trim().toLowerCase();

 const filtered = glossary.filter(item => {

  return (
   item.term.toLowerCase().includes(query) ||
   item.description.toLowerCase().includes(query) ||
   item.group.toLowerCase().includes(query)
  );

 });

 $("#glossaryGrid").innerHTML = filtered.length
  ? filtered.map(item => `
    <article class="glossary-card">

     <small>${escapeHTML(item.group)}</small>

     <strong>${escapeHTML(item.term)}</strong>

     <p>${escapeHTML(item.description)}</p>

    </article>
   `).join("")
  : `
   <div class="empty">
    <strong>Термин не найден</strong>
    Попробуйте другое слово.
   </div>
  `;

}


/* =====================================================
   14. WINDOWS TOOLS
===================================================== */

function renderTools() {

 $("#toolGrid").innerHTML = tools.map(tool => `
  <article class="tool-card">

   <strong>${escapeHTML(tool.name)}</strong>

   <p>${escapeHTML(tool.description)}</p>

   <code>${escapeHTML(tool.command)}</code>

   <p>${escapeHTML(tool.note)}</p>

   <button data-copy="${escapeHTML(tool.command)}">
    Копировать команду
   </button>

  </article>
 `).join("");

}


/* =====================================================
   15. DIAGNOSTIC WIZARD
===================================================== */

const diagnosticSteps = [

 {
  title:"Что именно происходит?",
  description:"Выберите симптом, который лучше всего описывает ситуацию.",
  options:[
   {label:"Компьютер не включается", next:"power"},
   {label:"Компьютер работает медленно или зависает", next:"slow"},
   {label:"Нет интернета или Wi-Fi", next:"network"},
   {label:"Не работает устройство", next:"device"},
   {label:"Программа выдаёт ошибку", next:"software"},
   {label:"Проблема с файлами или диском", next:"disk"}
  ]
 },

 {
  id:"power",
  title:"Проблема с включением",
  description:"Сначала определим, на каком этапе возникает сбой.",
  options:[
   {label:"Вообще нет реакции на кнопку питания", result:1},
   {label:"Компьютер включается, но экран чёрный", result:1},
   {label:"Появляется логотип, затем ошибка", result:4}
  ]
 },

 {
  id:"slow",
  title:"Проблема с производительностью",
  description:"Как проявляется замедление?",
  options:[
   {label:"Весь компьютер работает медленно", result:3},
   {label:"Компьютер зависает полностью", result:2},
   {label:"Windows очень долго загружается", result:5},
   {label:"Компьютер сильно нагревается", result:16}
  ]
 },

 {
  id:"network",
  title:"Проблема с подключением",
  description:"Что происходит с сетью?",
  options:[
   {label:"Не удаётся подключиться к Wi-Fi", result:6},
   {label:"Wi-Fi подключён, но интернета нет", result:7},
   {label:"Появляется ошибка IP-адреса", result:8},
   {label:"Интернет есть, но сайты не открываются", result:9}
  ]
 },

 {
  id:"device",
  title:"Проблема с устройством",
  description:"Какое оборудование не работает?",
  options:[
   {label:"Принтер", result:10},
   {label:"Звук или наушники", result:11},
   {label:"Мышь", result:12},
   {label:"Клавиатура", result:13},
   {label:"Веб-камера", result:22}
  ]
 },

 {
  id:"software",
  title:"Проблема с программами",
  description:"Что происходит при работе с программой?",
  options:[
   {label:"Программа не запускается", result:18},
   {label:"Файлы не открываются", result:21},
   {label:"Ошибка обновления Windows", result:23},
   {label:"Подозрительные окна или реклама", result:19}
  ]
 },

 {
  id:"disk",
  title:"Проблема с накопителем",
  description:"Как проявляется неисправность?",
  options:[
   {label:"Заканчивается место на диске", result:14},
   {label:"Диск не определяется", result:15},
   {label:"Компьютер не видит флешку", result:24}
  ]
 }

];

let diagnosticHistory = [];

function renderDiagnostic(stepId = null) {

 const step = stepId
  ? diagnosticSteps.find(item => item.id === stepId)
  : diagnosticSteps[0];

 if (!step) return;

 const container = $("#diagnostic");

 container.innerHTML = `

  <div class="problem-meta">
   <span>ДИАГНОСТИЧЕСКИЙ МАРШРУТ</span>
   <span>ШАГ ${diagnosticHistory.length + 1}</span>
  </div>

  <h2>${escapeHTML(step.title)}</h2>

  <p>${escapeHTML(step.description)}</p>

  <div class="diagnostic-options">

   ${step.options.map((option, index) => `
    <button data-diagnostic="${index}">
     <span>${String(index + 1).padStart(2, "0")}</span>
     ${escapeHTML(option.label)}
     <span style="float:right">→</span>
    </button>
   `).join("")}

  </div>

  ${
   diagnosticHistory.length
    ? '<button class="secondary" id="diagnosticBack">← Назад</button>'
    : ""
  }

  <button class="secondary" id="diagnosticRestart">
   Начать заново
  </button>

 `;

 container.querySelectorAll("[data-diagnostic]").forEach(button => {

  button.addEventListener("click", () => {

   const option = step.options[Number(button.dataset.diagnostic)];

   diagnosticHistory.push({
    step:step.id || "start",
    option
   });

   if (option.result) {

    showDiagnosticResult(option.result);

   } else {

    renderDiagnostic(option.next);

   }

  });

 });

 $("#diagnosticRestart").addEventListener("click", () => {
  diagnosticHistory = [];
  renderDiagnostic();
 });

 const backButton = $("#diagnosticBack");

 if (backButton) {

  backButton.addEventListener("click", () => {

   diagnosticHistory.pop();

   const previous = diagnosticHistory[diagnosticHistory.length - 1];

   if (!previous) {
    renderDiagnostic();
    return;
   }

   if (previous.step === "start") {
    renderDiagnostic();
   } else {
    renderDiagnostic(previous.step);
   }

  });

 }

}

function showDiagnosticResult(id) {

 const problem = problems.find(item => item.id === Number(id));

 if (!problem) return;

 $("#diagnostic").innerHTML = `

  <div class="problem-meta">
   <span>РЕЗУЛЬТАТ ДИАГНОСТИКИ</span>
   <span class="difficulty">НАЙДЕНО РЕШЕНИЕ</span>
  </div>

  <h2>${problem.icon} ${escapeHTML(problem.title)}</h2>

  <p>
   По вашим ответам рекомендуется начать с проверки,
   описанной в этой инструкции.
  </p>

  <div class="problem-card" style="margin-top:20px">

   <strong>Возможная причина</strong>

   <p>${escapeHTML(problem.cause)}</p>

   <strong style="display:block;margin-top:15px">
    Первый шаг
   </strong>

   <p>${escapeHTML(problem.solution[0])}</p>

  </div>

  <button class="primary" id="diagnosticArticle">
   Открыть полную инструкцию →
  </button>

  <button class="secondary" id="diagnosticRestart">
   Пройти заново
  </button>

  <p style="margin-top:15px">
   Это предварительная подсказка, а не точное техническое заключение.
  </p>

 `;

 $("#diagnosticArticle").addEventListener("click", () => {
  openProblem(problem.id);
 });

 $("#diagnosticRestart").addEventListener("click", () => {
  diagnosticHistory = [];
  renderDiagnostic();
 });

}


/* =====================================================
   16. GLOBAL CLICK HANDLERS
===================================================== */

document.addEventListener("click", event => {

 const openButton = event.target.closest("[data-id]");

 if (openButton && openButton.classList.contains("open-problem")) {
  openProblem(openButton.dataset.id);
 }

 const favoriteButton = event.target.closest("[data-favorite]");

 if (favoriteButton) {
  toggleFavorite(favoriteButton.dataset.favorite);
 }

 const copyButton = event.target.closest("[data-copy]");

 if (copyButton) {
  copyText(copyButton.dataset.copy);
 }

 const commandButton = event.target.closest("[data-command]");

 if (commandButton) {
  copyText(commandButton.dataset.command);
 }

});


/* =====================================================
   17. ARTICLE ACTIONS
===================================================== */

document.addEventListener("click", event => {

 if (event.target.id === "articleFavorite" && currentProblem) {
  toggleFavorite(currentProblem.id);
 }

 if (event.target.id === "printArticle") {
  window.print();
 }

 if (event.target.id === "back") {
  navigate("catalog");
 }

});


/* =====================================================
   18. COPY TO CLIPBOARD
===================================================== */

async function copyText(text) {

 try {

  await navigator.clipboard.writeText(text);

  showToast("Скопировано: " + text);

 } catch (error) {

  const textarea = document.createElement("textarea");

  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);

  textarea.select();

  try {
   document.execCommand("copy");
   showToast("Команда скопирована");
  } catch (copyError) {
   showToast("Не удалось скопировать");
  }

  textarea.remove();

 }

}


/* =====================================================
   19. SEARCH EVENTS
===================================================== */

$("#search").addEventListener("input", renderProblems);

$("#level").addEventListener("change", renderProblems);

$("#glossarySearch").addEventListener("input", renderGlossary);


/* =====================================================
   20. INITIALIZATION
===================================================== */

function initializeApp() {

 renderHome();

 renderFilters();

 renderProblems();

 renderTools();

 renderGlossary();

 renderDiagnostic();

 updateFavoriteCount();

 console.log("IT HELP DESK initialized successfully.");

 console.log("Problems:", problems.length);

 console.log("Categories:", categories.length);

 console.log("Glossary terms:", glossary.length);

}

initializeApp();


/* =====================================================
   END OF APPLICATION
===================================================== */
