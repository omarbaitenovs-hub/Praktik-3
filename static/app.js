const translations = {
  en: {
    secure_workspace:"SECURE WORKSPACE", welcome:"Integrity you<br>can <em>verify.</em>", welcome_copy:"Monitor file changes, verify SHA-256 fingerprints, and keep every action accountable.", login:"Sign in", register:"Create account", username:"Username", password:"Password", password_hint:"Use at least 10 characters.", continue:"Continue securely", first_admin:"The first account created becomes the administrator.", encrypted_session:"Encrypted session · Protected by CSRF", workspace:"WORKSPACE", dashboard:"Dashboard", file_manager:"File manager", integrity:"Integrity monitor", activity_logs:"Activity logs", security_alerts:"Security alerts", user_management:"User management", settings:"Settings", integrity_engine:"INTEGRITY ENGINE", engine_active:"Active monitoring", interval:"60s interval", system_operational:"SYSTEM OPERATIONAL", run_scan:"Run scan", overview:"OVERVIEW", security_overview:"Security overview", overview_copy:"A live view of your protected files and system activity.", live_monitoring:"LIVE MONITORING", total_files:"TOTAL FILES", safe_files:"SAFE FILES", modified_files:"MODIFIED FILES", deleted_files:"DELETED FILES", total_users:"TOTAL USERS", tracked_assets:"Tracked assets", baseline_match:"Baseline match", change_detected:"Change detected", missing_assets:"Missing assets", events_need_attention:"Events need attention", authorized_accounts:"Authorized accounts", integrity_status:"Integrity status", integrity_status_copy:"Current state across monitored assets", files:"FILES", recent_activity:"Recent activity", recent_activity_copy:"Latest recorded system events", view_all:"View all", monitored_assets:"Monitored assets", monitored_assets_copy:"Files with real-time integrity status", all_files:"All files", file_name:"FILE NAME", fingerprint:"SHA-256 FINGERPRINT", owner:"OWNER", status:"STATUS", asset_control:"ASSET CONTROL", file_manager_copy:"Upload, inspect, download and manage protected files.", upload_file:"Upload file", drop_files:"Drop files here to protect", drop_hint:"or browse · Max 15 MB · SHA-256 fingerprinted", protected_files:"Protected files", search_files:"Search files...", size:"SIZE", format:"FORMAT", uploaded:"UPLOADED", no_files:"No files found", upload_first:"Upload your first asset to start monitoring.", continuous_verification:"CONTINUOUS VERIFICATION", integrity_copy:"SHA-256 fingerprints checked automatically every 60 seconds.", scan_now:"Scan now", integrity_engine_title:"Integrity engine is active", integrity_engine_copy:"File contents are re-hashed and compared against their upload baseline.", monitoring:"MONITORING", fingerprint_registry:"Fingerprint registry", baseline_note:"Original SHA-256 baseline is immutable.", original_hash:"ORIGINAL SHA-256", current_hash:"CURRENT SHA-256", audit_trail:"AUDIT TRAIL", logs_copy:"An attributable, timestamped record of account and file events.", export_csv:"Export CSV", event_history:"Event history", unknown_actor_note:"External changes are attributed to UNKNOWN, never guessed.", filter_logs:"Filter by file...", all_events:"All events", warnings:"Warnings", safe:"Safe", threat_center:"THREAT CENTER", alerts_copy:"Integrity anomalies and security events requiring attention.", live_feed:"LIVE FEED", total_warnings:"total warning events", access_control:"ACCESS CONTROL", users_copy:"Manage accounts and role-based permissions.", admin_area:"Administrator area", admin_area_copy:"Role changes are written to the activity log. Admins can manage all files.", registered_users:"Registered users", least_privilege:"New accounts receive the user role.", user:"USER", user_id:"USER ID", role:"ROLE", joined:"JOINED", permissions:"PERMISSIONS", preferences:"PREFERENCES", settings_copy:"Workspace security and display preferences.", monitoring_settings:"Integrity monitoring", monitoring_settings_copy:"Automatic SHA-256 scans run every 60 seconds while the service is active. Scans are also triggered by dashboard requests.", run_scan_now:"Run integrity scan now", language:"Interface language", language_copy:"Choose the language used across the workspace.", data_protection:"Data protection", data_protection_copy:"Passwords are stored as salted secure hashes. Uploaded files are private to the authenticated application.", footer_note:"SHA-256 · ACCESS CONTROL · AUDIT READY", scan_complete:"Integrity scan completed.", upload_success:"File uploaded and fingerprinted.", delete_confirm:"Delete this file? Its audit history will be retained.", delete_success:"File deleted and recorded.", role_updated:"User role updated.", empty_logs:"No activity recorded yet.", empty_alerts:"No security alerts. Your monitored assets are in good standing.", external_actor:"UNKNOWN / Белгісіз", no_permission:"Administrator access is required.", download:"Download", delete:"Delete", safe_label:"SAFE", modified_label:"MODIFIED", deleted_label:"DELETED", admin:"ADMIN", standard_user:"USER", all_permissions:"All files · user management", own_permissions:"Own file uploads", account_created:"Account created successfully.", signed_in:"Signed in successfully.", signed_out:"Signed out.", login_failed:"Could not sign in.", upload_failed:"Upload failed.", action_failed:"Action could not be completed.", unknown:"Unknown", warnings_count:"warning events", no_users:"No accounts found.", warning:"WARNING", empty_filtered:"No matching events.", scan_error:"Integrity scan failed."
  },
  kk: {
    secure_workspace:"ҚОРҒАЛҒАН ЖҰМЫС КЕҢІСТІГІ", welcome:"Тұтастықты<br><em>тексеріңіз.</em>", welcome_copy:"Файл өзгерістерін бақылаңыз, SHA-256 саусақ іздерін тексеріңіз және әр әрекетті тіркеңіз.", login:"Кіру", register:"Тіркелу", username:"Пайдаланушы аты", password:"Құпиясөз", password_hint:"Кемінде 10 таңба енгізіңіз.", continue:"Қауіпсіз кіру", first_admin:"Бірінші тіркелген аккаунт әкімші болады.", encrypted_session:"Қорғалған сеанс · CSRF қорғанысы", workspace:"ЖҰМЫС КЕҢІСТІГІ", dashboard:"Басқару тақтасы", file_manager:"Файлдар", integrity:"Тұтастықты бақылау", activity_logs:"Әрекеттер журналы", security_alerts:"Қауіпсіздік ескертулері", user_management:"Пайдаланушылар", settings:"Баптаулар", integrity_engine:"ТҰТАСТЫҚ ҚОЗҒАЛТҚЫШЫ", engine_active:"Бақылау белсенді", interval:"60 с аралық", system_operational:"ЖҮЙЕ ЖҰМЫС ІСТЕП ТҰР", run_scan:"Тексеру", overview:"ШОЛУ", security_overview:"Қауіпсіздік шолуы", overview_copy:"Қорғалған файлдар мен жүйе әрекеттерінің тікелей көрінісі.", live_monitoring:"ТІКЕЛЕЙ БАҚЫЛАУ", total_files:"БАРЛЫҚ ФАЙЛ", safe_files:"ҚАУІПСІЗ ФАЙЛ", modified_files:"ӨЗГЕРГЕН ФАЙЛ", deleted_files:"ЖОЙЫЛҒАН ФАЙЛ", total_users:"ПАЙДАЛАНУШЫ", tracked_assets:"Бақыланатын нысан", baseline_match:"Бастапқы хэш сәйкес", change_detected:"Өзгеріс анықталды", missing_assets:"Жетіспейтін файлдар", events_need_attention:"Назар аударуды қажет етеді", authorized_accounts:"Рұқсат етілген аккаунт", integrity_status:"Тұтастық күйі", integrity_status_copy:"Бақыланатын файлдардың ағымдағы күйі", files:"ФАЙЛ", recent_activity:"Соңғы әрекеттер", recent_activity_copy:"Жүйедегі соңғы оқиғалар", view_all:"Барлығын көру", monitored_assets:"Бақыланатын файлдар", monitored_assets_copy:"Тұтастық күйі нақты уақытта көрсетіледі", all_files:"Барлық файл", file_name:"ФАЙЛ АТАУЫ", fingerprint:"SHA-256 ХЭШІ", owner:"ИЕСІ", status:"КҮЙІ", asset_control:"ФАЙЛДАРДЫ БАСҚАРУ", file_manager_copy:"Файлдарды жүктеңіз, қарап шығыңыз, жүктеп алыңыз және басқарыңыз.", upload_file:"Файл жүктеу", drop_files:"Қорғау үшін файлды осында тастаңыз", drop_hint:"немесе шолу · Макс. 15 МБ · SHA-256 хэші", protected_files:"Қорғалған файлдар", search_files:"Файл іздеу...", size:"ӨЛШЕМІ", format:"ФОРМАТ", uploaded:"ЖҮКТЕЛДІ", no_files:"Файл табылмады", upload_first:"Бақылауды бастау үшін алғашқы файлды жүктеңіз.", continuous_verification:"ҮЗДІКСІЗ ТЕКСЕРУ", integrity_copy:"SHA-256 хэштері әр 60 секунд сайын автоматты тексеріледі.", scan_now:"Қазір тексеру", integrity_engine_title:"Тұтастық қозғалтқышы белсенді", integrity_engine_copy:"Файл хэші қайта есептеліп, бастапқы нұсқамен салыстырылады.", monitoring:"БАҚЫЛАУДА", fingerprint_registry:"Хэштер тізілімі", baseline_note:"Бастапқы SHA-256 хэші өзгермейді.", original_hash:"БАСТАПҚЫ SHA-256", current_hash:"АҒЫМДАҒЫ SHA-256", audit_trail:"АУДИТ ЖУРНАЛЫ", logs_copy:"Аккаунт пен файл әрекеттерінің уақыты белгіленген журналы.", export_csv:"CSV жүктеу", event_history:"Оқиғалар тарихы", unknown_actor_note:"Сыртқы өзгерістерге болжам жасалмай, UNKNOWN тіркеледі.", filter_logs:"Файл бойынша сүзу...", all_events:"Барлық оқиға", warnings:"Ескертулер", safe:"Қауіпсіз", threat_center:"ҚАУІП ОРТАЛЫҒЫ", alerts_copy:"Назар аударуды қажет ететін тұтастық және қауіпсіздік оқиғалары.", live_feed:"ТІКЕЛЕЙ АҒЫН", total_warnings:"ескерту оқиғасы", access_control:"ҚОЛЖЕТІМДІЛІКТІ БАСҚАРУ", users_copy:"Аккаунттар мен рөлдік рұқсаттарды басқарыңыз.", admin_area:"Әкімші бөлімі", admin_area_copy:"Рөл өзгерістері журналға жазылады. Әкімші барлық файлдарды басқарады.", registered_users:"Тіркелген пайдаланушылар", least_privilege:"Жаңа аккаунттар пайдаланушы рөлін алады.", user:"ПАЙДАЛАНУШЫ", user_id:"ПАЙДАЛАНУШЫ ID", role:"РӨЛІ", joined:"ТІРКЕЛГЕН", permissions:"РҰҚСАТТАР", preferences:"ТЕҢШЕУЛЕР", settings_copy:"Жұмыс кеңістігінің қауіпсіздігі мен көрінісі.", monitoring_settings:"Тұтастықты бақылау", monitoring_settings_copy:"Қызмет жұмыс істегенде SHA-256 сканерлеуі әр 60 секунд сайын жүреді. Басқару тақтасына кіргенде де тексеріледі.", run_scan_now:"Тұтастықты қазір тексеру", language:"Интерфейс тілі", language_copy:"Жұмыс кеңістігінің тілін таңдаңыз.", data_protection:"Деректерді қорғау", data_protection_copy:"Құпиясөздер қорғалған хэш түрінде сақталады. Файлдарға тек жүйеге кірген пайдаланушы қол жеткізеді.", footer_note:"SHA-256 · ҚОЛЖЕТІМДІЛІКТІ БАҚЫЛАУ · АУДИТ", scan_complete:"Тұтастық тексеруі аяқталды.", upload_success:"Файл жүктеліп, хэші есептелді.", delete_confirm:"Файл жойылсын ба? Оқиға тарихы сақталады.", delete_success:"Файл жойылып, журналға тіркелді.", role_updated:"Пайдаланушы рөлі өзгертілді.", empty_logs:"Әзірше әрекеттер тіркелмеген.", empty_alerts:"Қауіпсіздік ескертуі жоқ. Файлдар қалыпты.", external_actor:"UNKNOWN / Белгісіз", no_permission:"Әкімші рұқсаты қажет.", download:"Жүктеу", delete:"Жою", safe_label:"ҚАУІПСІЗ", modified_label:"ӨЗГЕРГЕН", deleted_label:"ЖОЙЫЛҒАН", admin:"ӘКІМШІ", standard_user:"ПАЙДАЛАНУШЫ", all_permissions:"Барлық файл · пайдаланушы басқару", own_permissions:"Өз файлдарын жүктеу", account_created:"Аккаунт сәтті құрылды.", signed_in:"Жүйеге кірдіңіз.", signed_out:"Жүйеден шықтыңыз.", login_failed:"Жүйеге кіру мүмкін болмады.", upload_failed:"Файл жүктелмеді.", action_failed:"Әрекетті орындау мүмкін болмады.", unknown:"Белгісіз", warnings_count:"ескерту оқиғасы", no_users:"Аккаунт табылмады.", warning:"ЕСКЕРТУ", empty_filtered:"Сәйкес оқиға жоқ.", scan_error:"Тұтастықты тексеру сәтсіз аяқталды."
  },
  ru: {
    secure_workspace:"ЗАЩИЩЁННОЕ ПРОСТРАНСТВО", welcome:"Целостность,<br>которой <em>можно доверять.</em>", welcome_copy:"Контролируйте изменения файлов, проверяйте SHA-256 и сохраняйте историю действий.", login:"Войти", register:"Регистрация", username:"Имя пользователя", password:"Пароль", password_hint:"Используйте не менее 10 символов.", continue:"Безопасный вход", first_admin:"Первый созданный аккаунт получит права администратора.", encrypted_session:"Защищённая сессия · CSRF", workspace:"РАБОЧЕЕ ПРОСТРАНСТВО", dashboard:"Панель", file_manager:"Файлы", integrity:"Контроль целостности", activity_logs:"Журнал действий", security_alerts:"Уведомления", user_management:"Пользователи", settings:"Настройки", integrity_engine:"КОНТРОЛЬ ЦЕЛОСТНОСТИ", engine_active:"Мониторинг активен", interval:"Интервал 60 с", system_operational:"СИСТЕМА АКТИВНА", run_scan:"Проверить", overview:"ОБЗОР", security_overview:"Обзор безопасности", overview_copy:"Текущее состояние файлов и активности системы.", live_monitoring:"МОНИТОРИНГ", total_files:"ВСЕГО ФАЙЛОВ", safe_files:"БЕЗОПАСНЫЕ", modified_files:"ИЗМЕНЁННЫЕ", deleted_files:"УДАЛЁННЫЕ", total_users:"ПОЛЬЗОВАТЕЛИ", tracked_assets:"Под контролем", baseline_match:"Хэш совпадает", change_detected:"Обнаружено изменение", missing_assets:"Файлы отсутствуют", events_need_attention:"Требуют внимания", authorized_accounts:"Активные аккаунты", integrity_status:"Состояние целостности", integrity_status_copy:"Текущее состояние защищённых файлов", files:"ФАЙЛЫ", recent_activity:"Последние действия", recent_activity_copy:"Недавние события системы", view_all:"Все события", monitored_assets:"Контролируемые файлы", monitored_assets_copy:"Текущий статус целостности файлов", all_files:"Все файлы", file_name:"ИМЯ ФАЙЛА", fingerprint:"ОТПЕЧАТОК SHA-256", owner:"ВЛАДЕЛЕЦ", status:"СТАТУС", asset_control:"УПРАВЛЕНИЕ ФАЙЛАМИ", file_manager_copy:"Загружайте, просматривайте, скачивайте и удаляйте файлы.", upload_file:"Загрузить файл", drop_files:"Перетащите файлы сюда для защиты", drop_hint:"или выберите · До 15 МБ · SHA-256", protected_files:"Защищённые файлы", search_files:"Поиск файлов...", size:"РАЗМЕР", format:"ФОРМАТ", uploaded:"ЗАГРУЖЕН", no_files:"Файлы не найдены", upload_first:"Загрузите первый файл, чтобы начать мониторинг.", continuous_verification:"НЕПРЕРЫВНАЯ ПРОВЕРКА", integrity_copy:"Отпечатки SHA-256 автоматически проверяются каждые 60 секунд.", scan_now:"Проверить сейчас", integrity_engine_title:"Мониторинг целостности активен", integrity_engine_copy:"Хэш пересчитывается и сравнивается с исходным отпечатком.", monitoring:"МОНИТОРИНГ", fingerprint_registry:"Реестр отпечатков", baseline_note:"Исходный SHA-256 не изменяется.", original_hash:"ИСХОДНЫЙ SHA-256", current_hash:"ТЕКУЩИЙ SHA-256", audit_trail:"ЖУРНАЛ АУДИТА", logs_copy:"История действий с пользователями, файлами и точным временем.", export_csv:"Экспорт CSV", event_history:"История событий", unknown_actor_note:"Автор внешних изменений не угадывается: UNKNOWN.", filter_logs:"Фильтр по файлу...", all_events:"Все события", warnings:"Предупреждения", safe:"Безопасно", threat_center:"ЦЕНТР СОБЫТИЙ", alerts_copy:"Аномалии целостности и события, требующие внимания.", live_feed:"АКТИВНО", total_warnings:"событий-предупреждений", access_control:"УПРАВЛЕНИЕ ДОСТУПОМ", users_copy:"Управление аккаунтами и ролевыми разрешениями.", admin_area:"Панель администратора", admin_area_copy:"Изменения ролей записываются в журнал. Администратор управляет всеми файлами.", registered_users:"Зарегистрированные пользователи", least_privilege:"Новые аккаунты получают роль пользователя.", user:"ПОЛЬЗОВАТЕЛЬ", user_id:"ID", role:"РОЛЬ", joined:"СОЗДАН", permissions:"ПРАВА", preferences:"ПРЕДПОЧТЕНИЯ", settings_copy:"Безопасность и параметры отображения.", monitoring_settings:"Контроль целостности", monitoring_settings_copy:"Автоматическая проверка SHA-256 выполняется каждые 60 секунд. Также запускается при запросах панели.", run_scan_now:"Проверить целостность", language:"Язык интерфейса", language_copy:"Выберите язык рабочего пространства.", data_protection:"Защита данных", data_protection_copy:"Пароли хранятся в виде защищённых хэшей. Доступ к файлам есть только у авторизованных пользователей.", footer_note:"SHA-256 · КОНТРОЛЬ ДОСТУПА · АУДИТ", scan_complete:"Проверка целостности завершена.", upload_success:"Файл загружен, SHA-256 рассчитан.", delete_confirm:"Удалить файл? История действий сохранится.", delete_success:"Файл удалён, событие записано.", role_updated:"Роль пользователя обновлена.", empty_logs:"Записей пока нет.", empty_alerts:"Предупреждений нет. Файлы в порядке.", external_actor:"UNKNOWN / Неизвестен", no_permission:"Требуются права администратора.", download:"Скачать", delete:"Удалить", safe_label:"БЕЗОПАСНО", modified_label:"ИЗМЕНЁН", deleted_label:"УДАЛЁН", admin:"АДМИН", standard_user:"ПОЛЬЗОВАТЕЛЬ", all_permissions:"Все файлы · управление пользователями", own_permissions:"Загрузка своих файлов", account_created:"Аккаунт успешно создан.", signed_in:"Вход выполнен.", signed_out:"Вы вышли из системы.", login_failed:"Не удалось войти.", upload_failed:"Не удалось загрузить файл.", action_failed:"Не удалось выполнить действие.", unknown:"Неизвестен", warnings_count:"предупреждений", no_users:"Пользователей нет.", warning:"ПРЕДУПРЕЖДЕНИЕ", empty_filtered:"Подходящих событий нет.", scan_error:"Не удалось проверить целостность."
  }
};

