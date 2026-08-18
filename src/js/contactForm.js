const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyqUEbNpUerMM4AixD1R25lVhAqHiPwckLkfCcFMfDhe271zRnDVFuhrSeKogy2sJqO/exec';

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = form.querySelector('.form-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const contact = form.contact.value.trim();
    if (!contact) {
      setStatus(statusEl, 'error', 'Укажите контакт для связи.');
      form.contact.focus();
      return;
    }

    submitBtn.disabled = true;
    setStatus(statusEl, '', 'Отправляем…');

    try {
      await fetch(FORM_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          contact,
          message: form.message.value.trim(),
        }),
      });
      setStatus(statusEl, 'success', 'Спасибо! Мы свяжемся с вами в ближайшее время.');
      form.reset();
    } catch (err) {
      setStatus(statusEl, 'error', 'Не удалось отправить заявку. Попробуйте ещё раз или напишите на info@aero.ru.');
    } finally {
      submitBtn.disabled = false;
    }
  });
}

function setStatus(el, kind, text) {
  el.textContent = text;
  el.classList.remove('error', 'success');
  if (kind) el.classList.add(kind);
}
