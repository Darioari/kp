/**
 * KP PERSONALIZADOS — Scripts interativos
 * FAQ Accordion, WhatsApp Lead Gen, Phone Mask, Modal
 */

/* --- Dynamic Footer Year --- */
document.addEventListener('DOMContentLoaded', function () {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});

/* --- FAQ Accordion Toggle --- */
function toggleFaq(id) {
    const faqAns = document.getElementById('faq-ans-' + id);
    const faqIcon = document.getElementById('faq-icon-' + id);

    if (faqAns.style.maxHeight === '0px' || !faqAns.style.maxHeight) {
        faqAns.style.maxHeight = faqAns.scrollHeight + 'px';
        faqIcon.style.transform = 'rotate(45deg)';
        faqIcon.classList.remove('text-emerald-400');
        faqIcon.classList.add('text-rose-400');
    } else {
        faqAns.style.maxHeight = '0px';
        faqIcon.style.transform = 'rotate(0deg)';
        faqIcon.classList.remove('text-rose-400');
        faqIcon.classList.add('text-emerald-400');
    }
}

/* --- Brazilian Phone Mask: (XX) XXXXX-XXXX --- */
function maskPhone(input) {
    var value = input.value.replace(/\D/g, '');
    if (value.length > 11) value = value.substring(0, 11);

    if (value.length > 6) {
        input.value = '(' + value.substring(0, 2) + ') ' + value.substring(2, 7) + '-' + value.substring(7);
    } else if (value.length > 2) {
        input.value = '(' + value.substring(0, 2) + ') ' + value.substring(2);
    } else {
        input.value = value;
    }
}

/* --- Quote Modal Handlers --- */
function openQuoteModal() {
    document.getElementById('quote-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

function openQuoteModalWithDetails(category) {
    var select = document.getElementById('modal-product-select');
    if (category.indexOf('Onboarding') !== -1) select.value = 'Kits Onboarding Completos';
    else if (category.indexOf('Eventos') !== -1) select.value = 'Brindes para Eventos e Convenções';
    else if (category.indexOf('SIPAT') !== -1) select.value = 'SIPAT / Campanhas de Endomarketing';
    else if (category.indexOf('Presentes') !== -1) select.value = 'Presentes Corporativos Especiais';
    openQuoteModal();
}

function closeQuoteModal() {
    document.getElementById('quote-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}

/* --- B2B Lead Generator → WhatsApp Redirect --- */
function handleFormSubmit(event, formId) {
    event.preventDefault();
    var form = document.getElementById(formId);
    var fd = new FormData(form);

    var name    = fd.get('client_name');
    var company = fd.get('company_name');
    var zap     = fd.get('whatsapp_num');
    var product = fd.get('product_interest');
    var qty     = fd.get('quantity_est');
    var details = fd.get('extra_details') || 'Sem especificações adicionais';

    var msg = '*SOLICITAÇÃO DE ORÇAMENTO CORPORATIVO — KP PERSONALIZADOS*\n\n' +
              '📌 *Dados da Empresa e Contato:*\n' +
              '• *Nome do Solicitante:* ' + name + '\n' +
              '• *Empresa:* ' + company + '\n' +
              '• *WhatsApp:* ' + zap + '\n\n' +
              '📦 *Informações do Pedido:*\n' +
              '• *Produto Foco:* ' + product + '\n' +
              '• *Quantidade Estimada:* ' + qty + '\n\n' +
              '💬 *Detalhes Adicionais:*\n' +
              '"' + details + '"\n\n' +
              '_Enviado de forma segura através da Landing Page KP_';

    window.open('https://wa.me/5511999999999?text=' + encodeURIComponent(msg), '_blank');
}