const extraTranslations = {
  en: {setup_token:"Administrator setup token",setup_token_hint:"Use the one-time token configured by the service operator.",bootstrap_admin:"Enter the operator-provided setup token to create the first administrator.",existing_accounts:"New accounts are created with the standard user role.",replace:"Replace contents",replace_success:"File replaced and attributed to your account."},
  kk: {setup_token:"Әкімшіні баптау токені",setup_token_hint:"Қызмет операторы берген бір реттік токенді енгізіңіз.",bootstrap_admin:"Бірінші әкімшіні құру үшін оператор берген токенді енгізіңіз.",existing_accounts:"Жаңа аккаунттар пайдаланушы рөлімен құрылады.",replace:"Файлды алмастыру",replace_success:"Файл алмастырылып, аккаунтыңызға тіркелді."},
  ru: {setup_token:"Токен первоначальной настройки",setup_token_hint:"Введите одноразовый токен, настроенный оператором сервиса.",bootstrap_admin:"Введите токен оператора, чтобы создать первого администратора.",existing_accounts:"Новые аккаунты создаются с ролью пользователя.",replace:"Заменить содержимое",replace_success:"Файл заменён, действие записано за вашим аккаунтом."}
};

const state = { user: null, view: "dashboard", authMode: "login", lang: localStorage.getItem("fim-language") || "en", logStatus: "", setup: {} };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const t = key => translations[state.lang][key] || extraTranslations[state.lang][key] || translations.en[key] || extraTranslations.en[key] || key;
const csrfToken = $('meta[name="csrf-token"]').content;
const viewTitles = {dashboard:"dashboard",files:"file_manager",integrity:"integrity",logs:"activity_logs",alerts:"security_alerts",users:"user_management",settings:"settings"};

