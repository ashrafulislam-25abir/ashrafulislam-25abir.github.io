/**
 * Contact System & Clipboard Utility: js/contact.js
 * Validates the contact form, constructs mailto links,
 * and handles "Copy Email" with a toast notification.
 */

(function () {
  const EMAIL_TARGET = 'ashrafulislam.personal.info@gmail.com';
  const toastContainer = document.getElementById('toast-container');

  /**
   * Universal Toast Notification Display
   */
  function showToast(message, iconClass = 'fa-solid fa-circle-check', duration = 3500) {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i> <span>${message}</span>`;
    
    toastContainer.appendChild(toast);

    // Trigger reflow to animate
    requestAnimationFrame(function () {
      toast.classList.add('show');
    });

    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  }

  /**
   * 1. Copy Email to Clipboard
   */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL_TARGET)
          .then(function () {
            showToast('Email address copied to clipboard!');
          })
          .catch(function () {
            fallbackCopy(EMAIL_TARGET);
          });
      } else {
        fallbackCopy(EMAIL_TARGET);
      }
    });

    function fallbackCopy(text) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('Email address copied to clipboard!');
      } catch (err) {
        showToast('Unable to copy automatically.', 'fa-solid fa-triangle-exclamation');
      }
      document.body.removeChild(textarea);
    }
  }

  /**
   * 2. Contact Form Inline Validation & Mailto Action
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');

    function setError(input, errorEl, msg) {
      input.classList.add('error');
      errorEl.textContent = msg;
      errorEl.classList.add('visible');
    }

    function clearError(input, errorEl) {
      input.classList.remove('error');
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }

    // Clear error on input
    [
      { input: nameInput, error: nameError },
      { input: emailInput, error: emailError },
      { input: subjectInput, error: subjectError },
      { input: messageInput, error: messageError }
    ].forEach(function (pair) {
      if (pair.input && pair.error) {
        pair.input.addEventListener('input', function () {
          clearError(pair.input, pair.error);
        });
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      // Validate Name
      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!nameVal || nameVal.length < 2) {
        setError(nameInput, nameError, 'Please enter your name (at least 2 characters).');
        isValid = false;
      } else {
        clearError(nameInput, nameError);
      }

      // Validate Email
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailPattern.test(emailVal)) {
        setError(emailInput, emailError, 'Please provide a valid email address.');
        isValid = false;
      } else {
        clearError(emailInput, emailError);
      }

      // Validate Subject
      const subjectVal = subjectInput ? subjectInput.value.trim() : '';
      if (!subjectVal || subjectVal.length < 3) {
        setError(subjectInput, subjectError, 'Please provide a descriptive subject line.');
        isValid = false;
      } else {
        clearError(subjectInput, subjectError);
      }

      // Validate Message
      const messageVal = messageInput ? messageInput.value.trim() : '';
      if (!messageVal || messageVal.length < 10) {
        setError(messageInput, messageError, 'Please enter a message with at least 10 characters.');
        isValid = false;
      } else {
        clearError(messageInput, messageError);
      }

      if (!isValid) return;

      // Prepare mailto payload
      const encodedSubject = encodeURIComponent(`[Portfolio Inquiry] ${subjectVal}`);
      const bodyContent = `Hello Md. Ashraful Islam,\n\n${messageVal}\n\n---\nSender: ${nameVal}\nEmail: ${emailVal}`;
      const encodedBody = encodeURIComponent(bodyContent);

      const mailtoUrl = `mailto:${EMAIL_TARGET}?subject=${encodedSubject}&body=${encodedBody}`;

      showToast('Opening your email client...', 'fa-solid fa-paper-plane');
      
      // Launch mailto
      setTimeout(function () {
        window.location.href = mailtoUrl;
      }, 350);

      form.reset();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initCopyEmail();
      initContactForm();
    });
  } else {
    initCopyEmail();
    initContactForm();
  }

  // Expose toast method globally
  window.showToastNotification = showToast;
})();
