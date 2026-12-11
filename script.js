(() => {
  'use strict';

  const inputArea = document.getElementById('input-area');
  const outputArea = document.getElementById('output-area');
  const boldBtn = document.getElementById('bold-btn');
  const copyBtn = document.getElementById('copy-btn');
  const clearBtn = document.getElementById('clear-btn');
  const inputCount = document.getElementById('input-count');
  const outputCount = document.getElementById('output-count');
  const copyStatus = document.getElementById('copy-status');
  const bubble = document.getElementById('bubble');
  const bubbleText = document.getElementById('bubble-text');
  const bubbleTime = document.getElementById('bubble-time');
  const inputExpandBtn = document.getElementById('input-expand-btn');
  const outputExpandBtn = document.getElementById('output-expand-btn');
  const previewExpandBtn = document.getElementById('preview-expand-btn');
  const wallpaper = document.getElementById('wallpaper');
  const sampleBtn = document.getElementById('sample-btn');
  const toast = document.getElementById('toast');
  const stepEls = document.querySelectorAll('#steps .step');

  const OUTPUT_HINT = 'Select text, then tap B to bold it';

  const SAMPLE_TEXT = `Sir, **Micro Project Feedback**
Project: **Resilient Claims Summariser**

**1. Overall Observation**
The project provides a useful starting point, and the structure is clean. A few areas like **error handling** and **test coverage** need attention before the next review. Keep up the good work! 🎉`;

  /**
   * Strips ATX heading markers (# through ######) and promotes the heading
   * text to bold instead, since WhatsApp has no heading levels of its own.
   * Requires a space after the hashes (true ATX syntax) so "#1 priority" or
   * "C# programming" are never mistaken for headings. Any asterisks already
   * inside the heading text are stripped first so wrapping it in ** can't
   * produce nested/mismatched markers.
   */
  function convertHeadingsToBold(text) {
    return text.replace(/^#{1,6}[ \t]+(.+?)[ \t]*#*$/gm, (match, headingText) => {
      return '**' + headingText.replace(/\*+/g, '') + '**';
    });
  }

  /**
   * Converts ChatGPT-style Markdown bold (**text**) into WhatsApp-style
   * bold (*text*).
   *
   * Only matched, same-line pairs are converted: "." deliberately does not
   * match newlines here, so a lone/unmatched "**" can never swallow the
   * rest of the message looking for a closing pair across paragraphs, and
   * it is left untouched exactly as the source wrote it.
   */
  function convertMarkdownBoldToWhatsApp(text) {
    const withHeadingsBolded = convertHeadingsToBold(text);
    return withHeadingsBolded.replace(/\*\*(.+?)\*\*/g, '*$1*');
  }

  function formatCharCount(count) {
    return `${count} character${count === 1 ? '' : 's'}`;
  }

  function updateInputCount() {
    inputCount.textContent = formatCharCount(inputArea.value.length);
  }

  function updateOutputCount() {
    outputCount.textContent = formatCharCount(outputArea.value.length);
  }

  const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
  }

  /**
   * Renders the plain WhatsApp text (single-asterisk markers) as real
   * bold HTML for the chat bubble preview. Markers are only paired within
   * a single line, matching the same "never guess across lines" rule as
   * the Markdown converter, so a stray single asterisk never gets bolded.
   */
  function renderBubbleHtml(text) {
    const escaped = escapeHtml(text);
    const withBold = escaped.replace(/\*(.+?)\*/g, '<strong>$1</strong>');
    return withBold.replace(/\n/g, '<br>');
  }

  function formatTimeNow() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const suffix = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${suffix}`;
  }

  function updatePreview() {
    const text = outputArea.value;
    const hasContent = text.trim().length > 0;

    bubble.classList.toggle('bubble--empty', !hasContent);
    bubbleTime.hidden = !hasContent;

    if (hasContent) {
      bubbleText.innerHTML = renderBubbleHtml(text);
      bubbleTime.textContent = formatTimeNow();
    } else {
      bubbleText.textContent = 'Your formatted message will appear here.';
    }
  }

  function setStep(n) {
    stepEls.forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.step) <= n);
    });
  }

  function syncOutputFromInput() {
    outputArea.value = convertMarkdownBoldToWhatsApp(inputArea.value);
    updateInputCount();
    updateOutputCount();
    updatePreview();
    setStep(inputArea.value.trim() ? 2 : 1);
  }

  /**
   * Wraps (or unwraps) the current selection in a textarea with single
   * WhatsApp bold asterisks. Toggles off instead of doubling up if the
   * selection is already bold, so pressing Bold twice never produces
   * duplicate asterisks.
   */
  function toggleBold(textarea) {
    const value = textarea.value;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start === end) {
      // Nothing selected: drop an empty bold pair at the cursor so the
      // user can type the bold word between the markers.
      const newValue = value.slice(0, start) + '**' + value.slice(start);
      textarea.value = newValue;
      textarea.selectionStart = textarea.selectionEnd = start + 1;
      textarea.focus();
      afterManualEdit(textarea);
      return;
    }

    const selected = value.slice(start, end);
    const charBefore = value.charAt(start - 1);
    const charAfter = value.charAt(end);

    let newValue;
    let newStart;
    let newEnd;

    if (charBefore === '*' && charAfter === '*') {
      // The selection sits inside an existing *bold* pair -> unbold it.
      newValue = value.slice(0, start - 1) + selected + value.slice(end + 1);
      newStart = start - 1;
      newEnd = end - 1;
    } else if (
      selected.length >= 2 &&
      selected.startsWith('*') &&
      selected.endsWith('*')
    ) {
      // The selection itself includes the surrounding markers -> unbold it.
      const inner = selected.slice(1, -1);
      newValue = value.slice(0, start) + inner + value.slice(end);
      newStart = start;
      newEnd = start + inner.length;
    } else {
      // Not bold yet -> wrap with exactly one asterisk on each side.
      newValue = value.slice(0, start) + '*' + selected + '*' + value.slice(end);
      newStart = start + 1;
      newEnd = end + 1;
    }

    textarea.value = newValue;
    textarea.selectionStart = newStart;
    textarea.selectionEnd = newEnd;
    textarea.focus();
    afterManualEdit(textarea);
  }

  function afterManualEdit(textarea) {
    if (textarea === inputArea) {
      syncOutputFromInput();
    } else {
      updateOutputCount();
      updatePreview();
    }
  }

  function isBoldShortcut(event) {
    const key = event.key.toLowerCase();
    return (event.ctrlKey || event.metaKey) && key === 'b';
  }

  async function copyOutput() {
    const text = outputArea.value;

    if (!text.trim()) {
      showToast('Nothing to copy yet.');
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      onCopySuccess();
    } catch (err) {
      // Fallback for browsers/contexts without the async Clipboard API.
      const previousStart = outputArea.selectionStart;
      const previousEnd = outputArea.selectionEnd;
      outputArea.focus();
      outputArea.select();
      const succeeded = document.execCommand('copy');
      outputArea.selectionStart = previousStart;
      outputArea.selectionEnd = previousEnd;
      if (succeeded) {
        onCopySuccess();
      } else {
        showCopyStatus('Copy failed — select and copy manually.');
        showToast('Copy failed — select and copy manually.');
      }
    }
  }

  function onCopySuccess() {
    showCopyStatus('Copied!');
    showToast('Copied. Paste it into WhatsApp.');
    setStep(3);

    copyBtn.textContent = 'Copied ✓';
    copyBtn.classList.add('is-done');
    clearTimeout(copyButtonTimer);
    copyButtonTimer = setTimeout(() => {
      copyBtn.textContent = 'Copy for WhatsApp';
      copyBtn.classList.remove('is-done');
    }, 1800);
  }

  let copyButtonTimer = null;
  let copyStatusTimer = null;

  function showCopyStatus(message) {
    copyStatus.textContent = message;
    copyStatus.classList.add('visible');
    clearTimeout(copyStatusTimer);
    copyStatusTimer = setTimeout(() => {
      copyStatus.textContent = OUTPUT_HINT;
      copyStatus.classList.remove('visible');
    }, 2000);
  }

  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function toggleExpand(target, button, expandedClass, noun) {
    const expanded = target.classList.toggle(expandedClass);
    const icon = button.querySelector('[aria-hidden="true"]');
    const label = button.querySelector('.sr-only');
    icon.textContent = expanded ? '⤡' : '⤢';
    label.textContent = expanded ? 'Shrink' : 'Enlarge';
    button.title = (expanded ? 'Shrink ' : 'Enlarge ') + noun;
    button.setAttribute('aria-expanded', String(expanded));
  }

  function clearAll() {
    inputArea.value = '';
    outputArea.value = '';
    updateInputCount();
    updateOutputCount();
    updatePreview();
    setStep(1);

    clearTimeout(copyStatusTimer);
    copyStatus.textContent = OUTPUT_HINT;
    copyStatus.classList.remove('visible');

    clearTimeout(copyButtonTimer);
    copyBtn.textContent = 'Copy for WhatsApp';
    copyBtn.classList.remove('is-done');

    inputArea.focus();
  }

  inputArea.addEventListener('input', syncOutputFromInput);

  outputArea.addEventListener('input', () => {
    updateOutputCount();
    updatePreview();
  });

  inputArea.addEventListener('keydown', (event) => {
    if (isBoldShortcut(event)) {
      event.preventDefault();
      toggleBold(inputArea);
    }
  });

  outputArea.addEventListener('keydown', (event) => {
    if (isBoldShortcut(event)) {
      event.preventDefault();
      toggleBold(outputArea);
    }
  });

  boldBtn.addEventListener('click', () => {
    toggleBold(outputArea);
  });

  copyBtn.addEventListener('click', copyOutput);

  clearBtn.addEventListener('click', clearAll);

  inputExpandBtn.addEventListener('click', () => toggleExpand(inputArea, inputExpandBtn, 'field--expanded', 'the editor'));
  outputExpandBtn.addEventListener('click', () => toggleExpand(outputArea, outputExpandBtn, 'field--expanded', 'the editor'));
  previewExpandBtn.addEventListener('click', () => toggleExpand(wallpaper, previewExpandBtn, 'wallpaper--expanded', 'the preview'));

  sampleBtn.addEventListener('click', () => {
    inputArea.value = SAMPLE_TEXT;
    syncOutputFromInput();
    inputArea.focus();
  });

  // Initialize counts, preview, and step indicator on load.
  updateInputCount();
  updateOutputCount();
  updatePreview();
  setStep(1);
})();
