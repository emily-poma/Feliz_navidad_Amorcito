const FORMSPREE_ENDPOINT = "https://formspree.io/f/mzernejo";

// Datos personalizados de los 24 días
const adventDays = [
    {
        day: 1,
        category: "El Comienzo",
        title: "Bienvenido a nuestro diciembre, Papi",
        photo: "fotos/nuestra 1.jpeg",
        photoCaption: "Uno de esos momentos donde el mundo se detiene contigo.",
        message: `Mi amor, Estalin:\n\nHoy empieza diciembre y con él nuestra primera Navidad juntos. Quise hacerte este detalle diferente porque tú te mereces cosas únicas, hechas desde el corazón.\n\nCada día de este mes podrás abrir una ventanita nueva. Aquí guardé pedacitos de nuestra historia, lo que siento cuando te miro y todo lo que sueño construir a tu lado.`,
        quote: "«Desde el 12 de agosto mi calendario tiene una fecha favorita.»",
        question: "¿Qué fue lo primero que pensaste cuando supiste que pasaríamos esta Navidad juntos, papi?"
    },
    {
        day: 2,
        category: "Nuestra Historia",
        title: "Aquella cancha de arena hace dos años",
        message: `A veces me pongo a pensar en las vueltas que da la vida. Hace dos años, cuando Liliana me llevó a esa cancha de arena y me presentó contigo, jamás me imaginé que ese chico se convertiría en mi lugar favorito en el mundo.\n\nNo era nuestro momento todavía, pero el destino ya nos había puesto frente a frente.`,
        quote: "«Lo que es para uno, aunque tarde dos años, siempre encuentra el camino de vuelta.»",
        question: "¿Tú qué recuerdas de ese primer día en la cancha de arena cuando Liliana nos presentó?"
    },
    {
        day: 3,
        category: "Admiración",
        title: "El hombre detrás de la sonrisa",
        photo: "fotos/nuestra 2.jpeg",
        photoCaption: "Esta foto es solo tuya, porque me encanta ver lo guapo y auténtico que eres.",
        message: `Sé que no te gustan mucho las fotos, papi, pero para mí esta imagen vale oro. Me encanta verte así: real, fuerte, con esa mirada que me desarma.\n\nAdmiro tus ganas de salir adelante y la forma en que te esfuerzas cada día. Estoy muy orgullosa del hombre que tengo a mi lado.`,
        quote: "«No necesitas posar para verte increíble ante los ojos de tu flaquita.»",
        question: "Si pudieras describirte hoy en tres palabras junto a mí, ¿cuáles serían?"
    },
    {
        day: 4,
        category: "Nuestra Canción",
        title: "A tres metros sobre el cielo",
        message: `Cada vez que suena "La Tormenta de Arena" de Dorian, mi mente viaja directo a ti. Yo siempre he sido una niña de casa, tranquila, y cuando te conocí te veía llegar en tu moto con esa vibra que tanto me recordaba a la película.\n\nContigo sentí esa adrenalina bonita de salir de mi zona segura y descubrir un amor intenso, real y sin miedos.`,
        quote: "«Y de pronto llega alguien en moto y te cambia toda la historia.»",
        question: "¿Qué sientes cuando escuchas 'La Tormenta de Arena' sabiendo que es nuestra canción?"
    },
    {
        day: 5,
        category: "Complicidad",
        title: "Tus picoteos y bromas pícaras",
        photo: "fotos/nuestra 3.jpeg",
        photoCaption: "Cuando crees que no me doy cuenta, pero yo guardo cada instante tuyo.",
        message: `Nadie sabe la faceta tan divertida y pícara que tienes cuando estamos solos. Amo cuando empiezas a picotearme, a molestarme con tus bromas y a hacerme reír hasta que me duele la panza.\n\nCon el mundo puedes ser serio, pero conmigo eres mi cómplice perfecto.`,
        quote: "«Tu flaquita podrá hacerse la seria, pero con tus bromas siempre ganas.»",
        question: "Confiesa: ¿qué es lo que más te gusta de molestarme y picotearme?"
    },
    {
        day: 6,
        category: "Pasión",
        title: "Viéndote jugar vóley",
        message: `Uno de mis planes favoritos en la vida es ir a verte jugar vóley. Me encanta ver cómo te concentras, cómo saltas, cómo lo das todo en la cancha.\n\nMientras todos ven un partido, yo veo al hombre que me vuelve loca y pienso: "Ese es mi papi".`,
        quote: "«En la cancha o fuera de ella, siempre voy a ser tu fan número uno.»",
        question: "¿Qué se siente saber que tu mami chula te está mirando desde afuera de la cancha?"
    },
    {
        day: 7,
        category: "El 12 de Agosto",
        title: "El día que nos dimos la oportunidad",
        message: `Después de dos años de caminos cruzados, el 12 de agosto por fin nos dimos la oportunidad. Y qué bendición haberlo hecho, Estalin.\n\nDesde ese día entendí por qué antes no había funcionado nada: porque mi corazón estaba esperando coincidir contigo en el momento exacto.`,
        quote: "«12/08: el inicio de mi mejor historia.»",
        question: "¿Cuál fue el momento exacto en el que dijiste 'ella es la que quiero para mí'?"
    },
    {
        day: 8,
        category: "Secreta Ternura",
        title: "Mi colección secreta mientras duermes",
        photo: "fotos/nuestra 4.jpeg",
        photoCaption: "Tú durmiendo en paz y yo aprovechando para robarte un recuerdo.",
        message: `Como nunca te dejas tomar fotos despierto, tuve que volverme fotógrafa encubierta mientras duermes. No sabes la paz que me da verte descansar así de tranquilo a mi lado.\n\nEn esos momentos siento que el mundo entero se queda afuera y solo existimos tú y yo.`,
        quote: "«Cuidar tu sueño es una de mis formas favoritas de amarte.»",
        question: "¿Ya te resignaste a que te siga tomando fotos mientras duermes, papi?"
    },
    {
        day: 9,
        category: "Nuestros Planes",
        title: "Comiendo y viendo películas solos",
        message: `No necesitamos lujos ni multitudes para pasarla increíble. Dame una buena comida contigo, una película y estar abrazados los dos solos, y ya tengo el mejor día de mi semana.\n\nContigo hasta lo más sencillo se vuelve extraordinario.`,
        quote: "«Contigo, cualquier rincón se siente como hogar.»",
        question: "¿Cuál ha sido nuestra cita comiendo o viendo pelis que más te ha gustado?"
    },
    {
        day: 10,
        category: "Tu Voz",
        title: "Cuando me dices 'Mi Flaquita'",
        message: `Me encanta cómo suena mi nombre en tu boca, pero cuando me dices "mi flaquita", "mami chula" o "amor", me derrites por completo.\n\nTienes esa forma tan tuya de hacerme sentir protegida, querida y única.`,
        quote: "«Tu flaquita hoy, mañana y siempre.»",
        question: "¿Cuál de los apodos que me dices es tu favorito y por qué?"
    },
    {
        day: 11,
        category: "Sueños",
        title: "Lejos de esta ciudad, rumbo al mar",
        photo: "fotos/nuestra 5.jpeg",
        photoCaption: "Paso a paso acercándonos a todo lo que soñamos.",
        message: `Uno de mis mayores anhelos es tomar nuestras cosas, salir lejos de esta ciudad y llegar juntos a la playa. Ver el mar contigo, sentir la brisa y saber que lo logramos.\n\nEse viaje está escrito en nuestro destino, Estalin, y lo vamos a hacer realidad.`,
        quote: "«Tú, yo, el sonido de las olas y toda una vida por delante.»",
        question: "¿Qué es lo primero que haríamos juntos cuando lleguemos a esa playa?"
    },
    {
        day: 12,
        category: "Cuatro Meses",
        title: "¡Feliz día 12, Papi!",
        message: `Hoy es 12 otra vez, y cada 12 desde agosto me recuerda lo afortunada que soy de tenerte. Cuatro meses construyendo confianza, risas, paciencia y un cariño que crece cada día más.\n\nGracias por elegirme y por dejarme entrar en tu vida.`,
        quote: "«Cada 12 contigo es un motivo para celebrar.»",
        question: "¿Qué es lo que más ha cambiado en ti desde el 12 de agosto hasta hoy?"
    },
    {
        day: 13,
        category: "Fuerza Juntos",
        title: "Que se muerdan la lengua",
        message: `Sabemos que hay personas que no tienen buenas intenciones y que no nos quieren ver triunfar. Pero ¿sabes qué, papi? Eso solo nos da más gasolina.\n\nVamos a trabajar duro, a apoyarnos en silencio y a demostrar con hechos hasta dónde podemos llegar juntos, para que todos los que dudaron se muerdan la lengua.`,
        quote: "«Nuestro éxito será la mejor respuesta para quienes no creyeron.»",
        question: "¿Qué meta personal o nuestra quieres cumplir primero este próximo año?"
    },
    {
        day: 14,
        category: "Paz",
        title: "Mi lugar seguro",
        photo: "fotos/nuestra 6.jpeg",
        photoCaption: "Otra prueba de lo tierno que te ves cuando bajas la guardia.",
        message: `Cuando estoy contigo se me olvidan el estrés, los problemas y el ruido de afuera. Tienes el don de darme calma con un solo abrazo.\n\nGracias por ser mi refugio, Estalin.`,
        quote: "«En tus brazos siempre encuentro calma.»",
        question: "¿En qué momento sientes tú más paz cuando estás conmigo?"
    },
    {
        day: 15,
        category: "Sobre Ruedas",
        title: "Nuestro carro y nuestra moto",
        message: `Me emociona imaginar nuestro futuro sobre ruedas: tener nuestra propia moto para sentir esa libertad de siempre y nuestro carro para viajar cómodos a donde queramos.\n\nNo es solo lo material, es saber que cada logro tendrá nuestro sudor y nuestro esfuerzo compartido.`,
        quote: "«De andar en moto soñando, a tener todo lo que nos propongamos.»",
        question: "¿A dónde sería el primer viaje largo que haríamos en nuestro propio carro?"
    },
    {
        day: 16,
        category: "Detalles",
        title: "Lo que más amo de ti",
        message: `Amo tu nombre: Estalin. Amo tu carácter firme pero dulce conmigo. Amo cómo me miras cuando crees que no me doy cuenta y cómo me cuidas.\n\nEres una mezcla perfecta entre fuerza y ternura.`,
        quote: "«Me gustas completo, con tus luces, tus manías y tu corazón.»",
        question: "¿Qué detalle mío sientes que te enamoró más?"
    },
    {
        day: 17,
        category: "Recuerdos",
        title: "Guardando tus sueños",
        photo: "fotos/nuestra 7.jpeg",
        photoCaption: "Si algún día te preguntas cómo te veo, mírate aquí.",
        message: `Otra foto robada de mi colección favorita. A veces me quedo despierta unos minutos solo para verte respirar tranquilo y agradecerle a Dios por cruzar nuestros caminos otra vez.`,
        quote: "«Eres mi pensamiento favorito antes de dormir y al despertar.»",
        question: "¿Qué has soñado últimamente donde hayamos estado los dos?"
    },
    {
        day: 18,
        category: "Nuestro Hogar",
        title: "Nuestra bonita casa",
        message: `Sueño con el día en que abramos la puerta de nuestra propia casa. Un hogar bonito, lleno de paz, de comida rica hecha juntos, de risas en la sala y de cero malas vibras.\n\nUn lugar donde nadie nos moleste y donde construyamos nuestro propio mundo.`,
        quote: "«Un hogar no son cuatro paredes, es estar donde tú estés.»",
        question: "¿Cómo te imaginas que será nuestra casa ideal?"
    },
    {
        day: 19,
        category: "Futura Familia",
        title: "El sueño de nuestra familia",
        message: `Cuando pienso en el futuro y en formar una familia, solo puedo imaginarlo contigo, papi. Sé que serás un hombre protector, trabajador y un ejemplo increíble.\n\nConstruir una familia contigo es uno de los deseos más profundos de mi corazón.`,
        quote: "«Contigo me atrevo a soñar en grande y para toda la vida.»",
        question: "¿Qué es lo que más ilusión te hace de formar nuestra propia familia algún día?"
    },
    {
        day: 20,
        category: "Gratitud",
        title: "Gracias por estar",
        photo: "fotos/nuestra 8.jpeg",
        photoCaption: "Contigo cada día suma una razón más para quererte.",
        message: `Estamos a solo cuatro días de Navidad y mi mejor regalo ya lo tengo desde agosto. Gracias por tu tiempo, por tu paciencia, por tus abrazos y por hacerme sentir tan amada.`,
        quote: "«No necesito nada debajo del árbol si te tengo a ti.»",
        question: "¿Cuál ha sido tu recuerdo favorito de nosotros en estos últimos meses?"
    },
    {
        day: 21,
        category: "Confesión",
        title: "Lo que siento cuando te miro",
        message: `A veces me quedo callada mirándote y por dentro solo pienso en lo mucho que te quiero. No soy perfecta, papi, pero mi amor por ti es de los más sinceros y leales que vas a encontrar en esta vida.`,
        quote: "«Mi lealtad y mi corazón siempre estarán de tu lado.»",
        question: "¿Qué te gustaría que nunca cambiara entre nosotros?"
    },
    {
        day: 22,
        category: "Promesa",
        title: "En las buenas y en las difíciles",
        message: `Quiero que sepas que no solo estoy aquí para los días bonitos, los partidos ganados o las risas. También estoy aquí para los días pesados, para escucharte, impulsarte y sostenerte la mano cuando el mundo pese.`,
        quote: "«Equipo dentro y fuera de la cancha.»",
        question: "¿Cómo puedo apoyarte mejor en tus metas este nuevo año que viene?"
    },
    {
        day: 23,
        category: "La Víspera",
        title: "Mis ojos mirándote descansar",
        photo: "fotos/nuestra 9.jpeg",
        photoCaption: "Mis ojos reflejando lo más bonito que ven: tu carita durmiendo en paz.",
        message: `Esta foto es muy especial para mí, papi. En mis ojos está el reflejo de verte dormir, descansando tranquilo, en paz.\n\nEso es lo que eres para mí: lo que mis ojos siempre quieren ver al cerrar el día. A un paso de nuestra primera Navidad juntos, solo quiero decirte que te adoro con el alma.`,
        quote: "«En mi mirada siempre vas a encontrar tu hogar.»",
        question: "Mañana es Nochebuena: ¿qué deseo vas a pedir conmigo esta Navidad?"
    },
    {
        day: 24,
        category: "Feliz Navidad, Mi Amor",
        title: "Nuestra Primera Navidad Juntos ✨🎄",
        message: `¡Llegamos al día 24, Papi! Nuestra primera Navidad juntos, Estalin.\n\nSi hace dos años en esa cancha de arena me hubieran dicho que hoy estaría escribiéndote esto tan enamorada, habría sonreído sin imaginar lo feliz que me harías.\n\nGracias por estos meses desde el 12 de agosto, por cada risa, cada beso pícaro, cada partido de vóley y por compartir conmigo tus sueños. Vamos por esa playa, esa casa, ese carro, esa moto, esa familia y por callar muchas bocas juntos.\n\nFeliz Navidad, amor mío. Te amo infinito.`,
        quote: "«Esta es solo la primera de todas las Navidades que pasaremos juntos. Tuyo siempre el corazón de tu flaquita, Emily.»",
        question: "Escribe aquí tu carta o mensaje de Navidad para mí, papi:"
    }
];