function localize() {
  document.documentElement.lang = state.lang === "kk" ? "kk" : state.lang;
  $$("[data-i18n]").forEach(node => {
    const value = t(node.dataset.i18n);
    if (node.dataset.i18n === "welcome") node.innerHTML = value;
    else node.textContent = value;
  });
  $$("[data-i18n-placeholder]").forEach(node => node.placeholder = t(node.dataset.i18nPlaceholder));
  $("#password").autocomplete = state.authMode === "register" ? "new-password" : "current-password";
  $("#auth-hint").textContent = state.authMode === "register" ? t("password_hint") : "";
  $("#first-admin-note").textContent = state.setup.admin_setup_required ? t("bootstrap_admin") : state.setup.first_user_admin ? t("first_admin") : t("existing_accounts");
  $("#first-admin-note").classList.toggle("hidden", state.authMode !== "register");
  $("#setup-token-field").classList.toggle("hidden", state.authMode !== "register" || !state.setup.admin_setup_required);
  $("#setup-token").required = state.authMode === "register" && Boolean(state.setup.admin_setup_required);
  $$(".auth-tab").forEach(button => button.classList.toggle("active", button.dataset.authMode === state.authMode));
  $("#page-title").textContent = t(viewTitles[state.view] || "dashboard");
  renderCurrent();
}

