const STORAGE_KEY = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const { email, message } = form.elements;
const formState = { email: '', message: '' };

const savedState = localStorage.getItem(STORAGE_KEY);

if (savedState !== null) {
  try {
    const state = JSON.parse(savedState);
    formState.email =
      typeof state?.email === 'string' ? state.email.trim() : '';
    formState.message =
      typeof state?.message === 'string' ? state.message.trim() : '';
    email.value = formState.email;
    message.value = formState.message;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (Object.hasOwn(formState, name)) {
    formState[name] = value.trim();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  formState.email = '';
  formState.message = '';
});