// Estado guardado en localStorage
let openedDays = JSON.parse(localStorage.getItem("emily_advent_opened")) || [];
let savedReplies = JSON.parse(localStorage.getItem("emily_advent_replies")) || {};
let previewMode = false;
let secretClicks = 0;
let currentActiveDay = null;

// Referencias DOM
const grid = document.getElementById("calendar-grid");
const modalOverlay = document.getElementById("modal-overlay");
const closeModalBtn = document.getElementById("close-modal");
const replyForm = document.getElementById("reply-form");
const replyInput = document.getElementById("reply-input");
const saveStatus = document.getElementById("save-status");
const sendBtn = document.getElementById("send-btn");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const countdownBox = document.getElementById("countdown-box");
const secretTrigger = document.getElementById("secret-trigger");
const previewBadge = document.getElementById("preview-badge");
const toast = document.getElementById("toast");

// Verificar si un día está desbloqueado según la fecha real de diciembre
function isDayUnlocked(dayNumber) {
    if (previewMode) return true;
    const now = new Date();
    const month = now.getMonth(); // Diciembre es 11 (0-indexado)
    const date = now.getDate();

    // Si estamos en diciembre, desbloquea hasta el día actual
    if (month === 11) {
        return dayNumber <= date;
    }
    // Si ya pasó diciembre (enero en adelante del siguiente año), todo abierto
    if (month === 0) return true;
    return false;
}