function toast(message, type = "success") {
  const item = document.createElement("div");
  item.className = `toast ${type}`;
  item.textContent = message;
  $("#toast-stack").append(item);
  setTimeout(() => item.remove(), 3700);
}

async function api(url, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (options.method && !["GET", "HEAD"].includes(options.method.toUpperCase())) headers.set("X-CSRFToken", csrfToken);
  const response = await fetch(url, { credentials: "same-origin", ...options, headers });
  const contentType = response.headers.get("content-type") || "";
  const result = contentType.includes("application/json") ? await response.json() : {};
  if (response.status === 401 && state.user) showAuth();
  if (!response.ok) throw new Error(result.error || `Request failed (${response.status})`);
  return result;
}

function showAuth() {
  state.user = null;
  $("#app-shell").classList.add("hidden");
  $("#auth-screen").classList.remove("hidden");
}

function showApp(user) {
  state.user = user;
  $("#auth-screen").classList.add("hidden");
  $("#app-shell").classList.remove("hidden");
  $("#user-name").textContent = user.username;
  $("#user-role").textContent = user.role === "admin" ? t("admin") : t("standard_user");
  $("#user-avatar").textContent = user.username.slice(0, 1).toUpperCase();
  $$(".admin-only").forEach(el => el.classList.toggle("hidden", user.role !== "admin"));
  localize();
  loadDashboard();
  setInterval(() => { if (state.user) loadDashboard(true); }, 15000);
}

