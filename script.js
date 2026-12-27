
const SUPABASE_URL =
  "https://abgqxhrqouifxyreiksc.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_TBryOBzUw1oDcMMKFxLV8Q_uSHKYjuG";

const PROVIDER = "custom:telegram";

const $ = id => document.getElementById(id);

const dialog = $("authDialog");
const loginBtn = $("loginBtn");
const telegramBtn = $("telegramBtn");
const logoutBtn = $("logoutBtn");
const profile = $("profile");
const authError = $("authError");

$("year").textContent = new Date().getFullYear();

let client = null;

if (window.supabase) {
  client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  );
} else {
  authError.textContent =
    "Не удалось загрузить Supabase. Обновите страницу.";
  telegramBtn.disabled = true;
}

function openDialog() {
  if (!dialog.open) dialog.showModal();
}

function showError(message) {
  authError.textContent = message;
  if (message) openDialog();
}

function renderUser(user) {
  if (!user) {
    loginBtn.textContent = "Войти";
    telegramBtn.hidden = false;
    logoutBtn.hidden = true;
    profile.hidden = true;
    $("accountStatus").textContent = "";
    $("authTitle").textContent = "Вход в AXUNOR";
    $("authDescription").textContent =
      "Используй Telegram для входа в аккаунт.";
    return;
  }

  const metadata = user.user_metadata || {};
  const name =
    metadata.full_name ||
    metadata.name ||
    metadata.preferred_username ||
    "Пользователь";

  loginBtn.textContent = "Аккаунт";
  telegramBtn.hidden = true;
  logoutBtn.hidden = false;
  profile.hidden = false;

  $("authTitle").textContent = "Ты вошёл";
  $("authDescription").textContent =
    "Аккаунт AXUNOR AI активен.";
  profile.textContent = name;
  $("accountStatus").textContent =
    "Выполнен вход: " + name;
}

loginBtn.addEventListener("click", openDialog);
$("startBtn").addEventListener("click", openDialog);
$("closeDialog").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

telegramBtn.addEventListener("click", async () => {
  if (!client) return;

  telegramBtn.disabled = true;
  showError("");

  try {
    const { error } = await client.auth.signInWithOAuth({
      provider: PROVIDER,
      options: {
        redirectTo: window.location.origin +
          window.location.pathname
      }
    });

    if (error) throw error;
  } catch (error) {
    showError(error.message);
    telegramBtn.disabled = false;
  }
});

logoutBtn.addEventListener("click", async () => {
  if (!client) return;

  const { error } = await client.auth.signOut();

  if (error) {
    showError(error.message);
    return;
  }

  renderUser(null);
});

async function initializeAuth() {
  if (!client) return;

  try {
    const { data, error } = await client.auth.getSession();

    if (error) throw error;

    renderUser(data.session?.user || null);

    client.auth.onAuthStateChange((_event, session) => {
      renderUser(session?.user || null);
    });

    const params = new URLSearchParams(location.search);

    const message =
      params.get("error_description") ||
      params.get("error");

    if (message) {
      showError(message);
    }

  } catch (error) {
    showError(error.message);
  }
}

initializeAuth();
