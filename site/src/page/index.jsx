import './style.css';
import markup from './markup.html?raw';
import openingText from './opening-text.js?raw';
import logoOptions from './logo-options.js?raw';
import mount from './mount.js?raw';
import Scene from '../Scene.jsx';
import { start } from '../start.jsx';

// the earlier living screens, opened only by ?ekran: nobody else fetches them (the build leaves these out of the preloads, vite.config.js)
const screens = () => /[?&]ekran\b/.test(location.search);

const steps = [
  { code: openingText },
  { code: logoOptions },
  { src: './_blocks/stars/block.js' },
  { src: './_blocks/pages/scene-steps.js' },
  { load: () => import('./engine.js').catch(e => console.warn(e)) },   // the word first, the rest of the page after it; without WebGL (Googlebot has none) only the word is missing
  { code: mount },
  { src: './_blocks/screens/block.js', when: screens },
  { src: './_blocks/service-types/ui.js' },
  { src: './_blocks/shared/send-request.js' },
  { src: './_blocks/service-types/service-types.js', when: screens },
  { src: './_blocks/service-types/texts.js', when: screens },
  { src: './_blocks/service-types/home-scene.js', when: screens },
  { src: './_blocks/pages/services.js' },
  { src: './_blocks/pages/heading-dust.js' },
  { src: './_blocks/pages/color-mode.js' },
  { src: './_blocks/pages/service-variants.js' },
  { src: './_blocks/pages/products.js' },
  { src: './_blocks/pages/home.js' },
  { src: './_blocks/pages/footer.js' },
  { src: './_blocks/dust/grains.js' },
  { src: './_blocks/pages/extras.js' },
  { src: './_ds/bundle.js' },
  { src: './_blocks/pages/home-body.js' }
];

export default function Home() {
  return <Scene markup={markup} steps={steps} />;
}

(window.RonnaCss || Promise.resolve()).then(() => start(<Home />));   // the styles first: the page measures itself
