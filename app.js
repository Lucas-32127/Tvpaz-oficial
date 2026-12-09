const DEFAULT_ADM_EMAIL = "subcomissaomusicapaz@gmail.com";
const DEFAULT_ADM_PASS_HASH = "442b3a897044a31c7cffbc99014bad6cb192964cf090b82940af32bbc1746ace";
const TVPAZ_WHATSAPP_NUMBER = "244937444722";

const defaultVideos = [
    {
        id: 1,
        title: "Matondo Mingi // CCBB - IEBA BETHEL // Tarde Musical (Viagem Evangélica no Damba)",
        platform: "YouTube",
        category: "Produção de Eventos",
        youtubeId: "rXapaq7vlv4",
        url: "https://www.youtube.com/watch?v=rXapaq7vlv4",
        mediaData: "",
        mediaType: "",
        desc: "Tarde musical realizada pelo Coro Conservatório Baptista de Bethel para apoio à viagem missionária ao Uíge (Damba)."
    },
    {
        id: 2,
        title: "Ku nsi ya velela — Coro Conservatório Baptista Região Luanda Sul",
        platform: "YouTube",
        category: "Canto Coral",
        youtubeId: "fM4TuNtbios",
        url: "https://www.youtube.com/watch?v=fM4TuNtbios",
        mediaData: "",
        mediaType: "",
        desc: "Valorização do canto coral gospel na tarde musical realizada no templo da IEBA Golf 1."
    },
    {
        id: 3,
        title: "TOKUMISA KOMBO na YESU — Coro Conservatório Baptista Região Luanda Sul",
        platform: "YouTube",
        category: "Jornalismo",
        youtubeId: "WJDh-ks4nY0",
        url: "https://www.youtube.com/watch?v=WJDh-ks4nY0",
        mediaData: "",
        mediaType: "",
        desc: "Reportagem e cobertura especial de louvor, adoração e preparação para o concerto coral."
    },
    {
        id: 4,
        title: "Transmissões ao Vivo & Coberturas — Facebook Oficial (Utukayani)",
        platform: "Facebook",
        category: "Jornalismo",
        youtubeId: "",
        url: "https://www.facebook.com/Utukayani",
        mediaData: "",
        mediaType: "",
        desc: "Acompanhe as lives de grupos corais, entrevistas e reportagens na página oficial da TV Paz Angola."
    }
];

const defaultGallery = [
    {
        id: 101,
        title: "Logótipo Oficial — TV Paz Angola",
        fileName: "logo.png",
        fileType: "image/png",
        fileData: "./logo.png",
        url: "https://www.facebook.com/Utukayani",
        desc: "Identidade visual oficial da TV Paz Angola."
    },
    {
        id: 102,
        title: "Canal Oficial no YouTube (@tvpaz-angola)",
        fileName: "",
        fileType: "link",
        fileData: "",
        url: "https://youtube.com/@tvpaz-angola",
        desc: "Acesso direto às produções, concertos corais e reportagens."
    }
];

const defaultEvents = [
    {
        date: "Produção & Eventos Corais",
        title: "Realização e Cobertura de Concertos e Tardes Musicais",
        place: "Luanda — Angola (Contacto: 937 444 722)"
    },
    {
        date: "Preparação 2027",
        title: "Grande Concerto Coral — Coro Conservatório Baptista da IEBA",
        place: "Região Luanda Sul"
    }
];

let videos = JSON.parse(localStorage.getItem("tvpaz_videos_v6")) || defaultVideos;
let gallery = JSON.parse(localStorage.getItem("tvpaz_gallery_v6")) || defaultGallery;
let events = JSON.parse(localStorage.getItem("tvpaz_events_v6")) || defaultEvents;
let coverageRequests = JSON.parse(localStorage.getItem("tvpaz_coverage_v6")) || [];
let currentCat = "Todos";
let isAdmLoggedIn = sessionStorage.getItem("tvpaz_adm_auth") === "true";

function saveVideos() {
    try {
        localStorage.setItem("tvpaz_videos_v6", JSON.stringify(videos));
    } catch (e) {
        alert("Aviso: ficheiro grande demais para armazenamento local permanente; ficará disponível nesta sessão.");
    }
}

