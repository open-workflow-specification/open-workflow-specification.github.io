const STORAGE_KEY = "sdk-language";
const QUERY_PARAM = "lang";

const getStoredLanguage = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const storeLanguage = (language: string): void => {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // storage unavailable (private mode, blocked site data): the URL still carries the choice
  }
};

/**
 * Shows the given language in every SDK tab group and language selector on the page.
 * Groups that do not offer the language keep their current tab.
 */
const applyLanguage = (language: string): void => {
  document.querySelectorAll<HTMLElement>("[data-sdk-tabs]").forEach((group) => {
    if (!group.querySelector(`[data-lang="${language}"]`)) {
      return;
    }
    group.querySelectorAll<HTMLElement>("[data-lang]").forEach((element) => {
      const active = element.dataset.lang === language;
      if (element.getAttribute("role") === "tab") {
        element.classList.toggle("tab-active", active);
        element.setAttribute("aria-selected", String(active));
      } else {
        element.hidden = !active;
      }
    });
  });
  document.querySelectorAll<HTMLSelectElement>("[data-sdk-language-selector]").forEach((select) => {
    if ([...select.options].some((option) => option.value === language)) {
      select.value = language;
    }
  });
};

export const setLanguage = (language: string): void => {
  applyLanguage(language);
  storeLanguage(language);
  const url = new URL(window.location.href);
  url.searchParams.set(QUERY_PARAM, language);
  history.replaceState(history.state, "", url);
};

/**
 * Applies the language from `?lang=`, then from storage, and wires tab and selector changes.
 */
export const initializeLanguage = (): void => {
  const fromUrl = new URL(window.location.href).searchParams.get(QUERY_PARAM);
  const initial = fromUrl ?? getStoredLanguage();
  if (initial) {
    applyLanguage(initial);
    if (fromUrl) {
      storeLanguage(fromUrl);
    }
  }
  document.querySelectorAll<HTMLElement>("[data-sdk-tabs] [role=tab]").forEach((tab) => {
    tab.addEventListener("click", () => setLanguage(tab.dataset.lang!));
  });
  document.querySelectorAll<HTMLSelectElement>("[data-sdk-language-selector]").forEach((select) => {
    select.addEventListener("change", () => setLanguage(select.value));
  });
};