// Renderizar las 24 puertas
function renderCalendar() {
    grid.innerHTML = "";
    adventDays.forEach((item) => {
        const unlocked = isDayUnlocked(item.day);
        const isOpened = openedDays.includes(item.day);
        const hasReplied = Boolean(savedReplies[item.day]);

        const door = document.createElement("div");
        door.className = `day-door ${unlocked ? "" : "locked"} ${isOpened ? "opened" : ""} ${item.day === 24 ? "day-24" : ""}`;

        door.innerHTML = `
            <div class="door-top">
                <span>${item.photo ? "📸" : "💌"}</span>
                <span>${unlocked ? (isOpened ? "✨" : "Abrir") : "🔒"}</span>
            </div>
            <div class="door-number">${item.day}</div>
            <div class="door-label">
                ${unlocked ? item.category : `Disponible el ${item.day} dic`}
                ${hasReplied ? `<div class="replied-dot">✓ Respondido</div>` : ""}
            </div>
        `;

        door.addEventListener("click", () => {
            if (!unlocked) {
                showToast(`🔒 Paciencia papi, este recuerdo se abre el ${item.day} de diciembre.`);
                return;
            }
            openDayModal(item);
        });

        grid.appendChild(door);
    });

    updateProgress();
}

// Actualizar barra de progreso
function updateProgress() {
    const count = openedDays.length;
    progressText.textContent = `${count} / 24 días descubiertos`;
    progressFill.style.width = `${(count / 24) * 100}%`;
}

