/* ============================================================
   OHARA DENTAL STUDIO — contact-form.js
   تعامل بسيط مع نموذج الحجز (بدون باك إند):
   عند الإرسال، يحوّل البيانات لرسالة واتساب جاهزة.
   ============================================================ */
(() => {
  'use strict';

  const form = document.getElementById('bookingForm');
  if (!form) return;

  const WHATSAPP_NUMBER = '201000000000'; // نفس رقم العيادة في main.js

  const serviceLabels = {
    implant: 'زراعة الأسنان الفورية',
    hollywood: 'ابتسامة هوليوود',
    aligners: 'تقويم شفاف',
    whitening: 'تبييض احترافي',
    gum: 'علاج اللثة والوقاية',
    crowns: 'تركيبات وتيجان دقيقة',
    unsure: 'استشارة عامة',
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = (data.get('fullName') || '').toString().trim();
    const phone = (data.get('phone') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const serviceKey = (data.get('service') || '').toString();
    const service = serviceLabels[serviceKey] || serviceKey;
    const message = (data.get('message') || '').toString().trim();

    const lines = [
      'مرحبًا، حابب أحجز استشارة في عيادة أوهارا.',
      `الاسم: ${name}`,
      `الهاتف: ${phone}`,
    ];
    if (email) lines.push(`البريد الإلكتروني: ${email}`);
    lines.push(`الخدمة المطلوبة: ${service}`);
    if (message) lines.push(`تفاصيل إضافية: ${message}`);

    const text = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');

    form.reset();
  });
})();
