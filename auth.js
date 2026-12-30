// GiveWave sign up, log in and pledge tracking.
// Load after the main script in index.html, which defines db, $, modal and campaigns.
const form = $('authForm');
const submit = form.querySelector('button');
const nameBox = $('email').cloneNode();
Object.assign(nameBox, { id: 'fullName', type: 'text', placeholder: 'Your name', required: false });
nameBox.setAttribute('aria-label', 'Your name');
nameBox.hidden = true;
$('email').before(nameBox);

const toggle = document.createElement('button');
toggle.type = 'button';
toggle.className = 'btn btn-link';
form.append(toggle);
form.querySelector('small')?.remove();

let signingUp = false;
function setMode(value) {
  signingUp = value;
  nameBox.hidden = !value;
  nameBox.required = value;
  submit.textContent = value ? 'Create account' : 'Log in';
  toggle.textContent = value ? 'Have an account? Log in' : "Don't have an account? Sign up";
}
toggle.onclick = () => setMode(!signingUp);
setMode(false);

form.onsubmit = async e => {
  e.preventDefault();
  const email = $('email').value, password = $('password').value;
  const { data, error } = signingUp
    ? await db.auth.signUp({ email, password, options: {
        data: { full_name: nameBox.value.trim() },
        emailRedirectTo: location.href.split('#')[0] } })
    : await db.auth.signInWithPassword({ email, password });
  if (error) return alert(error.message);
  form.reset();
  modal('authModal').hide();
  if (!data.session) return alert('Check your email to confirm your account.');
  const name = data.user.user_metadata.full_name || data.user.email;
  alert((signingUp ? 'Welcome, ' : 'Welcome back, ') + name + '!');
  setMode(false);
};

// Replaces the demo donate action for logged-in users
$('list').addEventListener('click', async e => {
  if (!e.target.closest('.campaign button') || !user) return;
  e.stopPropagation();
  const card = e.target.closest('#list > div');
  const campaign = campaigns[[...$('list').children].indexOf(card)];
  const { error } = await db.from('donations')
    .insert({ campaign_id: campaign.id, amount: 5000 });
  alert(error ? error.message : 'Pledge recorded. No money has been taken.');
}, true);