// Abrir modal con la carta del día
function openDayModal(item) {
    currentActiveDay = item;

    if (!openedDays.includes(item.day)) {
        openedDays.push(item.day);
        localStorage.setItem("emily_advent_opened", JSON.stringify(openedDays));
        renderCalendar();
    }

    document.getElementById("modal-day-badge").textContent = `DÍA ${item.day} DE DICIEMBRE`;
    document.getElementById("modal-category").textContent = item.category;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-message").textContent = item.message;

    // Foto Polaroid
    const polaroidContainer = document.getElementById("polaroid-container");
    const modalPhoto = document.getElementById("modal-photo");
    const modalPhotoCaption = document.getElementById("modal-photo-caption");

    if (item.photo) {
        modalPhoto.src = item.photo;
        modalPhotoCaption.textContent = item.photoCaption || "";
        polaroidContainer.classList.remove("hidden");
    } else {
        polaroidContainer.classList.add("hidden");
    }

    // Frase destacada
    const quoteBox = document.getElementById("modal-quote");
    if (item.quote) {
        quoteBox.textContent = item.quote;
        quoteBox.classList.remove("hidden");
    } else {
        quoteBox.classList.add("hidden");
    }

    // Pregunta y respuesta guardada
    document.getElementById("modal-question").textContent = item.question;
    replyInput.value = savedReplies[item.day] || "";
    saveStatus.textContent = savedReplies[item.day] ? "✓ Ya enviaste una respuesta este día (puedes actualizarla)" : "";

    modalOverlay.classList.add("active");
}

