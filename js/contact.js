/**
 * Contact JS — Sastrería El Arte
 * El formulario no envía datos a ningún servidor: arma el mensaje
 * y abre WhatsApp con la solicitud ya redactada.
 */

document.addEventListener('DOMContentLoaded', initContactForm);

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;
    if (!form || !config) return;

    const success = document.getElementById('form-success');
    const submit = form.querySelector('button[type="submit"]');
    const originalLabel = submit ? submit.textContent : '';

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const phone = String(data.get('phone') || '').trim();
        const service = String(data.get('service') || '').trim();
        const date = String(data.get('date') || '').trim();
        const message = String(data.get('message') || '').trim();

        const lines = [
            (config.messages && config.messages.order) || 'Hola, deseo agendar una cita de medición.',
            '',
            '*Solicitud de consulta*',
            `- Nombre: ${name}`,
            `- Teléfono: ${phone}`,
            `- Prenda: ${service}`,
            date ? `- Fecha deseada: ${formatDate(date)}` : null,
            message ? `- Detalle: ${message}` : null
        ].filter(Boolean);

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;

        // Se abre de forma síncrona dentro del gesto del usuario para evitar
        // que el navegador bloquee la ventana emergente.
        window.open(url, '_blank');

        if (success) success.hidden = false;
        form.reset();
        restoreMinDate();

        if (submit) {
            submit.textContent = 'Abriendo WhatsApp…';
            submit.disabled = true;
            window.setTimeout(() => {
                submit.textContent = originalLabel;
                submit.disabled = false;
            }, 1800);
        }
    });
}

function formatDate(value) {
    const parsed = new Date(`${value}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return value;
    return parsed.toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' });
}

function restoreMinDate() {
    const input = document.getElementById('cf-date');
    if (!input) return;
    const today = new Date();
    input.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}