function saveGallery() {
    try {
        localStorage.setItem("tvpaz_gallery_v6", JSON.stringify(gallery));
    } catch (e) {
        alert("Aviso: ficheiro grande demais para armazenamento local permanente; ficará disponível nesta sessão.");
    }
}

function saveCoverageRequests() {
    localStorage.setItem("tvpaz_coverage_v6", JSON.stringify(coverageRequests));
}

function submitCoverageRequest() {
    const name = document.getElementById("cov-name").value.trim();
    const phone = document.getElementById("cov-phone").value.trim();
    const type = document.getElementById("cov-type").value;
    const date = document.getElementById("cov-date").value.trim();
    const location = document.getElementById("cov-location").value.trim();
    const details = document.getElementById("cov-details").value.trim();

    if (!name || !phone || !date || !location) {
        return alert("Por favor, preencha o nome, telefone/WhatsApp, data/hora e local da atividade.");
    }

    const record = {
        id: Date.now(),
        createdAt: new Date().toLocaleString("pt-PT"),
        name,
        phone,
        type,
        date,
        location,
        details,
        status: "Enviado via WhatsApp"
    };

    coverageRequests.unshift(record);
    saveCoverageRequests();
    if (isAdmLoggedIn) renderAdmCoverage();

    const message = [
        "Paz do Senhor! Novo pedido de cobertura — *TV Paz Angola*:",
        `• *Solicitante:* ${name}`,
        `• *Contacto:* ${phone}`,
        `• *Serviço:* ${type}`,
        `• *Data/Hora:* ${date}`,
        `• *Local/Organização:* ${location}`,
        details ? `• *Detalhes:* ${details}` : ""
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/${TVPAZ_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    const fbEl = document.getElementById("cov-feedback");
    fbEl.style.display = "block";
    setTimeout(() => { fbEl.style.display = "none"; }, 4000);

    document.getElementById("cov-name").value = "";
    document.getElementById("cov-phone").value = "";
    document.getElementById("cov-date").value = "";
    document.getElementById("cov-location").value = "";
    document.getElementById("cov-details").value = "";

    window.open(waUrl, "_blank", "noopener");
}

function renderAdmCoverage() {
    const box = document.getElementById("adm-coverage-list");
    if (!box) return;
    if (!coverageRequests.length) {
        box.innerHTML = `<p style="font-size:0.8rem;color:var(--brand-muted);">Ainda não existem pedidos de cobertura arquivados.</p>`;
        return;
    }
    box.innerHTML = coverageRequests.map(r => `
        <div class="adm-item-row">
            <div style="text-align:left;">
                <strong>${r.name}</strong> • <span style="color:var(--brand-muted);">${r.phone}</span>
                <div style="font-size:0.78rem;font-weight:700;margin-top:2px;">${r.type} — ${r.date}</div>
                <div style="font-size:0.75rem;color:var(--brand-muted);">📍 ${r.location}</div>
                ${r.details ? `<div style="font-size:0.75rem;margin-top:3px;">${r.details}</div>` : ""}
                <div style="font-size:0.7rem;color:var(--brand-muted);margin-top:3px;">Arquivado em: ${r.createdAt}</div>
                <span class="status-badge">${r.status}</span>
            </div>
            <button type="button" class="btn-danger" onclick="deleteCoverageRequest(${r.id})">Apagar</button>
        </div>
    `).join("");
}

function deleteCoverageRequest(id) {
    if (!isAdmLoggedIn) return;
    coverageRequests = coverageRequests.filter(r => r.id !== id);
    saveCoverageRequests();
    renderAdmCoverage();
}

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

async function sha256Hex(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

async function loginAdm() {
    const email = document.getElementById("adm-email").value.trim().toLowerCase();
    const pass = document.getElementById("adm-pass").value;
    const errEl = document.getElementById("adm-error");

    const passHash = await sha256Hex(pass);
    if (email === DEFAULT_ADM_EMAIL && passHash === DEFAULT_ADM_PASS_HASH) {
        isAdmLoggedIn = true;
        sessionStorage.setItem("tvpaz_adm_auth", "true");
        errEl.style.display = "none";
        document.getElementById("adm-pass").value = "";
        updateAdmView();
    } else {
        errEl.style.display = "block";
    }
}

function logoutAdm() {
    isAdmLoggedIn = false;
    sessionStorage.removeItem("tvpaz_adm_auth");
    updateAdmView();
}

function updateAdmView() {
    document.getElementById("adm-login-box").style.display = isAdmLoggedIn ? "none" : "block";
    document.getElementById("adm-dashboard").style.display = isAdmLoggedIn ? "block" : "none";
    if (isAdmLoggedIn) {
        renderAdmCoverage();
        renderAdmManage();
        renderAdmGalleryManage();
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    document.getElementById("btn-theme").textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("tvpaz_theme", isDark ? "dark" : "light");
}

if (localStorage.getItem("tvpaz_theme") === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-theme").textContent = "☀️";
}

function toggleNavDrawer(force) {
    const el = document.getElementById("nav-drawer");
    const btn = document.getElementById("btn-menu");
    const nextOpen = typeof force === "boolean" ? force : !el.classList.contains("open");
    el.classList.toggle("open", nextOpen);
    if (btn) btn.textContent = nextOpen ? "✕" : "☰";
}

function switchTab(id) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    document.querySelectorAll(".bottom-bar button").forEach(b => b.classList.remove("active"));
    const navBtn = document.getElementById("nav-" + id);
    if (navBtn) navBtn.classList.add("active");
    if (id === "adm") updateAdmView();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function extractYouTubeId(url) {
    const reg = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = String(url).match(reg);
    return match ? match[1] : "";
}

function setStageMedia(htmlContent, titleText, extUrl) {
    const stage = document.getElementById("player-stage");
    stage.innerHTML = htmlContent;
    document.getElementById("player-now-title").textContent = titleText;
    const extLink = document.getElementById("player-ext-link");
    if (extUrl) {
        extLink.href = extUrl;
        extLink.style.display = "inline-flex";
    } else {
        extLink.style.display = "none";
    }
    stage.scrollIntoView({ behavior: "smooth", block: "center" });
}

function playInPortal(video) {
    if (video.mediaData && video.mediaType && video.mediaType.startsWith("video/")) {
        setStageMedia(
            `<video src="${video.mediaData}" controls autoplay playsinline style="position:absolute;inset:0;width:100%;height:100%;background:#0d0704;"></video>`,
            "▶ A reproduzir ficheiro: " + video.title,
            video.url || ""
        );
    } else if (video.youtubeId) {
        setStageMedia(
            `<iframe id="main-player" src="https://www.youtube.com/embed/${video.youtubeId}?autoplay=1" title="TV Paz Angola Player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`,
            "▶ A reproduzir: " + video.title,
            video.url || ""
        );
    } else if (video.url) {
        window.open(video.url, "_blank", "noopener");
    }
}

function openGalleryItem(item) {
    if (item.fileData && item.fileType && item.fileType.startsWith("image/")) {
        switchTab("inicio");
        setStageMedia(
            `<img class="preview-media" src="${item.fileData}" alt="${item.title}">`,
            "🖼️ Galeria: " + item.title,
            item.url || ""
        );
    } else if (item.fileData && item.fileType && item.fileType.startsWith("video/")) {
        switchTab("inicio");
        setStageMedia(
            `<video src="${item.fileData}" controls autoplay playsinline style="position:absolute;inset:0;width:100%;height:100%;background:#0d0704;"></video>`,
            "🎬 Vídeo da Galeria: " + item.title,
            item.url || ""
        );
    } else if (item.fileData) {
        const a = document.createElement("a");
        a.href = item.fileData;
        a.download = item.fileName || "ficheiro";
        a.click();
    } else if (item.url) {
        window.open(item.url, "_blank", "noopener");
    }
}

function filterVideos(cat, btn) {
    currentCat = cat;
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderVideos();
}

function renderVideos() {
    const grid = document.getElementById("videos-list");
    grid.innerHTML = "";
    const filtered = videos.filter(v => currentCat === "Todos" || v.category === currentCat);
    document.getElementById("videos-count").textContent = `${filtered.length} vídeos`;

    filtered.forEach(v => {
        let thumb = "./logo.png";
        let imgClass = "logo-fallback";
        if (v.mediaData && v.mediaType && v.mediaType.startsWith("image/")) {
            thumb = v.mediaData;
            imgClass = "";
        } else if (v.youtubeId) {
            thumb = `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`;
            imgClass = "";
        }

        const card = document.createElement("div");
        card.className = "video-card";
        card.innerHTML = `
            <div class="thumb-wrap">
                <span class="platform-badge">${v.platform} • ${v.category}</span>
                <img src="${thumb}" class="${imgClass}" alt="${v.title}">
                <div class="play-overlay">▶</div>
            </div>
            <div class="video-body">
                <div class="video-title">${v.title}</div>
                <div class="video-desc">${v.desc || ""}</div>
                <div class="video-footer">
                    <button type="button" class="btn-watch">${(v.youtubeId || (v.mediaData && v.mediaType && v.mediaType.startsWith("video/"))) ? "Assistir Aqui" : "Abrir Link"}</button>
                    ${v.url ? `<a href="${v.url}" target="_blank" rel="noopener" class="btn-ext">Link ↗</a>` : ""}
                </div>
            </div>
        `;
        card.querySelector(".thumb-wrap").onclick = () => playInPortal(v);
        card.querySelector(".btn-watch").onclick = () => playInPortal(v);
        grid.appendChild(card);
    });
}

function renderGallery() {
    const box = document.getElementById("gallery-list");
    if (!box) return;
    box.innerHTML = gallery.map(item => {
        let thumbHtml = `<div class="gallery-doc-badge">🔗 ${item.fileName ? "Ficheiro: " + item.fileName : "Link Externo"}</div>`;
        if (item.fileData && item.fileType && item.fileType.startsWith("image/")) {
            thumbHtml = `<img src="${item.fileData}" alt="${item.title}">`;
        } else if (item.fileData && item.fileType && item.fileType.startsWith("video/")) {
            thumbHtml = `<video src="${item.fileData}" muted playsinline></video>`;
        }

        return `
            <div class="gallery-item">
                <div class="gallery-thumb">${thumbHtml}</div>
                <div class="gallery-body">
                    <div class="gallery-title">${item.title}</div>
                    <div class="gallery-meta">${item.desc || (item.fileName || "Link partilhado")}</div>
                    <div class="gallery-actions">
                        <button type="button" class="btn-watch" onclick="openGalleryItemById(${item.id})">${item.fileData ? "Abrir Ficheiro" : "Abrir Link"}</button>
                        ${item.url ? `<a href="${item.url}" target="_blank" rel="noopener" class="btn-ext">Link ↗</a>` : ""}
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function openGalleryItemById(id) {
    const found = gallery.find(g => g.id === id);
    if (found) openGalleryItem(found);
}

function renderAdmGalleryManage() {
    const box = document.getElementById("adm-gallery-manage");
    if (!box) return;
    box.innerHTML = gallery.map(g => `
        <div class="adm-item-row">
            <div style="text-align:left;">
                <strong>${g.title}</strong>
                <div style="font-size:0.74rem;color:var(--brand-muted);">${g.fileName || "Link"} ${g.url ? "• " + g.url : ""}</div>
            </div>
            <button type="button" class="btn-danger" onclick="deleteGalleryItem(${g.id})">Remover</button>
        </div>
    `).join("");
}

function deleteGalleryItem(id) {
    if (!isAdmLoggedIn) return;
    gallery = gallery.filter(g => g.id !== id);
    saveGallery();
    renderGallery();
    renderAdmGalleryManage();
}

async function addGalleryItem() {
    if (!isAdmLoggedIn) return alert("Acesso negado. Faça login no painel ADM.");
    const title = document.getElementById("gal-title").value.trim();
    const fileInput = document.getElementById("gal-file");
    const url = document.getElementById("gal-url").value.trim();
    const desc = document.getElementById("gal-desc").value.trim();
    const file = fileInput.files && fileInput.files[0];

    if (!title && !file && !url) {
        return alert("Escolha um ficheiro, insira um link ou preencha um título.");
    }

    let fileData = "";
    let fileName = "";
    let fileType = "link";
    if (file) {
        fileName = file.name;
        fileType = file.type || "application/octet-stream";
        fileData = await readFileAsDataUrl(file);
    }

    gallery.unshift({
        id: Date.now(),
        title: title || fileName || url,
        fileName,
        fileType,
        fileData,
        url,
        desc
    });
    saveGallery();

    document.getElementById("gal-title").value = "";
    fileInput.value = "";
    document.getElementById("gal-url").value = "";
    document.getElementById("gal-desc").value = "";
    renderGallery();
    renderAdmGalleryManage();
    switchTab("lives");
    alert("Item adicionado à galeria!");
}

function renderAdmManage() {
    const box = document.getElementById("adm-videos-manage");
    box.innerHTML = videos.map(v => `
        <div class="adm-item-row">
            <div style="text-align:left;">
                <strong>${v.title}</strong>
                <div style="font-size:0.74rem;color:var(--brand-muted);">${v.platform} • ${v.category}</div>
            </div>
            <button type="button" class="btn-danger" onclick="deleteVideo(${v.id})">Remover</button>
        </div>
    `).join("");
}

function deleteVideo(id) {
    if (!isAdmLoggedIn) return;
    videos = videos.filter(v => v.id !== id);
    saveVideos();
    renderVideos();
    renderAdmManage();
}

function renderEvents() {
    const container = document.getElementById("events-list");
    container.innerHTML = events.map(ev => `
        <div class="event-item">
            <span class="event-date">${ev.date}</span>
            <div style="font-weight:800;font-size:0.95rem;text-align:left;">${ev.title}</div>
            <div style="font-size:0.8rem;color:var(--brand-muted);text-align:left;">📍 ${ev.place}</div>
        </div>
    `).join("");
}

async function addVideoItem() {
    if (!isAdmLoggedIn) return alert("Acesso negado. Faça login no painel ADM.");
    const title = document.getElementById("vid-title").value.trim();
    const platform = document.getElementById("vid-platform").value;
    const category = document.getElementById("vid-cat").value;
    const url = document.getElementById("vid-url").value.trim();
    const fileInput = document.getElementById("vid-file");
    const desc = document.getElementById("vid-desc").value.trim();
    const file = fileInput.files && fileInput.files[0];

    if (!title || (!url && !file)) return alert("Preencha o título e o link ou ficheiro.");

    let mediaData = "";
    let mediaType = "";
    if (file) {
        mediaType = file.type || "";
        mediaData = await readFileAsDataUrl(file);
    }

    const youtubeId = extractYouTubeId(url);
    videos.unshift({
        id: Date.now(),
        title,
        platform,
        category,
        youtubeId,
        url,
        mediaData,
        mediaType,
        desc
    });
    saveVideos();

    document.getElementById("vid-title").value = "";
    document.getElementById("vid-url").value = "";
    fileInput.value = "";
    document.getElementById("vid-desc").value = "";
    renderVideos();
    renderAdmManage();
    switchTab("inicio");
    alert("Conteúdo publicado no portal TV Paz Angola!");
}

function addEventItem() {
    if (!isAdmLoggedIn) return alert("Acesso negado. Faça login no painel ADM.");
    const date = document.getElementById("ev-date").value.trim();
    const title = document.getElementById("ev-title").value.trim();
    const place = document.getElementById("ev-place").value.trim();

    if (!date || !title) return alert("Preencha a data e o título do evento.");

    events.unshift({ date, title, place: place || "Luanda, Angola" });
    localStorage.setItem("tvpaz_events_v6", JSON.stringify(events));

    document.getElementById("ev-date").value = "";
    document.getElementById("ev-title").value = "";
    document.getElementById("ev-place").value = "";
    renderEvents();
    switchTab("agenda");
    alert("Evento adicionado à agenda!");
}

renderVideos();
renderGallery();
renderEvents();
updateAdmView();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}