// Cerrar modal
function closeModal() {
    modalOverlay.classList.remove("active");
    currentActiveDay = null;
}

closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
});

// Enviar respuesta a Formspree (al correo de Emily) y guardar localmente
replyForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentActiveDay) return;

    const text = replyInput.value.trim();
    if (!text) return;

    sendBtn.disabled = true;
    sendBtn.textContent = "Enviando a Emily... ✨";

    // Guardar en localStorage siempre
    savedReplies[currentActiveDay.day] = text;
    localStorage.setItem("emily_advent_replies", JSON.stringify(savedReplies));
    renderCalendar();

    try {
        if (!FORMSPREE_ENDPOINT.includes("TU_CODIGO_AQUI")) {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    _subject: `💌 Respuesta de Papi (Día ${currentActiveDay.day}: ${currentActiveDay.title})`,
                    dia: `Día ${currentActiveDay.day} - ${currentActiveDay.title}`,
                    pregunta: currentActiveDay.question,
                    respuesta_de_estalin: text,
                    fecha_envio: new Date().toLocaleString()
                })
            });

            if (response.ok) {
                saveStatus.textContent = "✓ ¡Enviado al correo de tu flaquita!";
                showToast("💌 ¡Tu respuesta le llegó a Emily!");
            } else {
                saveStatus.textContent = "✓ Guardado aquí (revisa conexión para correo)";
                showToast("Guardado en el calendario ❤️");
            }
        } else {
            saveStatus.textContent = "✓ Guardado en modo local (falta configurar Formspree)";
            showToast("Respuesta guardada ❤️");
        }
    } catch (error) {
        saveStatus.textContent = "✓ Guardado localmente";
        showToast("Respuesta guardada en tu dispositivo ❤️");
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Enviar respuesta a Emily 💌";
    }
});

