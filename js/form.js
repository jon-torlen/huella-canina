/* ==========================================================================
   form.js — Huella Canina
   Formulario de reserva: validación en vivo, resumen, localStorage y endpoint
   configurable para Formspree / EmailJS / backend propio.

   CONFIGURACIÓN DEL ENDPOINT
   --------------------------
   1) Rellena la constante FORM_ENDPOINT con tu URL, por ejemplo:
        const FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx';
   2) O define window.HUELLACANINA_FORM_ENDPOINT antes de cargar este script.
   3) O añade data-endpoint="https://..." al <form data-reserva-form>.

   Si el endpoint está vacío, el envío se simula (1,2 s) y la reserva se
   guarda igualmente en localStorage como respaldo.
   ========================================================================== */
(function () {
  'use strict';

  const FORM_ENDPOINT = window.HUELLACANINA_FORM_ENDPOINT || '';
  const STORAGE_KEY = 'huellacanina_reservas';
  const NEWSLETTER_KEY = 'huellacanina_newsletter';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COURSES = [
    { value: 'obediencia-basica', label: 'Obediencia básica — 89 €/mes' },
    { value: 'cachorros', label: 'Cachorros — 79 €/mes' },
    { value: 'correccion-conducta', label: 'Corrección de conducta — 149 €' },
    { value: 'agilidad', label: 'Agilidad y diversión — 99 €/mes' },
    { value: 'socializacion', label: 'Socialización — 59 €/mes' },
    { value: 'intensivo', label: 'Entrenamiento intensivo — 249 €' },
    { value: 'plan-basico', label: 'Plan Básico — 89 €/mes' },
    { value: 'plan-familiar', label: 'Plan Familiar — 149 €/mes' },
    { value: 'plan-premium', label: 'Plan Premium — 249 €/mes' },
    { value: 'otro', label: 'Aún no lo sé / necesito asesoramiento' }
  ];

  const todayISO = () => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  };

  const formatDate = (value) => {
    if (!value) return '—';
    const date = new Date(value + 'T12:00:00');
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const validators = {
    nombre: (value) => {
      const v = String(value).trim();
      if (v.length < 2) return 'Escribe tu nombre completo.';
      if (!/^[a-zA-ZÀ-ÿñÑ' .-]{2,60}$/.test(v)) return 'El nombre solo puede contener letras y espacios.';
      return '';
    },
    email: (value) => {
      const v = String(value).trim();
      if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(v)) return 'Introduce un email válido.';
      return '';
    },
    telefono: (value) => {
      const v = String(value).trim();
      const digits = v.replace(/\D/g, '');
      if (!/^[+]?[\d\s().-]{9,20}$/.test(v) || digits.length < 9 || digits.length > 15) {
        return 'Introduce un teléfono válido (mínimo 9 dígitos).';
      }
      return '';
    },
    perro_nombre: (value) => {
      const v = String(value).trim();
      return v.length >= 2 ? '' : 'Indica el nombre de tu perro.';
    },
    perro_raza: (value) => {
      const v = String(value).trim();
      return v.length >= 2 ? '' : 'Indica la raza o escribe “mestizo”.';
    },
    perro_edad: (value) => {
      const v = String(value).trim();
      if (!v) return '';
      return v.length <= 20 ? '' : 'Indica una edad aproximada (máx. 20 caracteres).';
    },
    curso: (value) => (String(value).trim() ? '' : 'Elige un programa o “Aún no lo sé”.'),
    fecha: (value) => {
      const v = String(value).trim();
      if (!v) return 'Elige una fecha preferida.';
      if (v < todayISO()) return 'La fecha no puede ser anterior a hoy.';
      return '';
    },
    mensaje: (value) => (String(value).length <= 500 ? '' : 'El mensaje no puede superar los 500 caracteres.'),
    privacidad: (_value, field) => (field.checked ? '' : 'Debes aceptar la política de privacidad.')
  };

  /* ------------------------------------------------------------------
     Poblar selects de cursos y preseleccionar por ?curso=slug
  ------------------------------------------------------------------ */
  function populateCourses(form) {
    const selects = form.querySelectorAll('select[data-courses]');
    const param = new URLSearchParams(window.location.search).get('curso');
    selects.forEach((select) => {
      const previous = select.value;
      const options = ['<option value="">Selecciona un programa</option>']
        .concat(COURSES.map((course) => '<option value="' + course.value + '">' + course.label + '</option>'))
        .join('');
      select.innerHTML = options;
      const wanted = previous || param;
      if (wanted && Array.from(select.options).some((option) => option.value === wanted)) {
        select.value = wanted;
      }
    });
  }

  /* ------------------------------------------------------------------
     Errores de campo
  ------------------------------------------------------------------ */
  function setFieldError(form, control, message) {
    const name = control.name;
    const wrapper = control.closest('.form-field');
    const error = form.querySelector('[data-error-for="' + name + '"]');
    if (error) error.textContent = message;
    if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
    if (message) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
  }

  function validateField(form, control) {
    const validator = validators[control.name];
    if (!validator) return true;
    const value = control.type === 'checkbox' ? control.checked : control.value;
    const message = validator(value, control);
    setFieldError(form, control, message);
    return !message;
  }

  /* ------------------------------------------------------------------
     Guardado local
  ------------------------------------------------------------------ */
  function saveRecord(record) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const safeList = Array.isArray(list) ? list : [];
      safeList.unshift(record);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeList.slice(0, 50)));
    } catch (error) {
      /* localStorage bloqueado: no interrumpimos la confirmación visual. */
    }
  }

  function saveNewsletterEmail(email) {
    try {
      const raw = localStorage.getItem(NEWSLETTER_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const safeList = Array.isArray(list) ? list : [];
      if (!safeList.some((item) => item.email === email)) {
        safeList.unshift({ email: email, fecha: new Date().toISOString() });
        localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(safeList.slice(0, 50)));
      }
    } catch (error) {
      /* Sin acción. */
    }
  }

  /* ------------------------------------------------------------------
     Envío (real o simulado)
  ------------------------------------------------------------------ */
  async function sendPayload(endpoint, payload) {
    if (!endpoint) {
      await new Promise((resolve) => window.setTimeout(resolve, 1200));
      return { simulated: true };
    }
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return { simulated: false };
    } finally {
      window.clearTimeout(timeout);
    }
  }

  /* ------------------------------------------------------------------
     Inicializar cada formulario
  ------------------------------------------------------------------ */
  function initForm(form) {
    populateCourses(form);

    const controls = Array.from(form.querySelectorAll('[name]')).filter(
      (control) => control.tagName !== 'BUTTON'
    );
    const submitButton = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[data-form-status]');
    const fields = form.querySelector('[data-form-fields]');
    const success = form.querySelector('[data-form-success]');
    const resetButton = form.querySelector('[data-form-reset]');
    const message = form.querySelector('[name="mensaje"]');
    const counter = form.querySelector('[data-char-count]');
    const touched = new Set();
    let sending = false;

    const dateInputs = form.querySelectorAll('input[type="date"]');
    dateInputs.forEach((input) => {
      input.min = todayISO();
    });

    const updateCounter = () => {
      if (message && counter) counter.textContent = message.value.length + '/500';
    };
    if (message) {
      updateCounter();
      message.addEventListener('input', updateCounter);
    }

    controls.forEach((control) => {
      control.addEventListener('blur', () => {
        touched.add(control.name);
        validateField(form, control);
      });
      control.addEventListener('input', () => {
        if (touched.has(control.name) || control.getAttribute('aria-invalid') === 'true') {
          validateField(form, control);
        }
      });
      control.addEventListener('change', () => {
        touched.add(control.name);
        validateField(form, control);
      });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (sending) return;

      controls.forEach((control) => touched.add(control.name));
      const results = controls.map((control) => ({ control, valid: validateField(form, control) }));
      const firstInvalid = results.find((result) => !result.valid);
      if (firstInvalid) {
        if (status) {
          status.className = 'form-status is-error';
          status.textContent = 'Revisa los campos marcados para poder enviar la reserva.';
        }
        firstInvalid.control.focus({ preventScroll: false });
        return;
      }

      sending = true;
      if (status) {
        status.className = 'form-status is-sending';
        status.textContent = 'Enviando tu solicitud…';
      }
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute('aria-busy', 'true');
      }

      const data = new FormData(form);
      const selectedCourse = form.querySelector('[name="curso"]');
      const courseLabel =
        selectedCourse && selectedCourse.selectedIndex >= 0
          ? selectedCourse.options[selectedCourse.selectedIndex].textContent
          : '';
      const payload = {
        nombre: String(data.get('nombre') || '').trim(),
        email: String(data.get('email') || '').trim(),
        telefono: String(data.get('telefono') || '').trim(),
        perro_nombre: String(data.get('perro_nombre') || '').trim(),
        perro_raza: String(data.get('perro_raza') || '').trim(),
        perro_edad: String(data.get('perro_edad') || '').trim(),
        curso: String(data.get('curso') || ''),
        curso_label: courseLabel,
        fecha: String(data.get('fecha') || ''),
        mensaje: String(data.get('mensaje') || '').trim(),
        privacidad: data.get('privacidad') === 'on',
        origen: window.location.href,
        creado: new Date().toISOString()
      };

      const endpoint = form.dataset.endpoint || FORM_ENDPOINT;

      try {
        await sendPayload(endpoint, payload);
      } catch (error) {
        sending = false;
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.removeAttribute('aria-busy');
        }
        if (status) {
          status.className = 'form-status is-error';
          status.textContent = 'No hemos podido enviar la solicitud. Revisa tu conexión o llámanos al +34 910 234 567.';
        }
        return;
      }

      const record = Object.assign(
        { id: 'HC-' + Date.now().toString(36).toUpperCase() },
        payload
      );
      saveRecord(record);
      saveNewsletterEmail(payload.email);

      if (success) {
        const nameEl = success.querySelector('[data-success-name]');
        const emailEl = success.querySelector('[data-success-email]');
        const courseEl = success.querySelector('[data-success-course]');
        const dateEl = success.querySelector('[data-success-date]');
        const dogEl = success.querySelector('[data-success-dog]');
        const phoneEl = success.querySelector('[data-success-phone]');

        if (nameEl) nameEl.textContent = payload.nombre;
        if (emailEl) emailEl.textContent = payload.email;
        if (courseEl) courseEl.textContent = courseLabel || payload.curso;
        if (dateEl) dateEl.textContent = formatDate(payload.fecha);
        if (dogEl) {
          dogEl.textContent =
            payload.perro_nombre +
            ' · ' +
            payload.perro_raza +
            (payload.perro_edad ? ' · ' + payload.perro_edad : '');
        }
        if (phoneEl) phoneEl.textContent = payload.telefono;

        if (fields) fields.hidden = true;
        success.hidden = false;
        const heading = success.querySelector('h3');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
        if (status) {
          status.className = 'form-status';
          status.textContent = '';
        }
        success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }

      sending = false;
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
      }
    });

    if (resetButton) {
      resetButton.addEventListener('click', () => {
        form.reset();
        touched.clear();
        controls.forEach((control) => {
          setFieldError(form, control, '');
          if (control.type === 'checkbox') control.checked = false;
        });
        if (fields) fields.hidden = false;
        if (success) success.hidden = true;
        if (status) {
          status.className = 'form-status';
          status.textContent = '';
        }
        if (message) updateCounter();
        dateInputs.forEach((input) => {
          input.min = todayISO();
        });
        const first = form.querySelector('input, select, textarea');
        if (first) first.focus();
      });
    }
  }

  const forms = Array.from(document.querySelectorAll('[data-reserva-form]'));
  forms.forEach(initForm);
})();
