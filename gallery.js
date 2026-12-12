import { existsSync } from 'node:fs';

const categories = [
    {
        id: "glazed",
        heading: "Glasuurpott ahjud",
        description: "Glasuurpottidest ahi",
        photos: [
            { title: "Projekteerinud M. Ollino, pottsepp V. Kolla.", imageUrl: "glazed/40.jpg" },
            { title: "Pottsepp Marko Freirik.", imageUrl: "glazed/marko-freirik-ahi.jpg", description: "Valge ümarnurkadega glasuurpottahi, klaasukse taga põleb tuli" },
            { title: "Pottsepp Ahinik OÜ.", imageUrl: "glazed/ahinik-pliit.jpg", description: "Valge kahhelpliit ümara nurga ja messingist piirdega" },
            { title: "Pottsepp Kena kolle OÜ.", imageUrl: "glazed/kena-kolle-pliit-2.jpg", description: "Valge kahhelpliit roostevabast terasest ahjuuste ja kahhelkattega õhupuhastiga" },
            { title: "Pottsepp Disainikütteseadmed OÜ.", imageUrl: "glazed/27.jpg" },
            { title: "", imageUrl: "glazed/6.jpg" },
            { title: "Pottsepp O. Toom.", imageUrl: "glazed/7.jpg" },
            { title: "Pottsepp O. Toom.", imageUrl: "glazed/8.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/10.jpeg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/12.jpg" },
            { title: "Pottsepp Tarmo.", imageUrl: "glazed/G1.jpg" },
            { title: "", imageUrl: "glazed/G2.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/15.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/16.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/18.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/19.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/20.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/21.jpg" },
            { title: "Pottsepp M. Ollino.", imageUrl: "glazed/22.jpg" },
            { title: "", imageUrl: "glazed/23.jpg" },
            { title: "", imageUrl: "glazed/45.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/25.jpg" },
            { title: "Pottsepp T. Pajusalu.", imageUrl: "glazed/34.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/28.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/30.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "glazed/32.jpg" },
            { title: "Pottsepp M. Ollino.", imageUrl: "glazed/33.jpg" },
            { title: "Pottsepp E. Tisler.", imageUrl: "glazed/G3.jpg" },
            { title: "Pottsepp M. Ollino.", imageUrl: "glazed/35.jpg" },
            { title: "Pottsepp P. Rannala.", imageUrl: "glazed/G4.jpg" },
            { title: "Pottsepp T. Aedviir.", imageUrl: "glazed/37.jpg" },
            { title: "Pottsepp Lugu.", imageUrl: "glazed/38.jpg" },
            { title: "Pottsepp T. Pajusalu.", imageUrl: "glazed/39.jpg" },
            { title: "", imageUrl: "glazed/1.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/41.jpg" },
            { title: "Pottsepp T. Pajusalu.", imageUrl: "glazed/42.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/43.jpg" },
            { title: "", imageUrl: "glazed/44.jpg" },
            { title: "Pottsepp H. Huberg.", imageUrl: "glazed/G5.jpg" },
            { title: "Pottsepp Rene.", imageUrl: "glazed/A1.jpg" },
            { title: "Pottsepp Tarmo.", imageUrl: "glazed/A2.jpg" },
            { title: "Pottsepp Fred Olop.", imageUrl: "glazed/A3.jpg" },
            { title: "Pottsepp T. Aedviir.", imageUrl: "glazed/A4.jpg" },
            { title: "Pottsepp T. Aedviir.", imageUrl: "glazed/A5.jpg" },
            { title: "Pottsepp T. Aedviir.", imageUrl: "glazed/A6.jpg" },
            { title: "Pottsepp Kodusoe OÜ.", imageUrl: "glazed/A7.jpg" },
            { title: "Pottsepp Kodusoe OÜ.", imageUrl: "glazed/A8.jpg" },
            { title: "Pottsepp Kodusoe OÜ.", imageUrl: "glazed/A9.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/A10.jpg" },
            { title: "Pottsepp M. Ollino.", imageUrl: "glazed/A14.jpg" },
            { title: "", imageUrl: "glazed/48.jpg" },
            { title: "", imageUrl: "glazed/49.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/50.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/52.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/53.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/54.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "glazed/55.jpg" },
            { title: "Pottsepp Timo Sepp.", imageUrl: "glazed/60.jpg" },
            { title: "Pottsepp Sergio ahi OÜ.", imageUrl: "glazed/GLA2.jpg" },
        ],
    },
    {
        id: "unglazed",
        heading: "Lihtpott ahjud",
        description: "Lihtpottidest ahi",
        photos: [
            { title: "Pottsepp M. Väljamäe.", imageUrl: "unglazed/L1.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "unglazed/L2.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "unglazed/L3.jpg" },
            { title: "", imageUrl: "unglazed/L4.jpg" },
            { title: "Pottsepp M. Väljamäe.", imageUrl: "unglazed/L5.jpg" },
            { title: "Pottsepp M. Ollino.", imageUrl: "unglazed/L6.jpg" },
            { title: "Pottsepp Lõõritaja OÜ.", imageUrl: "unglazed/L7.jpg" },
            { title: "Pottsepp T. Pajusalu.", imageUrl: "unglazed/L8.jpg" },
            { title: "Pottsepp Disainikütteseadmed OÜ.", imageUrl: "unglazed/L9.jpg" },
            { title: "Pottsepp Fred Olop.", imageUrl: "unglazed/L10.jpg" },
            { title: "Pottsepp Kodusoe OÜ.", imageUrl: "unglazed/L11.jpg" },
            { title: "Pottsepp Kodusoe OÜ.", imageUrl: "unglazed/L12.jpg" },
            { title: "Pottsepp Kodusoe OÜ.", imageUrl: "unglazed/L13.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "unglazed/L14.jpg" },
            { title: "Pottsepp T. Aedviir.", imageUrl: "unglazed/Z4.jpg" },
        ],
    },
    {
        id: "stove",
        heading: "Pliidid",
        description: "Ahjupottidest pliit",
        photos: [
            { title: "Projekteerinud M. Ollino, pottsepp V. Kolla.", imageUrl: "stove/PL15.jpg" },
            { title: "Pottsepp Saaremaa Pottsepp OÜ.", imageUrl: "stove/saaremaa-pottsepp-ahi.jpg", description: "Valge ümarnurkadega kahhelahi, millel on profileeritud sokkel ja karniisid" },
            { title: "Pottsepp Saaremaa Pottsepp OÜ.", imageUrl: "stove/saaremaa-pottsepp-pliit.jpg", description: "Valge kahhelpliit musta küpsetusahju ja soemüüriga" },
            { title: "Pottsepp Kena kolle OÜ.", imageUrl: "stove/kena-kolle-pliit.jpg", description: "Valge kahhelpliit musta küpsetusahju ja valge õhupuhastiga" },
            { title: "Pottsepp Tulevana OÜ.", imageUrl: "stove/tulevana-kamin.jpg", description: "Valge kahhelkamin laia nurgaklaasi ja profileeritud karniisiga" },
            { title: "Pottsepp Koldehunt OÜ.", imageUrl: "stove/koldehunt-pliit.jpg", description: "Valge kahhelpliit musta valamu ja reljeefse taimemustriga" },
            { title: "", imageUrl: "stove/PL7.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "stove/PL12.jpg" },
            { title: "", imageUrl: "stove/PL10.jpg" },
            { title: "", imageUrl: "stove/PL11.jpg" },
            { title: "", imageUrl: "stove/PL8.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "stove/PL2.jpg" },
            { title: "", imageUrl: "stove/PL3.jpg" },
            { title: "", imageUrl: "stove/PL9.jpg" },
            { title: "Pottsepp R. Lepik.", imageUrl: "stove/PL4.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "stove/PL5.jpg" },
            { title: "Pottsepp Lõõritaja OÜ.", imageUrl: "stove/PL13.jpg" },
            { title: "", imageUrl: "stove/PL14.jpg" },
            { title: "", imageUrl: "stove/PL1.jpg" },
            { title: "Pottsepp T. Aedviir.", imageUrl: "stove/L14.jpg" },
            { title: "Pottsepp Disainikütteseadmed OÜ.", imageUrl: "stove/P16.jpg" },
            { title: "Pottsepp Disainikütteseadmed OÜ.", imageUrl: "stove/UUSPL1.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "stove/P18.jpg" },
            { title: "Pottsepp Timo Sepp.", imageUrl: "stove/PL19.jpg" },
            { title: "", imageUrl: "stove/UUSPL3.jpg" },
            { title: "Pottsepp Leease OÜ.", imageUrl: "stove/Z1.jpg" },
            { title: "", imageUrl: "stove/Z2.jpg" },
            { title: "", imageUrl: "stove/Z3.jpg" },
        ],
    },
];

const escapedCharacters = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

function escapeHtml(text) {
    return text.replace(/[&<>"]/g, character => escapedCharacters[character]);
}

function renderPhoto(photo, description, { inIndex = false, priority = false } = {}) {
    const thumbnailPath = `gallery-thumbnails/${photo.imageUrl}`;
    const media = inIndex ? '' : ' media="(max-width: 480px)"';
    const thumbnail = existsSync(new URL(`./public/${thumbnailPath}`, import.meta.url))
        ? `<source${media} srcset="/${thumbnailPath}">`
        : '';
    const loading = priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    return `<picture>
        ${thumbnail}
        <img src="/${photo.imageUrl}" alt="${escapeHtml(photo.description ?? description)}" ${loading}>
    </picture>`;
}

export function renderGallery(html) {
    const photoIndex = categories.map(({ heading, description, photos }) => `
        <h3>${heading}</h3>
        <div class="gallery-photo-grid">
            ${photos.map(photo => `<figure>
                <a href="%BASE_URL%${photo.imageUrl}">${renderPhoto(photo, description, { inIndex: true })}</a>
                ${photo.title ? `<figcaption>${escapeHtml(photo.title)}</figcaption>` : ''}
            </figure>`).join('\n')}
        </div>`).join('\n');

    for (const { id, description, photos } of categories) {
        const slides = photos.map((photo, index) => {
            const visibility = index === 0 ? '' : ' style="display:none"';
            const priority = id === 'glazed' && index === 0;
            return `<div class="slide"${visibility}>
                ${renderPhoto(photo, description, { priority })}
                <div class="slide-title">${escapeHtml(photo.title)}</div>
            </div>`;
        }).join('\n');
        html = html.replace(`<!-- ${id}-slides -->`, slides);
    }

    return html.replace('<!-- gallery-photo-index -->', `
        <section class="content-section gallery-photo-index">
            <h2>Kõik fotod</h2>
            ${photoIndex}
        </section>`);
}