// Cuenta regresiva para el próximo día
function updateCountdown() {
    const now = new Date();
    const month = now.getMonth();
    const date = now.getDate();

    if (month === 11 && date >= 24) {
        countdownBox.textContent = "🎄 ¡Feliz Navidad juntos, Papi!";
        return;
    }

    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diff = tomorrow - now;

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownBox.textContent = `⏳ Próxima sorpresa en: ${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
}

// Modo Vista Previa Secreto (5 clics en la estrella superior)
secretTrigger.addEventListener("click", () => {
    secretClicks++;
    if (secretClicks >= 5) {
        previewMode = !previewMode;
        secretClicks = 0;
        previewBadge.classList.toggle("hidden", !previewMode);
        renderCalendar();
        showToast(previewMode ? "🔓 Modo Vista Previa activado" : "🔒 Modo fechas reales activado");
    }
});

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
}

// --- EFECTO CANVAS: NIEVE Y DESTELLOS DORADOS ---
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function initParticles() {
    particles = [];
    const count = Math.min(90, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2.5 + 0.8,
            speedY: Math.random() * 0.8 + 0.3,
            speedX: (Math.random() - 0.5) * 0.4,
            isGold: Math.random() > 0.78,
            alpha: Math.random() * 0.6 + 0.3
        });
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
            ? `rgba(229, 193, 88, ${p.alpha})`
            : `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();

        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y > canvas.height) {
            p.y = -5;
            p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
    });
    requestAnimationFrame(animateParticles);
}

// Inicialización
initParticles();
animateParticles();
renderCalendar();
updateCountdown();
setInterval(updateCountdown, 1000);