function safeText(tag, text, className) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = text == null ? "" : String(text);
  return el;
}

function statusBadge(status) {
  const names = { SAFE: "safe_label", MODIFIED: "modified_label", DELETED: "deleted_label", WARNING: "warning" };
  return safeText("span", t(names[status] || "unknown"), `status-badge ${String(status).toLowerCase()}`);
}

function fileIcon(format) {
  return safeText("span", String(format || "FILE").slice(0, 4), "file-icon");
}

function fileCell(item) {
  const cell = document.createElement("div");
  cell.className = "file-cell";
  cell.append(fileIcon(item.format), safeText("span", item.name));
  return cell;
}

function shortHash(hash) {
  return hash ? `${hash.slice(0, 12)}…${hash.slice(-8)}` : "—";
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString(state.lang === "kk" ? "kk-KZ" : state.lang === "ru" ? "ru-RU" : "en-US", {month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"});
}

function emptyRow(cols, text) {
  const row = document.createElement("tr");
  const cell = safeText("td", text, "empty-cell");
  cell.colSpan = cols;
  row.append(cell);
  return row;
}

async function loadDashboard(quiet = false) {
  if (!state.user) return;
  try {
    const [dashboard, files] = await Promise.all([api("/api/dashboard"), api("/api/files")]);
    const s = dashboard.stats;
    $("#stat-total").textContent = s.total_files;
    $("#stat-safe").textContent = s.safe_files;
    $("#stat-modified").textContent = s.modified_files;
    $("#stat-deleted").textContent = s.deleted_files;
    $("#stat-alerts").textContent = s.security_alerts;
    $("#stat-users").textContent = s.total_users;
    $("#donut-total").textContent = s.total_files;
    $("#last-updated").textContent = new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit"});
    const alertCount = $("#alert-count");
    alertCount.textContent = s.security_alerts;
    alertCount.classList.toggle("hidden", !s.security_alerts);
    drawChart(dashboard.distribution, s.total_files);
    renderRecent(dashboard.recent);
    renderDashboardFiles(files.filter(f => f.status !== "DELETED").slice(0, 5));
    if (!quiet) renderCurrent();
  } catch (error) {
    if (!quiet) toast(error.message, "error");
  }
}

function drawChart(data, total) {
  const colors = {SAFE:"#62daa8", MODIFIED:"#f2bc66", DELETED:"#ff7583"};
  const order = ["SAFE", "MODIFIED", "DELETED"];
  let start = 0;
  const slices = order.map(key => {
    const end = start + (total ? data[key] / total * 360 : 0);
    const slice = `${colors[key]} ${start}deg ${end}deg`;
    start = end;
    return slice;
  });
  $("#donut-chart").style.background = `conic-gradient(${slices.join(",")})`;
  const legend = $("#chart-legend");
  legend.replaceChildren();
  order.forEach((key, index) => {
    const row = document.createElement("div");
    row.className = "legend-item";
    const dot = document.createElement("span");
    dot.className = "legend-dot";
    dot.style.backgroundColor = colors[key];
    row.append(dot, safeText("span", t(({SAFE:"safe_files",MODIFIED:"modified_files",DELETED:"deleted_files"})[key])));
    row.append(safeText("strong", data[key]));
    legend.append(row);
  });
}

function renderRecent(items) {
  const list = $("#recent-list");
  list.replaceChildren();
  if (!items.length) {
    list.append(safeText("div", t("empty_logs"), "empty-cell"));
    return;
  }
  items.slice(0, 4).forEach(item => {
    const row = document.createElement("div");
    row.className = "activity-row";
    row.append(safeText("span", item.status === "WARNING" ? "!" : "✓", `activity-symbol ${item.status === "WARNING" ? "warning" : ""}`));
    const copy = document.createElement("div");
    copy.className = "activity-copy";
    copy.append(safeText("strong", item.action), safeText("span", `${item.file} · ${item.actor}`));
    row.append(copy, safeText("span", formatDate(item.created_at), "activity-time"));
    list.append(row);
  });
}

function renderDashboardFiles(files) {
  const body = $("#dashboard-files");
  body.replaceChildren();
  if (!files.length) body.append(emptyRow(4, t("no_files")));
  files.forEach(item => {
    const row = document.createElement("tr");
    const name = document.createElement("td");
    name.append(fileCell(item));
    const hash = safeText("td", shortHash(item.sha256), "hash");
    hash.title = item.sha256;
    row.append(name, hash, safeText("td", item.owner), document.createElement("td"));
    row.lastElementChild.append(statusBadge(item.status));
    body.append(row);
  });
}

function renderCurrent() {
  if (!state.user) return;
  if (state.view === "files") loadFiles();
  if (state.view === "integrity") loadIntegrity();
  if (state.view === "logs") loadLogs();
  if (state.view === "alerts") loadAlerts();
  if (state.view === "users" && state.user.role === "admin") loadUsers();
}

async function loadFiles() {
  try {
    const q = $("#file-search").value.trim();
    const items = await api(`/api/files?q=${encodeURIComponent(q)}`);
    const body = $("#files-table");
    body.replaceChildren();
    $("#file-count-copy").textContent = `${items.length} ${t("total_files").toLowerCase()}`;
    $("#files-empty").classList.toggle("hidden", items.length > 0);
    items.forEach(item => {
      const row = document.createElement("tr");
      const name = document.createElement("td");
      name.append(fileCell(item));
      const status = document.createElement("td");
      status.append(statusBadge(item.status));
      const actions = document.createElement("td");
      actions.className = "table-action";
      if (item.status !== "DELETED") {
        const download = safeText("a", "↓", "small-action");
        download.href = `/api/files/${encodeURIComponent(item.id)}/download`;
        download.download = item.name;
        download.title = t("download");
        actions.append(download);
        if (state.user.role === "admin" || state.user.id === item.owner_id) {
          const replace = safeText("button", "↻", "small-action");
          replace.type = "button";
          replace.title = t("replace");
          replace.dataset.replaceFile = item.id;
          replace.dataset.format = item.format;
          actions.append(replace);
          const remove = safeText("button", "×", "small-action delete");
          remove.type = "button";
          remove.title = t("delete");
          remove.dataset.deleteFile = item.id;
          actions.append(remove);
        }
      }
      const hash = safeText("td", shortHash(item.sha256), "hash");
      hash.title = item.sha256;
      row.append(name, safeText("td", formatSize(item.size)), safeText("td", item.format), safeText("td", formatDate(item.uploaded_at)), safeText("td", item.owner), status, actions);
      body.append(row);
    });
  } catch (error) { toast(error.message, "error"); }
}

async function loadIntegrity() {
  try {
    const items = await api("/api/files");
    const body = $("#integrity-table");
    body.replaceChildren();
    if (!items.length) body.append(emptyRow(4, t("no_files")));
    items.forEach(item => {
      const original = safeText("td", shortHash(item.initial_sha256), "hash");
      original.title = item.initial_sha256;
      const current = safeText("td", shortHash(item.sha256), "hash");
      current.title = item.sha256;
      const status = document.createElement("td");
      status.append(statusBadge(item.status));
      const name = document.createElement("td");
      name.append(fileCell(item));
      const row = document.createElement("tr");
      row.append(name, original, current, status);
      body.append(row);
    });
  } catch (error) { toast(error.message, "error"); }
}

async function loadLogs() {
  try {
    const query = $("#log-search").value.trim();
    const items = await api(`/api/logs?q=${encodeURIComponent(query)}&status=${encodeURIComponent(state.logStatus)}`);
    const list = $("#logs-list");
    list.replaceChildren();
    if (!items.length) {
      list.append(safeText("div", query || state.logStatus ? t("empty_filtered") : t("empty_logs"), "empty-cell"));
      return;
    }
    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "log-item";
      row.append(safeText("span", item.actor.slice(0, 1).toUpperCase(), "log-avatar"));
      const main = document.createElement("div");
      main.className = "log-main";
      main.append(safeText("strong", item.actor), safeText("span", item.actor_id ? `ID ${item.actor_id}` : t("external_actor")));
      const file = document.createElement("div");
      file.className = "log-main";
      file.append(safeText("strong", item.action), safeText("span", `${item.file} · ${item.change_type}`));
      const hashes = document.createElement("div");
      hashes.className = "log-hashes";
      const old = document.createElement("span");
      old.append(safeText("b", "OLD  "), document.createTextNode(shortHash(item.old_hash)));
      const next = document.createElement("span");
      next.append(safeText("b", "NEW  "), document.createTextNode(shortHash(item.new_hash)));
      hashes.append(old, next);
      const status = document.createElement("div");
      status.append(statusBadge(item.status));
      row.append(main, file, hashes, safeText("span", formatDate(item.created_at), "log-date"), status);
      list.append(row);
    });
  } catch (error) { toast(error.message, "error"); }
}

