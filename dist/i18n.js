(() => {
  const languages = {'pt-BR':'pt-BR',en:'en',es:'es',fr:'fr',de:'de',it:'it'};
  const language = window.CONTINUE_LANGUAGE || 'pt-BR';
  const source = window.CONTINUE_DICTIONARY || {};
  const dictionary = Array.isArray(source) ? Object.fromEntries((window.CONTINUE_LOCALE_KEYS || []).flatMap((key,i) => typeof source[i] === 'string' ? [[key,source[i]]] : [])) : source;
  const index = ['en','es','fr','de','it'].indexOf(language);
  const text = value => {
    if (typeof value !== 'string' || index < 0) return value;
    const translated = window.CONTINUE_REVIEWED?.[value]?.[index] ?? (Object.hasOwn(dictionary,value) ? dictionary[value] : value);
    return translated.replace(/▁/g, ' ').trim();
  };
  function localize(root) {
    if (language === 'pt-BR') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.closest('script,style,code,kbd,option,svg')) continue;
      const original = node.data;
      const trimmed = original.trim();
      if (trimmed) node.data = original.replace(trimmed, () => text(trimmed));
    }
    for (const el of root.querySelectorAll('[aria-label],[placeholder],[title]')) {
      for (const attr of ['aria-label','placeholder','title']) {
        if (el.hasAttribute(attr)) el.setAttribute(attr, text(el.getAttribute(attr)));
      }
    }
  }
  function initialize() {
    document.documentElement.lang = language;
    localize(document.body);
    for (const picker of document.querySelectorAll('[data-language-picker]')) {
      picker.value = language;
      picker.addEventListener('change', () => {
        const next = picker.value;
        if (!Object.hasOwn(languages, next)) return;
        try { localStorage.setItem('continue-docs-language', next); } catch {}
        const url = new URL(location.href);
        url.searchParams.set('lang', next);
        location.href = url.href;
      });
    }
  }
  window.CONTINUE_I18N = {language,text,localize,initialize};
})();
