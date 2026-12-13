const STORAGE_KEY = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const { email, message } = form.elements;
const formData = { email: '', message: '' };

const savedState = localStorage.getItem(STORAGE_KEY);

if (savedState !== null) {
  try {
    const state = JSON.parse(savedState);
    formData.email = typeof state?.email === 'string' ? state.email.trim() : '';
    formData.message =
      typeof state?.message === 'string' ? state.message.trim() : '';
    email.value = formData.email;
    message.value = formData.message;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (Object.hasOwn(formData, name)) {
    formData[name] = value.trim();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formData });
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  formData.email = '';
  formData.message = '';
});