async function loadAlerts() {
  try {
    const items = await api("/api/alerts");
    $("#alert-summary-count").textContent = items.length;
    const list = $("#alerts-list");
    list.replaceChildren();
    if (!items.length) {
      list.append(safeText("div", t("empty_alerts"), "empty-state"));
      return;
    }
    items.forEach(item => {
      const card = document.createElement("article");
      card.className = "alert-card";
      card.append(safeText("span", "!", "alert-mark"));
      const body = document.createElement("div");
      body.append(safeText("strong", `${item.action} · ${item.file}`), safeText("p", `${item.change_type} · ${item.actor}`), safeText("small", `${formatDate(item.created_at)} · ${t("warning")}`));
      card.append(body);
      list.append(card);
    });
  } catch (error) { toast(error.message, "error"); }
}

async function loadUsers() {
  try {
    const items = await api("/api/users");
    const body = $("#users-table");
    body.replaceChildren();
    if (!items.length) body.append(emptyRow(5, t("no_users")));
    items.forEach(user => {
      const row = document.createElement("tr");
      const userCell = document.createElement("td");
      userCell.append(safeText("strong", user.username, "user-name-cell"));
      const roleCell = document.createElement("td");
      const select = document.createElement("select");
      select.className = "role-select";
      select.dataset.userRole = user.id;
      [["user",t("standard_user")],["admin",t("admin")]].forEach(([value,label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        option.selected = user.role === value;
        select.append(option);
      });
      if (user.id === state.user.id) select.disabled = true;
      roleCell.append(select);
      row.append(userCell, safeText("td", `#${user.id}`), roleCell, safeText("td", formatDate(user.created_at)), safeText("td", user.role === "admin" ? t("all_permissions") : t("own_permissions")));
      body.append(row);
    });
  } catch (error) { toast(error.message, "error"); }
}

async function scanNow() {
  const buttons = $$(".scan-action, #header-scan");
  buttons.forEach(button => button.disabled = true);
  try {
    await api("/api/scan", {method:"POST"});
    toast(t("scan_complete"));
    await loadDashboard();
  } catch (error) { toast(error.message || t("scan_error"), "error"); }
  finally { buttons.forEach(button => button.disabled = false); }
}

function setView(view) {
  if (view === "users" && state.user?.role !== "admin") {
    toast(t("no_permission"), "error");
    view = "dashboard";
  }
  state.view = view;
  $$(".view").forEach(section => section.classList.toggle("active", section.id === `view-${view}`));
  $$(".nav-link[data-view]").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  $("#page-title").textContent = t(viewTitles[view] || "dashboard");
  $("#sidebar").classList.remove("open");
  $("#sidebar-backdrop").classList.remove("visible");
  renderCurrent();
}

function toggleLanguage() {
  state.lang = state.lang === "en" ? "kk" : state.lang === "kk" ? "ru" : "en";
  localStorage.setItem("fim-language", state.lang);
  localize();
  if (state.user) {
    $("#user-role").textContent = state.user.role === "admin" ? t("admin") : t("standard_user");
    loadDashboard(true);
  }
}

function downloadCsv() {
  api("/api/logs").then(items => {
    const columns = ["actor","actor_id","file","action","change_type","old_hash","new_hash","status","created_at"];
    const quote = value => `"${String(value ?? "").replaceAll('"','""')}"`;
    const csv = [columns.join(","), ...items.map(item => columns.map(key => quote(item[key])).join(","))].join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], {type:"text/csv;charset=utf-8"}));
    link.download = `sentinel-activity-${new Date().toISOString().slice(0,10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }).catch(error => toast(error.message, "error"));
}

$$(".auth-tab").forEach(button => button.addEventListener("click", () => {
  state.authMode = button.dataset.authMode;
  localize();
}));

$$(".language-switch").forEach(button => button.addEventListener("click", toggleLanguage));

$("#auth-form").addEventListener("submit", async event => {
  event.preventDefault();
  const button = $(".auth-submit");
  button.disabled = true;
  try {
    const payload = {username:$("#username").value.trim(),password:$("#password").value};
    if (state.setup.admin_setup_required) payload.setup_token = $("#setup-token").value;
    const result = await api(`/api/auth/${state.authMode === "register" ? "register" : "login"}`, {method:"POST",body:JSON.stringify(payload)});
    showApp(result.user);
    toast(state.authMode === "register" ? t("account_created") : t("signed_in"));
  } catch (error) { toast(error.message || t("login_failed"), "error"); }
  finally { button.disabled = false; }
});

$$(".nav-link[data-view]").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
$$("[data-go]").forEach(button => button.addEventListener("click", () => setView(button.dataset.go)));
$$(".scan-action, #header-scan").forEach(button => button.addEventListener("click", scanNow));
$("#logout-button").addEventListener("click", async () => {
  try { await api("/api/auth/logout", {method:"POST"}); showAuth(); toast(t("signed_out")); }
  catch (error) { toast(error.message, "error"); }
});
$("#menu-button").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#sidebar-backdrop").classList.add("visible"); });
$("#close-sidebar").addEventListener("click", () => setView(state.view));
$("#sidebar-backdrop").addEventListener("click", () => setView(state.view));
$("#upload-trigger").addEventListener("click", () => $("#file-input").click());
$("#browse-files").addEventListener("click", () => $("#file-input").click());
$("#file-input").addEventListener("change", event => uploadFiles([...event.target.files]));

async function uploadFiles(files) {
  for (const file of files) {
    const form = new FormData();
    form.append("file", file);
    $("#upload-progress").classList.remove("hidden");
    try {
      await api("/api/files", {method:"POST",body:form});
      toast(`${file.name}: ${t("upload_success")}`);
    } catch (error) { toast(`${file.name}: ${error.message || t("upload_failed")}`, "error"); }
  }
  $("#upload-progress").classList.add("hidden");
  $("#file-input").value = "";
  await loadDashboard();
  setView("files");
}

const dropZone = $("#drop-zone");
["dragenter","dragover"].forEach(name => dropZone.addEventListener(name, event => {
  event.preventDefault();
  dropZone.classList.add("drag-over");
}));
["dragleave","drop"].forEach(name => dropZone.addEventListener(name, event => {
  event.preventDefault();
  dropZone.classList.remove("drag-over");
}));
dropZone.addEventListener("drop", event => uploadFiles([...event.dataTransfer.files]));

$("#files-table").addEventListener("click", async event => {
  const replaceButton = event.target.closest("[data-replace-file]");
  if (replaceButton) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = `.${replaceButton.dataset.format.toLowerCase()}`;
    input.addEventListener("change", async () => {
      const file = input.files[0];
      if (!file) return;
      const form = new FormData();
      form.append("file", file);
      try {
        await api(`/api/files/${encodeURIComponent(replaceButton.dataset.replaceFile)}`, {method:"PUT",body:form});
        toast(t("replace_success"));
        await loadDashboard();
        await loadFiles();
      } catch (error) { toast(error.message, "error"); }
    });
    input.click();
    return;
  }
  const button = event.target.closest("[data-delete-file]");
  if (!button || !window.confirm(t("delete_confirm"))) return;
  try {
    await api(`/api/files/${encodeURIComponent(button.dataset.deleteFile)}`, {method:"DELETE"});
    toast(t("delete_success"));
    await loadDashboard();
    await loadFiles();
  } catch (error) { toast(error.message, "error"); }
});
$("#file-search").addEventListener("input", () => { clearTimeout(window.fileSearchTimer); window.fileSearchTimer = setTimeout(loadFiles, 180); });
$("#log-search").addEventListener("input", () => { clearTimeout(window.logSearchTimer); window.logSearchTimer = setTimeout(loadLogs, 180); });
$$(".filter-chip").forEach(button => button.addEventListener("click", () => {
  state.logStatus = button.dataset.logStatus;
  $$(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  loadLogs();
}));
$("#export-logs").addEventListener("click", downloadCsv);
$("#users-table").addEventListener("change", async event => {
  const select = event.target.closest("[data-user-role]");
  if (!select) return;
  try {
    await api(`/api/users/${select.dataset.userRole}`, {method:"PATCH",body:JSON.stringify({role:select.value})});
    toast(t("role_updated"));
    loadUsers();
  } catch (error) { toast(error.message, "error"); loadUsers(); }
});

localize();
api("/api/auth/setup").then(setup => { state.setup = setup; localize(); }).catch(() => {});
api("/api/auth/me").then(result => {
  if (result.authenticated) showApp(result.user);
}).catch(() => {});
