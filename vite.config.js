import { readdirSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { renderGallery } from './gallery.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Every *.html file in the project root is a page, so new pages are built automatically.
const pages = Object.fromEntries(
    readdirSync(__dirname)
        .filter((file) => file.endsWith('.html'))
        .map((file) => [basename(file, '.html'), resolve(__dirname, file)]),
)

const navLinks = [
    ['index', 'Avaleht'],
    ['tooted', 'Tooted'],
    ['hinnakiri', 'Hinnakiri'],
    ['galerii', 'Galerii'],
    ['meist', 'Meist'],
    ['kontakt', 'Kontakt'],
]

const EMAIL = 'info@ahjupotitoostus.ee'
const SITE_URL = 'https://ahjupotitoostus.ee'
const base = process.env.BASE_PATH || '/'
const isReviewBuild = base === '/ceramics/'

const legacyPages = {
    'Glasuurpott.html': 'galerii.html#glasuurpott-ahjud',
    'Lihtpott.html': 'galerii.html#lihtpott-ahjud',
    'Pliidid.html': 'galerii.html#pliidid',
    'piltidegapottid.html': 'tooted.html#piltidega-ahjukahlid',
}

function pageUrl(page) {
    return new URL(page === 'index' ? '/' : `/${page}.html`, SITE_URL).href
}

function pageSeo(page) {
    if (isReviewBuild) return '<meta name="robots" content="noindex">'

    const canonical = `<link rel="canonical" href="${pageUrl(page)}">`
    if (page !== 'index') return canonical

    const organization = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Ahjupotitööstuse OÜ',
        url: pageUrl('index'),
        email: EMAIL,
        telephone: '+3725012879',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Soometsa',
            addressRegion: 'Pärnumaa',
            addressCountry: 'EE',
        },
    }

    return `${canonical}\n    <script type="application/ld+json">${JSON.stringify(organization)}</script>`
}

function emitProductionSeo() {
    return {
        name: 'production-seo-assets',
        generateBundle() {
            if (isReviewBuild) return

            const urls = Object.keys(pages).map(page => `  <url><loc>${pageUrl(page)}</loc></url>`)
            this.emitFile({
                type: 'asset',
                fileName: 'sitemap.xml',
                source: ['<?xml version="1.0" encoding="UTF-8"?>',
                    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
                    ...urls, '</urlset>', ''].join('\n'),
            })
            this.emitFile({
                type: 'asset',
                fileName: 'robots.txt',
                source: `User-agent: *\nDisallow:\nSitemap: ${SITE_URL}/sitemap.xml\n`,
            })

            // These pages preserve old links on static hosts that lack server-side redirects.
            for (const [fileName, target] of Object.entries(legacyPages)) {
                this.emitFile({
                    type: 'asset',
                    fileName,
                    source: `<!doctype html>
<html lang="et">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=./${target}">
    <title>Leht on kolinud | Ahjupotitööstuse OÜ</title>
</head>
<body>
    <p>Leht on kolinud. <a href="./${target}">Ava uus leht</a>.</p>
</body>
</html>\n`,
                })
            }
        },
    }
}

function renderNav(currentPage) {
    const links = navLinks
        .map(([page, label]) => {
            const active = page === currentPage ? ' class="active-link" aria-current="page"' : ''
            const href = page === 'index' ? './' : `./${page}.html`
            return `<a${active} href="${href}">${label}</a>`
        })
        .join('\n')

    return `<nav>
    <div class="container hide-mobile d-lg-block">
        <a href="./">
            <div class="logo">Ahjupotitööstuse OÜ</div>
        </a>
        ${links}
    </div>

    <div class="container hide-desktop">
        <a href="./">
            <div class="logo">Ahjupotitööstuse OÜ</div>
        </a>
        <button id="hamburger-button" aria-label="Menüü" aria-expanded="false" aria-controls="mobile-menu">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="30" height="30" aria-hidden="true">
                <rect x="8" y="12" width="32" height="4" rx="2"/>
                <rect x="8" y="22" width="32" height="4" rx="2"/>
                <rect x="8" y="32" width="32" height="4" rx="2"/>
            </svg>
        </button>
        <div id="mobile-menu" class="hide-desktop">
            ${links}
        </div>
    </div>
</nav>`
}

function renderFooter() {
    return `<footer>
    <div class="container">
        <p>© <span id="copyright-year">${new Date().getFullYear()}</span> Ahjupotitööstuse OÜ</p>
        <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
        <p>Registrikood: 10836981</p>
        <p><button type="button" class="cookie-settings-link" data-cc="show-preferencesModal">Küpsiste seaded</button></p>
    </div>
</footer>`
}

// Replaces <!-- site-nav --> and <!-- site-footer --> in every page (dev and build).
function siteLayout() {
    return {
        name: 'site-layout',
        transformIndexHtml: {
            order: 'pre',
            handler(html, ctx) {
                const page = basename(ctx.filename, '.html')
                const pageHtml = page === 'galerii' ? renderGallery(html) : html
                return pageHtml
                    .replace('</head>', `    ${pageSeo(page)}\n</head>`)
                    .replace('<!-- site-nav -->', renderNav(page))
                    .replace('<!-- site-footer -->', renderFooter())
            },
        },
    }
}

export default defineConfig({
    // Production is served from the domain root. The GitHub Pages review build
    // sets BASE_PATH=/ceramics/ (see .github/workflows/deploy.yaml).
    base,
    plugins: [siteLayout(), emitProductionSeo()],
    build: {
        rollupOptions: {
            input: pages,
        },
    },
})
