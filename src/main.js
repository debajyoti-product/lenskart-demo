import './style.css';

const answers = {
  fit: ['Will this frame fit me?', 'Yes — the selected M (139 mm) size is marked as a perfect fit from your face scan. Your recommended fit is 133 mm.'],
  size: ['Which size should I choose?', 'Your face scan recommends a 133 mm fit. This frame is currently selected in M (139 mm); you can compare S 133 mm, L 139 mm, and XL 144 mm in the fit section.'],
  delivery: ['How soon can I get it?', 'Order within 8h 19mins for doorstep delivery by Dec 10, Thursday. GOLD members see a next-day delivery option.'],
  try: ['Can I try it before I buy?', 'Absolutely. Try at Home includes a free eye test, or you can visit the Dhakuria store 0.9 km away to try it in person.'],
  price: ['What is included for ₹1200?', '₹1200 covers the frame and Free BLU Screen lenses. The original price is ₹2000, so this is 40% off.'],
  store: ['Where is the nearest store?', 'Dhakuria is 0.9 km away: Shop No 40/2/1, Ground Floor, Gariahat Road South. You can also choose from 20+ nearby stores.'],
  color: ['What colours are available?', 'This frame comes in five visible colour options: charcoal, light grey, black (selected), pale blue, and pink.'],
  cash: ['What is LK Cash?', 'You have 612 LK Cash available. It applies at cart, and 1 LK Cash equals ₹1.'],
  service: ['What help do I get in store?', 'Nearby-store delivery includes expert assistance and custom frame adjustments.']
};

document.querySelector('#app').innerHTML = `
  <main class="checkout-flow" aria-label="Lenskart Hustlr Classic checkout">
    <div class="image-slice product" role="img" aria-label="Lenskart Hustlr Classic product details, price, and store options"><img src="/screen-01-product.png" alt="" /><button class="ask-b-trigger" aria-haspopup="dialog"><img src="/b-mark.png" alt="" /><span>Ask B</span></button><button class="more-photos" aria-label="View more product photos"><span>▧</span> More photos</button></div>
    <div class="image-slice options-top" role="img" aria-label="LK Cash, product type, frame colors, and frame size"><img src="/screen-02-lenses.png" alt="" /></div>
    <div class="image-slice delivery-options" role="img" aria-label="Pincode and delivery options"><img src="/screen-02-lenses.png" alt="" /></div>
    <div class="image-slice services" role="img" aria-label="Delivery to doorstep, store delivery, and try at home service options"><img src="/screen-03-delivery.png" alt="" /></div>
  </main>
  <aside class="sticky-purchase" aria-label="Purchase actions"><img src="/screen-01-product.png" alt="Frame and lens price with Try at Home and Select Lenses actions" /></aside>
  <div class="b-overlay" hidden><section class="b-dialog" role="dialog" aria-modal="true" aria-labelledby="b-title"><button class="b-close" aria-label="Close B assistant">×</button><div class="b-heading"><div class="b-logo"><img src="/b-mark.png" alt="B" /></div><div><h2 id="b-title">Hi, I’m B.</h2></div></div><p class="b-intro">I can help you with your queries about best fit, lens options, delivery, stores for this product.</p><div class="conversation" aria-live="polite"><div class="b-message">What would you like to know about these frames?</div></div><div class="quick-questions"><button data-q="fit">Will this fit me?</button><button data-q="delivery">When will it arrive?</button><button data-q="try">Can I try it first?</button><button data-q="price">What’s included?</button><button data-q="store">Nearest store</button><button data-q="cash">What is LK Cash?</button></div><form class="b-input"><input aria-label="Ask B a question" placeholder="Ask about size, fit, delivery…" /><button aria-label="Send question">↑</button></form></section></div>`;

const overlay = document.querySelector('.b-overlay');
const conversation = document.querySelector('.conversation');
const showB = () => { overlay.hidden = false; document.body.classList.add('b-open'); document.querySelector('.b-close').focus(); };
const hideB = () => { overlay.hidden = true; document.body.classList.remove('b-open'); document.querySelector('.ask-b-trigger').focus(); };
const reply = key => { const [question, answer] = answers[key]; conversation.innerHTML += `<div class="user-message">${question}</div><div class="b-message">${answer}</div>`; conversation.scrollTop = conversation.scrollHeight; };
document.querySelector('.ask-b-trigger').addEventListener('click', showB);
document.querySelector('.b-close').addEventListener('click', hideB);
overlay.addEventListener('click', event => { if (event.target === overlay) hideB(); });
document.querySelectorAll('[data-q]').forEach(button => button.addEventListener('click', () => reply(button.dataset.q)));
document.querySelector('.b-input').addEventListener('submit', event => { event.preventDefault(); const input = event.currentTarget.querySelector('input'); const text = input.value.trim(); if (!text) return; conversation.innerHTML += `<div class="user-message">${text}</div><div class="b-message">I can help with fit, size, colours, price, LK Cash, delivery, nearby stores, and Try at Home. Choose a suggested question for the details.</div>`; input.value = ''; conversation.scrollTop = conversation.scrollHeight; });
