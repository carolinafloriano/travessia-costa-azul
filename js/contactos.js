/* ===== CONTACT FORM VALIDATION ===== */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const successBox = document.getElementById('formSuccess');

  const rules = {
    name: {
      validate: (v) => v.trim().length >= 3,
      message:  'Por favor, introduza o seu nome completo (mínimo 3 caracteres).',
    },
    email: {
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message:  'Por favor, introduza um endereço de e-mail válido.',
    },
    subject: {
      validate: (v) => v.trim().length >= 5,
      message:  'Por favor, indique um assunto (mínimo 5 caracteres).',
    },
    message: {
      validate: (v) => v.trim().length >= 20,
      message:  'A mensagem deve ter pelo menos 20 caracteres.',
    },
    privacy: {
      validate: (v) => v === 'true',
      message:  'Deve aceitar a Política de Privacidade para continuar.',
    },
  };

  function getField(name) {
    return form.elements[name];
  }

  function showError(name, msg) {
    const el = getField(name);
    if (!el) return;
    const wrap = el.closest('.form-group') ?? el.parentElement;
    if (el.type === 'checkbox') {
      el.classList.add('is-error');
    } else {
      el.classList.add('is-error');
      el.classList.remove('is-valid');
    }
    const errEl = wrap?.querySelector('.form-error');
    if (errEl) { errEl.textContent = msg; errEl.classList.add('visible'); }
  }

  function clearError(name) {
    const el = getField(name);
    if (!el) return;
    const wrap = el.closest('.form-group') ?? el.parentElement;
    el.classList.remove('is-error');
    if (el.type !== 'checkbox') el.classList.add('is-valid');
    const errEl = wrap?.querySelector('.form-error');
    if (errEl) errEl.classList.remove('visible');
  }

  /* Live validation on blur */
  Object.keys(rules).forEach((name) => {
    const el = getField(name);
    if (!el) return;
    const event = el.type === 'checkbox' ? 'change' : 'blur';
    el.addEventListener(event, () => {
      const val = el.type === 'checkbox' ? String(el.checked) : el.value;
      if (!rules[name].validate(val)) {
        showError(name, rules[name].message);
      } else {
        clearError(name);
      }
    });
    /* Clear error on input */
    if (el.type !== 'checkbox') {
      el.addEventListener('input', () => {
        if (el.classList.contains('is-error')) {
          const val = el.value;
          if (rules[name].validate(val)) clearError(name);
        }
      });
    }
  });

  /* Submit */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(rules).forEach((name) => {
      const el = getField(name);
      if (!el) return;
      const val = el.type === 'checkbox' ? String(el.checked) : el.value;
      if (!rules[name].validate(val)) {
        showError(name, rules[name].message);
        valid = false;
      } else {
        clearError(name);
      }
    });

    if (!valid) {
      /* Focus first error */
      const firstErr = form.querySelector('.is-error');
      firstErr?.focus();
      return;
    }

    /* Simulate async submission */
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'A enviar…';

    setTimeout(() => {
      form.style.display = 'none';
      if (successBox) successBox.classList.add('visible');
    }, 900);
  });
})();
