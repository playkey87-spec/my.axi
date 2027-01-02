
(() => {
  "use strict";

  const SUPABASE_URL = "https://abgqxhrqouifxyreiksc.supabase.co";
  const SUPABASE_KEY = "sb_publishable_TBryOBzUw1oDcMMKFxLV8Q_uSHKYjuG";

  const supabase = window.supabase.createClient(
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

  const $ = id => document.getElementById(id);

  const style = document.createElement("style");
  style.textContent = `
    #page-providers { color: var(--text); }

    .provider-grid { display:grid; gap:12px; }

    .provider-card {
      background:#121212;
      border:1px solid var(--border);
      border-radius:12px;
      padding:17px;
    }

    .provider-top {
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:12px;
    }

    .provider-name { font-size:13px; font-weight:650; }

    .provider-meta {
      color:var(--muted);
      font-size:10px;
      margin-top:6px;
      overflow-wrap:anywhere;
    }

    .provider-form {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:12px;
    }

    .provider-form .field { margin:0; }

    .provider-form input {
      width:100%;
      background:#0b0b0b;
      border:1px solid var(--border);
      border-radius:8px;
      color:white;
      padding:11px;
      outline:none;
    }

    .provider-form input:focus { border-color:#777; }
    .provider-form .wide { grid-column:1/-1; }

    .provider-actions {
      display:flex;
      align-items:center;
      gap:8px;
      flex-wrap:wrap;
      margin-top:15px;
    }

    .provider-hint {
      color:var(--muted);
      font-size:11px;
      line-height:1.6;
      margin-top:10px;
    }

    .provider-toggle {
      border:1px solid var(--border);
      background:#222;
      color:#ddd;
      border-radius:7px;
      padding:7px 10px;
      font-size:10px;
    }

    .provider-toggle.enabled {
      color:var(--green);
      border-color:#28523b;
      background:#14251c;
    }

    .provider-delete {
      border:1px solid #633333;
      background:#281515;
      color:#ff7777;
      border-radius:7px;
      padding:7px 10px;
      font-size:10px;
      cursor:pointer;
    }

    .provider-delete:hover { background:#3a1b1b; }

    .provider-delete:disabled,
    .provider-check:disabled,
    .model-check:disabled {
      opacity:0.5;
      cursor:not-allowed;
    }

    .provider-check,
    .model-check {
      border:1px solid #315b43;
      background:#14251c;
      color:#8ce0b1;
      border-radius:7px;
      padding:7px 10px;
      font-size:10px;
      cursor:pointer;
    }

    .provider-health,
    .model-health {
      display:flex;
      align-items:center;
      gap:8px;
      flex-wrap:wrap;
      margin-top:10px;
      font-size:11px;
    }

    .provider-health-state,
    .model-health-state {
      border-radius:20px;
      padding:4px 8px;
      background:#222;
      color:var(--muted);
    }

    .provider-health-state.ok,
    .model-health-state.ok {
      color:#70d6a0;
      background:#14251c;
    }

    .provider-health-state.bad,
    .model-health-state.bad {
      color:#ff8585;
      background:#2a1717;
    }

    .provider-health-error,
    .model-health-error {
      color:#ef9999;
      font-size:10px;
      margin-top:6px;
      overflow-wrap:anywhere;
    }

    .axi-model-provider-group { margin-bottom:22px; }

    .axi-model-provider-heading {
      color:var(--soft);
      font-size:13px;
      font-weight:700;
      margin:0 0 10px;
      padding-bottom:9px;
      border-bottom:1px solid var(--border);
    }

    .axi-model-provider-cards {
      display:grid;
      gap:12px;
    }

    .axi-model-actions {
      display:flex;
      gap:8px;
      flex-wrap:wrap;
      margin-top:12px;
    }

    @media(max-width:700px) {
      .provider-form { grid-template-columns:1fr; }
      .provider-form .wide { grid-column:auto; }
    }
  `;
  document.head.appendChild(style);

  const nav = document.querySelector(".nav");
  const content = document.querySelector(".content");

  if (!nav || !content) {
    console.error("Axunor Control: не найдены элементы панели.");
    return;
  }

  const navButton = document.createElement("button");
  navButton.type = "button";
  navButton.dataset.page = "providers";
  navButton.innerHTML =
    '<span class="nav-icon">◇</span>Провайдеры';
  nav.appendChild(navButton);

  const section = document.createElement("section");
  section.className = "section";
  section.id = "page-providers";
  section.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>AI-провайдеры</h1>
        <p>Управление подключениями Axunor Cloud.</p>
      </div>
    </div>

    <div class="notice">
      API-ключи хранятся на сервере в Supabase Vault.
      Они не возвращаются в браузер после сохранения.
    </div>

    <div class="panel">
      <div class="panel-head">
        <div>
          <div class="panel-title" id="providerFormTitle">
            Добавить провайдера
          </div>
          <div class="panel-subtitle">
            Укажи параметры API-подключения.
          </div>
        </div>
      </div>

      <div class="panel-body">
        <form id="providerForm" class="provider-form">
          <div class="field">
            <label for="providerSlug">Идентификатор</label>
            <input id="providerSlug" required
              placeholder="groq" pattern="[a-z0-9_-]+">
          </div>

          <div class="field">
            <label for="providerName">Название</label>
            <input id="providerName" required
              placeholder="Groq">
          </div>

          <div class="field wide">
            <label for="providerUrl">Base URL</label>
            <input id="providerUrl" type="url" required
              placeholder="https://api.groq.com/openai/v1">
          </div>

          <div class="field wide">
            <label for="providerKey">API Key</label>
            <input id="providerKey" type="password"
              autocomplete="new-password"
              placeholder="Вставь API-ключ">
          </div>

          <div class="field">
            <label for="providerPriority">Приоритет</label>
            <input id="providerPriority" type="number"
              min="1" max="9999" value="10" required>
          </div>

          <div class="field">
            <label for="providerEnabled">Состояние</label>
            <select id="providerEnabled">
              <option value="true">Включён</option>
              <option value="false">Выключен</option>
            </select>
          </div>

          <div class="provider-actions wide">
            <button class="primary-btn" id="providerSave"
              type="submit">Сохранить провайдера</button>
            <button class="secondary-btn" id="providerCancel"
              type="button">Очистить</button>
          </div>
        </form>

        <div class="provider-hint">
          При редактировании оставь API Key пустым,
          если не нужно заменять существующий ключ.
        </div>
      </div>
    </div>

    <div class="panel" style="margin-top:18px">
      <div class="panel-head">
        <div>
          <div class="panel-title">Подключённые провайдеры</div>
          <div class="panel-subtitle">
            Состояние и параметры подключений.
          </div>
        </div>
        <button class="secondary-btn" id="providerRefresh"
          type="button">Обновить</button>
      </div>
      <div class="panel-body">
        <div id="providerList" class="provider-grid">
          <div class="loading">Загрузка...</div>
        </div>
      </div>
    </div>
  `;

  content.appendChild(section);

  let providers = [];
  let editingId = null;
  let loading = false;
  let modelRefreshTimer = null;
  let modelObserver = null;

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[c]);
  }

  function notify(message, error = false) {
    const toast = $("toast");

    if (toast) {
      toast.textContent = message;
      toast.classList.toggle("error", error);
      toast.classList.remove("hidden");

      clearTimeout(notify.timer);

      notify.timer = setTimeout(
        () => toast.classList.add("hidden"),
        4500
      );
    } else {
      alert(message);
    }
  }

  async function api(action, extra = {}) {
    const { data, error } = await supabase.functions.invoke(
      "axi-control-api",
      { body: { action, ...extra } }
    );

    if (error) {
      let message = error.message || "Ошибка запроса";

      try {
        const body = await error.context.json();
        if (body?.error) message = body.error;
      } catch (_) {}

      throw new Error(message);
    }

    if (!data || data.ok !== true) {
      throw new Error(data?.error || "Ошибка сервера");
    }

    return data;
  }

  function showProvidersPage() {
    document.querySelectorAll(".section").forEach(el => {
      el.classList.remove("active");
    });

    document.querySelectorAll(".nav button").forEach(el => {
      el.classList.remove("active");
    });

    section.classList.add("active");
    navButton.classList.add("active");

    const breadcrumb = $("breadcrumb");
    if (breadcrumb) breadcrumb.textContent = "Провайдеры";

    loadProviders();
  }

  navButton.addEventListener("click", showProvidersPage);

  async function loadProviders() {
    if (loading) return;

    loading = true;

    const list = $("providerList");
    list.innerHTML =
      '<div class="loading">Загрузка провайдеров...</div>';

    try {
      const result = await api("providers");

      providers = Array.isArray(result.providers)
        ? result.providers
        : [];

      renderProviders();

    } catch (error) {
      list.innerHTML = `
        <div class="empty">
          <strong>Не удалось загрузить провайдеров</strong>
          ${escapeHTML(error.message)}
        </div>`;

    } finally {
      loading = false;
    }
  }

  function renderProviders() {
    const list = $("providerList");

    if (!providers.length) {
      list.innerHTML = `
        <div class="empty">
          <strong>Провайдеров пока нет</strong>
          Добавь первое подключение выше.
        </div>`;
      return;
    }

    list.innerHTML = providers.map(provider => {
      const id = escapeHTML(provider.id);
      const enabled = provider.enabled === true;

      const good = provider.last_check_ok === true;
      const bad = provider.last_check_ok === false;

      const healthText = good
        ? "API отвечает"
        : bad
          ? "Ошибка проверки"
          : "Не проверен";

      const healthClass = good
        ? "ok"
        : bad
          ? "bad"
          : "";

      const timing =
        provider.last_check_at &&
        provider.last_check_ms != null
          ? `${Number(provider.last_check_ms)} мс`
          : "";

      return `
        <div class="provider-card">
          <div class="provider-top">
            <div>
              <div class="provider-name">
                ${escapeHTML(provider.name)}
              </div>

              <div class="provider-meta">
                ${escapeHTML(provider.slug)}
                · Приоритет ${escapeHTML(provider.priority)}
              </div>
            </div>

            <button type="button"
              class="provider-toggle ${enabled ? "enabled" : ""}"
              data-provider-toggle="${id}">
              ${enabled ? "Включён" : "Выключен"}
            </button>
          </div>

          <div class="provider-meta">
            ${escapeHTML(provider.base_url)}
          </div>

          <div class="provider-meta">
            API Key:
            ${provider.secret_configured
              ? "Настроен"
              : "Не настроен"}
          </div>

          <div class="provider-health">
            <span class="provider-health-state ${healthClass}">
              ${healthText}
            </span>
            ${timing ? `<span>${escapeHTML(timing)}</span>` : ""}
          </div>

          ${bad && provider.last_check_error
            ? `<div class="provider-health-error">
                ${escapeHTML(provider.last_check_error)}
              </div>`
            : ""}

          <div class="provider-actions">
            <button type="button"
              class="provider-check"
              data-provider-check="${id}">
              Проверить
            </button>

            <button type="button"
              class="secondary-btn"
              data-provider-edit="${id}">
              Изменить
            </button>

            <button type="button"
              class="provider-delete"
              data-provider-delete="${id}">
              Удалить
            </button>
          </div>
        </div>`;
    }).join("");
  }

  async function checkProvider(id, button) {
    const provider = providers.find(
      p => String(p.id) === String(id)
    );

    if (!provider) return;

    button.disabled = true;
    button.textContent = "Проверка...";

    try {
      const result = await api("provider_check", {
        id: provider.id
      });

      notify(
        `Провайдер отвечает. Найдено моделей: ${result.discovered}. ` +
        `Добавлено: ${result.added}. Уже было: ${result.existing}.`
      );

      await loadProviders();
      await refreshModels();

    } catch (error) {
      notify(
        "Проверка провайдера не пройдена: " + error.message,
        true
      );

      await loadProviders();
    } finally {
      button.disabled = false;
      button.textContent = "Проверить";
    }
  }

  function resetForm() {
    editingId = null;

    $("providerForm").reset();
    $("providerPriority").value = "10";
    $("providerEnabled").value = "true";
    $("providerSlug").disabled = false;

    $("providerFormTitle").textContent =
      "Добавить провайдера";

    $("providerSave").textContent =
      "Сохранить провайдера";

    $("providerKey").placeholder = "Вставь API-ключ";
  }

  function editProvider(id) {
    const provider = providers.find(
      p => String(p.id) === String(id)
    );

    if (!provider) return;

    editingId = provider.id;

    $("providerSlug").value = provider.slug || "";
    $("providerSlug").disabled = true;
    $("providerName").value = provider.name || "";
    $("providerUrl").value = provider.base_url || "";
    $("providerKey").value = "";

    $("providerPriority").value =
      provider.priority ?? 10;

    $("providerEnabled").value =
      String(provider.enabled === true);

    $("providerFormTitle").textContent =
      "Редактирование провайдера";

    $("providerSave").textContent =
      "Сохранить изменения";

    $("providerKey").placeholder =
      provider.secret_configured
        ? "Ключ настроен. Оставь пустым без изменений."
        : "Вставь API-ключ";

    $("providerForm").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  $("providerForm").addEventListener(
    "submit",
    async event => {
      event.preventDefault();

      const button = $("providerSave");
      button.disabled = true;

      try {
        const payload = {
          slug: $("providerSlug").value.trim(),
          name: $("providerName").value.trim(),
          base_url: $("providerUrl").value.trim()
            .replace(/\/+$/, ""),
          api_key: $("providerKey").value,
          enabled: $("providerEnabled").value === "true",
          priority: Number($("providerPriority").value)
        };

        if (
          !payload.slug ||
          !payload.name ||
          !payload.base_url
        ) {
          throw new Error("Заполни обязательные поля.");
        }

        if (!/^https:\/\//i.test(payload.base_url)) {
          throw new Error(
            "Base URL должен начинаться с https://"
          );
        }

        if (
          !Number.isInteger(payload.priority) ||
          payload.priority < 1 ||
          payload.priority > 9999
        ) {
          throw new Error("Некорректный приоритет.");
        }

        if (!editingId && !payload.api_key.trim()) {
          throw new Error(
            "Для нового провайдера нужен API Key."
          );
        }

        if (editingId) {
          await api("provider_upsert", {
            id: editingId,
            ...payload
          });
        } else {
          await api("provider_upsert", payload);
        }

        notify("Провайдер сохранён.");

        resetForm();
        await loadProviders();

      } catch (error) {
        notify(error.message, true);

      } finally {
        button.disabled = false;
      }
    }
  );

  $("providerCancel").addEventListener(
    "click",
    resetForm
  );

  $("providerRefresh").addEventListener(
    "click",
    loadProviders
  );

  $("providerList").addEventListener(
    "click",
    async event => {
      const edit = event.target.closest(
        "[data-provider-edit]"
      );

      const toggle = event.target.closest(
        "[data-provider-toggle]"
      );

      const remove = event.target.closest(
        "[data-provider-delete]"
      );

      const check = event.target.closest(
        "[data-provider-check]"
      );

      if (check) {
        await checkProvider(
          check.dataset.providerCheck,
          check
        );
        return;
      }

      if (edit) {
        editProvider(edit.dataset.providerEdit);
        return;
      }

      if (remove) {
        const id = remove.dataset.providerDelete;

        const provider = providers.find(
          p => String(p.id) === String(id)
        );

        if (!provider) return;

        if (!confirm(
          `Удалить провайдера «${provider.name}»? ` +
          "Это действие нельзя отменить."
        )) {
          return;
        }

        remove.disabled = true;

        try {
          await api("provider_delete", {
            id: provider.id
          });

          if (
            String(editingId) === String(provider.id)
          ) {
            resetForm();
          }

          notify("Провайдер удалён.");
          await loadProviders();
          await refreshModels();

        } catch (error) {
          notify(error.message, true);
          remove.disabled = false;
        }

        return;
      }

      if (toggle) {
        const id = toggle.dataset.providerToggle;

        const provider = providers.find(
          p => String(p.id) === String(id)
        );

        if (!provider) return;

        toggle.disabled = true;

        try {
          await api("provider_toggle", {
            id: provider.id,
            enabled: !provider.enabled
          });

          notify("Состояние провайдера изменено.");
          await loadProviders();

        } catch (error) {
          notify(error.message, true);
          toggle.disabled = false;
        }
      }
    }
  );

  // --------------------------------------------------
  // MODEL CHECKS AND PROVIDER GROUPING
  // --------------------------------------------------

  async function refreshModels() {
    try {
      const result = await api("models");

      if (!Array.isArray(result.models)) {
        return;
      }

      decorateModels(result.models);

    } catch (error) {
      console.error(
        "Axunor Control: model refresh failed:",
        error
      );
    }
  }

  function decorateModels(models) {
    const container = $("modelsList");

    if (!container) return;

    const cards = Array.from(
      container.querySelectorAll(
        ".model-card[data-model-index]"
      )
    );

    if (!cards.length) return;

    const modelMap = new Map(
      models.map(model => [
        String(model.model),
        model
      ])
    );

    const groups = new Map();

    cards.forEach(card => {
      const nameElement = card.querySelector(
        ".model-name"
      );

      if (!nameElement) return;

      const modelName = nameElement.textContent.trim();
      const model = modelMap.get(modelName);

      const providerName =
        model?.provider_name ||
        model?.provider_slug ||
        "Другие модели";

      if (!groups.has(providerName)) {
        groups.set(providerName, []);
      }

      groups.get(providerName).push({
        card,
        model,
        modelName
      });
    });

    const fragment = document.createDocumentFragment();

    groups.forEach((items, providerName) => {
      const group = document.createElement("section");
      group.className = "axi-model-provider-group";

      const heading = document.createElement("h2");
      heading.className = "axi-model-provider-heading";
      heading.textContent = providerName;

      const cardContainer = document.createElement("div");
      cardContainer.className = "axi-model-provider-cards";

      items.forEach(item => {
        const { card, model, modelName } = item;

        card.dataset.axiModelDecorated = "true";

        // Удаляем все старые статусы, ошибки и кнопки.
        // Это предотвращает накопление повторяющихся элементов.
        card.querySelectorAll(
          ".axi-model-health, .model-health-error, .axi-model-actions"
        ).forEach(node => node.remove());

        const good = model?.last_check_ok === true;
        const bad = model?.last_check_ok === false;

        const statusText = good
          ? "ИИ отвечает"
          : bad
            ? "Ошибка проверки"
            : "Не проверена";

        const statusClass = good
          ? "ok"
          : bad
            ? "bad"
            : "";

        const health = document.createElement("div");
        health.className =
          "model-health axi-model-health";

        const status = document.createElement("span");
        status.className =
          "model-health-state " + statusClass;
        status.textContent = statusText;

        health.appendChild(status);

        if (
          model?.last_check_at &&
          model?.last_check_ms != null
        ) {
          const timing = document.createElement("span");
          timing.className = "model-meta";
          timing.textContent =
            Number(model.last_check_ms) + " мс";

          health.appendChild(timing);
        }

        card.appendChild(health);

        if (bad && model?.last_check_error) {
          const error = document.createElement("div");
          error.className = "model-health-error";
          error.textContent = model.last_check_error;
          card.appendChild(error);
        }

        const actions = document.createElement("div");
        actions.className = "axi-model-actions";

        const checkButton = document.createElement("button");
        checkButton.type = "button";
        checkButton.className = "model-check";
        checkButton.textContent = "Проверить ИИ";
        checkButton.dataset.modelCheck = modelName;

        actions.appendChild(checkButton);

        card.appendChild(actions);
        cardContainer.appendChild(card);
      });

      group.appendChild(heading);
      group.appendChild(cardContainer);

      fragment.appendChild(group);
    });

    // Отключаем наблюдатель перед собственной перерисовкой.
    // Иначе replaceChildren вызывает новый refreshModels().
    if (modelObserver) {
      modelObserver.disconnect();
    }

    container.replaceChildren(fragment);

    // Возвращаем наблюдатель после перерисовки.
    if (modelObserver) {
      modelObserver.observe(container, {
        childList: true,
        subtree: false
      });
    }
  }

  async function checkModel(modelName, button) {
    if (!modelName) return;

    button.disabled = true;
    button.textContent = "Проверка...";

    try {
      const result = await api("model_check", {
        model: modelName
      });

      notify(
        `Модель ${modelName} ответила. ` +
        `Время: ${Number(result.latency_ms)} мс.`
      );

    } catch (error) {
      notify(
        `Модель ${modelName} не ответила: ` +
        error.message,
        true
      );

    } finally {
      await refreshModels();
      button.disabled = false;
      button.textContent = "Проверить ИИ";
    }
  }

  const modelsList = $("modelsList");

  if (modelsList) {
    modelsList.addEventListener(
      "click",
      event => {
        const button = event.target.closest(
          "[data-model-check]"
        );

        if (!button) return;

        checkModel(
          button.dataset.modelCheck,
          button
        );
      }
    );

    modelObserver = new MutationObserver(() => {
      clearTimeout(modelRefreshTimer);

      modelRefreshTimer = setTimeout(() => {
        if (
          $("page-models")?.classList.contains("active")
        ) {
          refreshModels();
        }
      }, 250);
    });

    modelObserver.observe(modelsList, {
      childList: true,
      subtree: false
    });
  }

  // Обновление статусов при открытии вкладки «Модели».
  document.querySelectorAll(".nav button").forEach(
    button => {
      if (button.dataset.page !== "models") return;

      button.addEventListener("click", () => {
        setTimeout(refreshModels, 350);
      });
    }
  );

  // Проверка состояния авторизации.
  supabase.auth.getSession().then(
    ({ data, error }) => {
      if (error) {
        console.error(
          "Axunor providers auth:",
          error
        );
        return;
      }

      if (!data.session) return;
    }
  );

  console.log(
    "Axunor Control: providers and model checks loaded."
  );
})();
