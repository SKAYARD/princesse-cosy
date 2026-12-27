// Pages d'information en anglais (/en/…).
const M = "contact@princessecosy.com";

export const PAGES_EN: Record<string, { title: string; subtitle?: string; html: string }> = {
  livraison: {
    title: "Shipping",
    subtitle: "Your cosy evenings are on their way.",
    html: `<h2>Where do we ship?</h2><p>We ship worldwide.</p>
<h2>Shipping costs</h2><p><strong>Free shipping</strong> on all orders, whatever the country.</p>
<h2>Delivery times</h2><p>Our robes are made in batches, because demand is high.</p><ul><li><strong>Preparation:</strong> your robe is finished, checked and shipped within 2 weeks of your order.</li><li><strong>Transit:</strong> delivery then takes 6 to 9 business days. This may vary depending on the destination country.</li></ul><p>These times are stated before you order. In case of delay, you can ask us to deliver within a reasonable additional period and, failing that, cancel your order and be fully refunded within 14 days.</p>
<h2>Customs and taxes</h2><p>For deliveries outside the European Union, customs duties or local taxes may be charged on receipt. They are payable by the recipient.</p>
<h2>Tracking</h2><p>As soon as your robe is handed to the carrier, you receive an email with your tracking number. You can also find it at any time on the <a href="/en/suivi">Track my order</a> page.</p>
<h2>Delivery address</h2><p>Check your address carefully before confirming. To correct it, write to us as soon as possible at ${M}: we can change it as long as the parcel hasn't shipped.</p>
<h2>Damaged or incomplete parcel</h2><p>Write to us at ${M} with a photo of the parcel and the product. We'll find a solution quickly.</p><p>For returns, see our <a href="/en/retours">Returns & refunds</a> page.</p>`,
  },
  retours: {
    title: "Returns & refunds",
    subtitle: "14 days to change your mind, 30 with the 30-day guarantee.",
    html: `<h2>14 days to change your mind</h2><p>You have 14 days from receiving your order to return it to us, without having to give a reason (legal right of withdrawal).</p><p>If you added the <strong>30-day guarantee</strong> option to your order, this period is extended to 30 days: exchange or refund, no questions asked, for 30 days after receipt.</p>
<h2>How to make a return</h2><ol><li>Write to us from the <a href="/en/contact">Contact page</a> with your order number. You can also use the withdrawal form in our <a href="/en/cgv">Terms of sale</a>.</li><li>We give you the return address.</li><li>Send back the complete product (robe, remote, cable, adapter and, where applicable, power bank and gifts received) within 14 days of your request.</li></ol>
<h2>Condition of the product</h2><p>You may try the robe on as you would in a shop. The product must be returned clean and complete. Use beyond a simple try-on may reduce the refund.</p>
<h2>Return costs</h2><p>Return costs are at your expense, unless the product is faulty or not as described. We recommend a tracked service.</p>
<h2>Refund</h2><p>We refund the price paid no later than 14 days after your return request. We may wait until we have received the product or proof of postage. The refund goes to the payment method used for the order.</p>
<h2>Faulty or non-conforming product</h2><p>All our products are covered by the legal conformity guarantee (2 years in the EU; in the UK, the Consumer Rights Act 2015) and the guarantee against hidden defects. Contact us with a photo or video: we repair, replace or refund the product at no cost to you.</p>
<h2>Cancel or change an order</h2><p>Write to us as soon as possible. As long as the order hasn't shipped, we can change or cancel it and refund you in full.</p>`,
  },
  tailles: {
    title: "Fit and sizing",
    subtitle: "A loose cut, designed for comfort.",
    html: `<p>Our heated robes are designed for adults, with a loose, oversized cut and an adjustable tie belt.</p>
<h2>How it fits</h2><p>A single, generous size that fits most adults, with plenty of room to wear over pyjamas.</p><p>Need help choosing? Write to us at <a href="mailto:${M}">${M}</a> before ordering.</p><p>Returns and exchanges of unworn items accepted within 14 days of delivery (30 days with the 30-day guarantee option). Return costs are at your expense: see <a href="/en/retours">Returns & exchanges</a>.</p>`,
  },
  confidentialite: {
    title: "Privacy policy",
    html: `<h2>Data controller</h2><p>The controller of your data is the publisher of the Princesse Cosy website, identified in the <a href="/en/mentions-legales">Legal notice</a>. Contact: ${M}.</p>
<h2>Data collected</h2><ul><li>Order data: name, address, email, phone, products ordered.</li><li>Browsing data: IP address, browser type, pages viewed.</li><li>Messages you send us.</li></ul><p>We have no access to your bank details: payment is processed by Stripe, a PCI-DSS certified secure payment provider.</p>
<h2>Why we use it</h2><ul><li>To process and deliver your orders and handle customer service (performance of the contract).</li><li>To meet our accounting and legal obligations (legal obligation).</li><li>To prevent fraud and improve the site (legitimate interest).</li><li>To send you offers by email, only with your consent. You can unsubscribe at any time.</li></ul>
<h2>Recipients</h2><p>Your data is shared only with the providers we need: Vercel (hosting), Neon (database), Stripe (payment), Resend (email), carriers and logistics partners. Some may be located outside the European Union; in that case the transfer is covered by the safeguards provided for by the GDPR.</p>
<h2>Retention</h2><ul><li>Customer data: for the duration of the business relationship and 3 years after the last contact.</li><li>Invoices and accounting records: 10 years.</li></ul>
<h2>Your rights</h2><p>You have the right of access, rectification, erasure, restriction, objection and portability. To exercise them, write to ${M}. You can also lodge a complaint with your data protection authority (the ICO in the UK, or the French CNIL at www.cnil.fr).</p>
<h2>Cookies</h2><p>The site only uses storage strictly necessary for it to work (your cart contents in your browser, chosen language, Stripe payment session). No advertising cookie is set without your consent.</p>
<h2>Updates</h2><p>This policy may be amended. The version in force is the one published on this page.</p>`,
  },
  cgv: {
    title: "Terms of sale",
    html: `<h2>Article 1 – Seller</h2><p>These terms of sale apply to sales made on the Princesse Cosy website, published by the seller identified in the <a href="/en/mentions-legales">Legal notice</a>. Contact: ${M}.</p>
<h2>Article 2 – Scope</h2><p>These terms apply to any order placed on the site by a consumer. The applicable terms are those in force on the day of the order. Placing an order means accepting these terms.</p>
<h2>Article 3 – Products</h2><p>The site sells heated robes and accessories. The essential characteristics are shown on each product page. Photos are as faithful as possible, but slight colour differences may occur depending on screens.</p>
<h2>Article 4 – Prices</h2><p>Prices are shown in euros, all taxes included. Shipping is free. The applicable price is the one displayed at the time of the order. Promotional offers are valid for the period stated on the site.</p>
<h2>Article 5 – Ordering</h2><p>The customer chooses their products, checks their cart, enters their details, chooses a payment method and confirms. The sale is concluded when payment is confirmed. A confirmation email is sent to the customer.</p>
<h2>Article 6 – Payment</h2><p>Payment is made online using the methods offered at checkout (bank card, Apple Pay, Google Pay, etc.). Payments are processed by Stripe, a secure provider. The seller has no access to the customer's bank details.</p>
<h2>Article 7 – Delivery</h2><p>The seller delivers worldwide to the address given by the customer. Shipping is free: as products are made in batches, they ship within 2 weeks of the order and are delivered within 6 to 9 business days, which may vary by destination country. These times are detailed on the <a href="/en/livraison">Shipping</a> page. For deliveries outside the European Union, any customs duties and local taxes are payable by the customer. In case of delay, the customer may request delivery within a reasonable additional period and, failing that, cancel the sale; they are then refunded all sums paid within 14 days. The risk of loss or damage passes to the customer on receipt of the parcel.</p>
<h2>Article 8 – Right of withdrawal</h2><p>The consumer has 14 days from receipt to withdraw, without giving a reason. Customers who purchased the paid "30-day guarantee" option at checkout benefit from a return period extended to 30 days, under the same conditions. The customer informs the seller of their decision by a clear statement (email or the form below), then returns the product within the following 14 days. Return costs are borne by the customer. The seller refunds all sums paid no later than 14 days after being informed of the withdrawal; it may defer the refund until the product or proof of postage is received. The customer may be liable for any diminished value of the product resulting from handling other than what is necessary to establish its nature and functioning.</p><h3>Withdrawal form</h3><p>To Princesse Cosy, ${M}:</p><p>I hereby give notice that I withdraw from my contract of sale of the following goods:</p><p>Ordered on / received on:<br>Order number:<br>Customer name:<br>Customer address:<br>Date:<br>Signature (only if this form is notified on paper):</p>
<h2>Article 9 – Legal guarantees</h2><p>The customer benefits from the legal guarantee of conformity for 2 years from delivery of the goods (and, in the UK, the rights under the Consumer Rights Act 2015) and from the guarantee against hidden defects. In case of lack of conformity, the customer may request repair or replacement of the goods or, failing that, a price reduction or cancellation of the sale, at no cost. To claim under these guarantees, write to ${M}.</p>
<h2>Article 10 – Use and safety</h2><p>The customer uses the product in accordance with the instructions provided. The remote, cable and power bank must be removed before any washing.</p>
<h2>Article 11 – Liability</h2><p>The seller is not liable for non-performance due to force majeure or to use of the product not in line with the instructions. Nothing in these terms limits the rights the law grants to consumers.</p>
<h2>Article 12 – Personal data</h2><p>The customer's data is processed in accordance with our <a href="/en/confidentialite">Privacy policy</a>.</p>
<h2>Article 13 – Customer service and dispute resolution</h2><p>For any complaint, first contact our customer service at ${M}. If no solution is found, the consumer may use the European online dispute resolution platform (ec.europa.eu/consumers/odr) or a consumer mediator: <strong>[TO BE COMPLETED: name, address and website of the mediator the seller has joined]</strong>.</p>
<h2>Article 14 – Governing law</h2><p>These terms are governed by French law, without prejudice to the mandatory consumer protection rules of the customer's country of residence. In the event of a dispute, the customer may bring proceedings before the courts of their place of residence.</p>`,
  },
  cgu: {
    title: "Terms of use",
    html: `<h2>Purpose</h2><p>These terms of use govern access to and use of the Princesse Cosy website. By browsing the site, you accept them.</p>
<h2>Access to the site</h2><p>The site is accessible free of charge, 24/7, except for interruptions due to maintenance or force majeure. We do our best to keep it available but cannot guarantee it.</p>
<h2>Use</h2><p>You agree to use the site in good faith, to provide accurate information when ordering and not to disrupt its operation.</p>
<h2>Customer reviews</h2><p>Reviews published on the site come from customers who bought our products. By sending us a review or a photo, you allow us to publish them on the site. You can request their removal at any time.</p>
<h2>Intellectual property</h2><p>The site's content is protected. Any reproduction without written permission is prohibited.</p>
<h2>External links</h2><p>The site may contain links to other sites. We are not responsible for their content.</p>
<h2>Purchases</h2><p>Purchases are governed by our <a href="/en/cgv">Terms of sale</a>.</p>
<h2>Personal data</h2><p>See our <a href="/en/confidentialite">Privacy policy</a>.</p>
<h2>Governing law</h2><p>These terms of use are governed by French law.</p>`,
  },
  "mentions-legales": {
    title: "Legal notice",
    html: `<h2>Site publisher</h2><p>The Princesse Cosy website is published by: <strong>Timse</strong></p><p>Address: 47 rue Vivienne 75002 Paris, France</p><p>Email: ${M}</p>
<h2>Hosting</h2><p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States. Website: vercel.com</p>
<h2>Intellectual property</h2><p>All elements of the site (text, images, logos, layout) are protected by intellectual property law. Any reproduction, in whole or in part, without prior written permission is prohibited.</p>
<h2>Personal data</h2><p>The processing of your data is described in our <a href="/en/confidentialite">Privacy policy</a>.</p>
<h2>Contact</h2><p>For any question, write to us at ${M} or from the <a href="/en/contact">Contact page</a>.</p>`,
  },
};
