import 'vanilla-cookieconsent/dist/cookieconsent.css';
import * as CookieConsent from 'vanilla-cookieconsent';

// Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. Leave empty to disable tracking.
const GA_ID = 'G-E06NBEW6G1';

// Track only the production build: not the dev server and not the GitHub Pages review build.
const trackingEnabled = Boolean(GA_ID) && import.meta.env.PROD && import.meta.env.BASE_URL === '/';

window.dataLayer = window.dataLayer || [];
function gtag() {
    window.dataLayer.push(arguments);
}

// Consent Mode v2: everything is denied until the visitor accepts analytics.
// Ads signals stay denied, since the site runs no advertising.
gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
});

let gaLoaded = false;

// The Google script is only downloaded after consent, so declining sends nothing to Google.
function loadGoogleAnalytics() {
    if (gaLoaded || !trackingEnabled) return;
    gaLoaded = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);

    gtag('js', new Date());
    gtag('config', GA_ID);
}

function syncAnalyticsConsent() {
    const granted = CookieConsent.acceptedCategory('analytics');
    // Google's opt-out flag: with it set, an already loaded gtag.js sends nothing at all.
    // "denied" consent alone still lets it send cookieless pings, so withdrawing consent
    // must set this too. Accepting again clears it.
    if (GA_ID) window[`ga-disable-${GA_ID}`] = !granted;
    gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
    if (granted) loadGoogleAnalytics();
}

CookieConsent.run({
    guiOptions: {
        consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: false },
        preferencesModal: { layout: 'box' },
    },

    categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: {
            // Removes Google Analytics cookies when consent is withdrawn.
            autoClear: { cookies: [{ name: /^_ga/ }] },
        },
    },

    onConsent: syncAnalyticsConsent,
    onChange: syncAnalyticsConsent,

    language: {
        default: 'et',
        translations: {
            et: {
                consentModal: {
                    title: 'Küpsised',
                    description: 'Kasutame Google Analyticsit, et näha, kuidas külastajad lehte kasutavad. Analüütikaküpsised lisame ainult sinu nõusolekul.',
                    acceptAllBtn: 'Nõustun',
                    acceptNecessaryBtn: 'Keeldun',
                    showPreferencesBtn: 'Seaded',
                },
                preferencesModal: {
                    title: 'Küpsiste seaded',
                    acceptAllBtn: 'Nõustun kõigiga',
                    acceptNecessaryBtn: 'Keeldun kõigist',
                    savePreferencesBtn: 'Salvesta valik',
                    closeIconLabel: 'Sulge',
                    sections: [
                        {
                            description: 'Siin saad valida, milliseid küpsiseid lubad. Valikut saad igal ajal muuta lehe jaluses oleva lingi „Küpsiste seaded“ kaudu.',
                        },
                        {
                            title: 'Vajalikud küpsised',
                            description: 'Salvestavad sinu küpsiste valiku. Ilma nendeta leht ei tööta nii nagu peab.',
                            linkedCategory: 'necessary',
                        },
                        {
                            title: 'Analüütika',
                            description: 'Google Analytics aitab meil mõista, milliseid lehti külastatakse ja kuidas lehte paremaks teha. Andmeid ei kasutata reklaamiks.',
                            linkedCategory: 'analytics',
                        },
                        {
                            title: 'Küsimused',
                            description: 'Küsimuste korral kirjuta <a href="mailto:info@ahjupotitoostus.ee">info@ahjupotitoostus.ee</a>.',
                        },
                    ],
                },
            },
        },
    },
});
