const form = document.querySelector('.contact__form');
const btn = document.querySelector('.contact__btn');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isError = false;
    const inputs = form.querySelectorAll('.contact__input');

    inputs.forEach(input => {
        const val = input.value.trim();
        const isEmail = input.type === 'email';
        
        if (val === '' || (isEmail && !val.includes('@'))) {
            input.style.borderColor = '#ff4d4d';
            input.style.boxShadow = '0 0 5px rgba(255, 77, 77, 0.3)';
            isError = true;
        } else {
            input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            input.style.boxShadow = 'none';
        }
    });

    if (!isError) {
        const originalText = btn.textContent;
        btn.textContent = 'Success!';
        btn.style.background = '#4ade80';
        btn.disabled = true;
        
        form.reset();
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '#fff';
            btn.disabled = false;
        }, 2500);
    }
});

form.addEventListener('input', (e) => {
    if (e.target.classList.contains('contact__input')) {
        e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        e.target.style.boxShadow = 'none';
    }
});


const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  html.setAttribute('data-theme', targetTheme);
  localStorage.setItem('theme', targetTheme);
});








document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = form.querySelector(".name").value.trim();
        const email = form.querySelector(".email").value.trim();
        const message = form.querySelector(".textarea").value.trim();

        // Telegram API uchun kerakli ma’lumotlar
        const token = "8694585828:AAEEkEDZkINCjK3Jshz-6kX067TrIVUMeaM";
        const chat_id = "5094469842";
        const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;

        const text = `
📩 *Yangi ariza!*
👤 Ismi: *${name}*
✉️ Email: *${email}*
💬 Izoh: ${message}
    `;
        console.log(text);

        // API orqali yuborish
        fetch(telegramUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                chat_id: chat_id,
                text: text,
            }),

        })
            .then(res => res.json())
            .then(data => {
                console.log(data);

                if (data.ok) {
                    Swal.fire({
                        title: "Yuborildi",
                        text: "Xabar muvaffaqiyatli jo'natildi",
                        icon: "success"
                    });
                    form.reset();
                } else {
                    Swal.fire({
                        title: "Xatolik",
                        text: data.description || "Xatolik yuz berdi",
                        icon: "error"
                    });
                }
            })
            .catch(error => {
                console.error(error);
                Swal.fire({
                    title: "Xatolik",
                    text: "Server bilan ulanishda muammo",
                    icon: "error"
                });
            });
    });
});
