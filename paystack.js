// Paystack checkout for every campaign. Use your TEST PUBLIC key only.
const PAYSTACK_KEY = 'pk_test_c94837e063c4e89d46c8c94a79a3ef0a7a766602';

// Runs before the older demo and pledge click handlers, and replaces them
document.addEventListener('click', e => {
  const button = e.target.closest('#list .campaign button');
  if (!button) return;
  e.stopPropagation();
  if (!user) return showAuth();

  const card = button.closest('#list > div');
  const campaign = campaigns[[...$('list').children].indexOf(card)];
  const input = prompt('How much would you like to give to ' + campaign.title + '? (₦)', '5000');
  if (input === null) return;
  const amount = Number(input.replace(/,/g, ''));
  if (!Number.isFinite(amount) || amount < 100) return alert('Enter an amount of at least ₦100.');

  new PaystackPop().newTransaction({
    key: PAYSTACK_KEY,
    email: user,
    amount: Math.round(amount * 100), // Paystack expects kobo
    metadata: { campaign_id: campaign.id, campaign_title: campaign.title },
    onSuccess: t => alert('Test payment complete. Reference: ' + t.reference),
    onCancel: () => alert('Payment cancelled.'),
    onError: err => alert(err.message)
  });
}, true);
