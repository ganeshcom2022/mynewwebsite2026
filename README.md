# Ganesh Bahadur Khatri • Portfolio and Creative Lab

This folder is a static website. The original portfolio lives in portfolio.template, with additional styling in studio.css and an interactive projected globe in earth.js. Images from the original HTML are shared under assets. Each experiment loads on a separate document. The only bundled third-party animation library is Three.js, with its MIT notice under creative-lab/eternal-bouquet.

## Preview locally

Open Terminal in the extracted site folder and run

    python3 -m http.server 8156 --bind 127.0.0.1

Open http://127.0.0.1:8156/ or http://127.0.0.1:8156/creative-lab/ in a browser. Use another port if 8156 is busy. Stop the server with Control-C. File URLs cannot load the JavaScript modules. The checked-in pages work immediately. Node 20 or later is useful for regenerating pages. There are no npm dependencies or paid APIs.

## Publish

1. Put the contents of this site folder in a Git repository. Import it into Vercel, choose Other and select the directory containing vercel.json as the root. Use the settings in that file. No install command is needed.
2. If you have a custom domain, set SITE_URL to its full HTTPS origin before building. The build otherwise reads VERCEL_PROJECT_PRODUCTION_URL when available. These values give social crawlers absolute preview URLs.
3. Deploy and open /, /creative-lab/ and /creative-lab/eternal-bouquet/ directly. Reload each deep link. Check clipboard sharing over HTTPS. Test the external intelligence sources on the deployed domain because availability and cross-origin permissions can vary.
4. For another static host run SITE_URL=https://your-domain.example node build.mjs with your actual origin, then serve this folder at the domain root. Serve .mjs as JavaScript and enable directory indexes. Avoid single-page fallback rewrites.

The Lab is publicly reachable once deployed. Recipient names and the Instagram destination are present in client-side code. Hiding a tile is an editorial option, not access control. Remove personal values from the source if they should stay private.

## Edit and extend

Change projects.mjs. Global settings include name, author, tag, message, phrase, link, colors (four rose colours), stars, density and speed. An individual project can override settings. Use six-digit hex for color, positive density and speed multipliers, featured for the badge and visible:false to hide a project. Regenerate pages after changes with `node build.mjs`. A hidden entry loses its generated index on rebuild. Remove obsolete route folders when permanently deleting or renaming entries. Keep slugs unique.

1. Add an object such as `{slug:'orbit-study',title:'Orbit Study',description:'Tap to reset the orbit.',color:'#67daff',featured:false}` to projects.
2. Create creative-lab/orbit-study/scene.mjs with the following working scene.

```js
import {stars,glow} from '../math.mjs'
export default function orbit(s){
  const sky=stars(s)
  let start=0
  s.action=()=>{start=s.t}
  s.reset=()=>{start=0}
  return ()=>{
    sky()
    const angle=s.t-start
    glow(s.c,.32*Math.cos(angle),.21*Math.sin(angle),.09,s.color)
  }
}
```

3. Run `node build.mjs` and open /creative-lab/orbit-study/. Test the gallery, a direct reload, tap, Enter, pause, replay, phone rotation and reduced motion.
4. The host in creative-lab/run.mjs owns time, scaling, pointer input, audio and visibility. Use s.t in seconds, s.x and s.y in scene units, s.hit for last tap time, s.size for pixels per unit, s.w and s.h for CSS dimensions, and s.preview for a lower-cost gallery rendering. The origin is near the centre. One unit spans the smaller available dimension. Keep per-instance resources inside the factory and avoid extra frame loops. Use s.density for particle budgets. Return a draw function that works on its first frame, including when paused.
5. The bouquet has a custom template in creative-lab/bouquet.template and a Three.js renderer in eternal-bouquet/script.js. The gallery and WebGL fallback share its lighter Canvas scene. Its GPU version uses seven layered flowers with 2,048 text instances per petal before device scaling. Slow frames reduce resolution and instance count. Touch or drag to rotate, pinch or scroll to zoom and tap to release hearts. The other scenes use Canvas 2D with projected spatial coordinates where appropriate. AI Particle Sculpture uses mathematical shapes and runs locally without a model or API.

## Browser checks

Use a current browser with JavaScript enabled. Audio starts only after pressing Sound. Full screen uses the browser API where available and a distraction-reduced layout otherwise. Reduced motion starts scenes paused. Copying falls back to a selectable URL if clipboard access is unavailable. The included lab.png is a social preview only. All gallery and experience animations are drawn at runtime.

## Certification page logos

The logo rail reads the current certification rows. Keep the ids list in providers.js in the same order as those rows. The Industry tab lists companies followed and does not indicate employment or endorsement. Drag horizontally, use the arrows or swipe. When a category fits on screen the arrows advance to another category. The provider carousel lives on /certifications/.

The marks folder contains third-party trademarks for identification. CompTIA, ISC2, INE and EC-Council graphics came from their public websites. Google, AWS, Microsoft, Cloudflare, Okta and Splunk use the gilbarbara/logos collection on GitHub. Cisco uses Cisco_logo_blue_2016.svg from Wikimedia Commons. The remaining industry icons came from the public company favicon listings through Google S2. All are served locally.

## Three-mode edition

Run `node build.mjs` from this folder before publishing. This uses only built-in Node modules. It regenerates the motion gallery, its eight pages and content.mjs. The build checks that the Work index contains the project titles, stacks and architecture entries present in the portfolio. Keep the website at the root of its domain.

- / is the portfolio. Press Cmd+K or Ctrl+K for the command menu. Alt+1, Alt+2 and Alt+3 change modes. Recruiter Mode opens the compact résumé. The original Download Resume control creates a text file.
- /work/ is the work archive. Each detail has a fragment such as /work/#case-1. Browsers can bookmark and revisit these routes. Grid, List and Gallery use the same filters. GitHub repositories load only after a visitor clicks the button. The browser reads the linked public account directly, with no token. The list does not claim a connection to a particular case study.
- /lab/ lists five rooms. Deep links use /lab/#room/experiment. Shift+? opens the constellation game. The creative coding room links to /creative-lab/ and all previous direct links still work.
- /404.html is the static error page. Python's development server uses its own error response for arbitrary missing paths.

### Change professional content

Edit the Person JSON-LD and visible portfolio text in portfolio.template together. Keep résumé lines, translated labels and credential rows consistent. The archive generator uses the Person record, certification titles and project articles. Do not edit generated content.mjs directly.

To add a case, copy a complete project article in portfolio.template after the last project. Keep the project class, idx paragraph with a status-tag, h3, desc, image and alt, stack spans, domain dd and architecture list. Give data-arch, aria-controls and the architecture div a matching unique ID. Add corresponding entries to groups and goals in archive.mjs. Append cases to keep existing numbered links stable. The film strip selects entries marked In Development. Run the build, check the new case and both layouts, and confirm all evidence before changing its status. The current illustrations are decorative. Individual code links and screenshots should be supplied before attributing them to any named project.

### Add a Lab exercise

Append an entry to lab/studies.mjs using security, ai, network, art or play. For example

~~~js
play('counter','Counter','Press the button to count.',
  'A closure stores the count for one session.',
  buttons('Add one'),(el,out,signal,still)=>{
    let n=0
    all(el,()=>out(String(++n)))
  })
~~~

Open /lab/#play/counter. Use unique, lowercase slugs. The host supplies instructions, technology notes, reset, fullscreen and exit. Keep HTML literals developer-authored. Use out or textContent for input. The host aborts the signal and replaces the container on reset or navigation. Register timer cleanup on the signal or return a cleanup function. The animate helper handles cancellation and reduced motion. For standalone artwork use the projects.mjs workflow above. Add a method string to explain its algorithm.

### Asset and source notes

The existing personal photograph is assets/a62096607f.jpeg. Add a professional portrait by changing the .snow image in portfolio.template and updating alt text. Keep the personal photograph on the homepage only. Append button and image pairs inside .photo-row for additional approved images. The current technical imagery predates this redesign and has not been verified as documentary photography.

Professional contact remains a mail link, copy button and social profiles. There is no submission backend or stored contact data. The educational terminal uses an in-memory directory. The portfolio assistant is a keyword retrieval system, not a hosted LLM. The neural network uses fixed weights and the nearest-neighbour classifier uses synthetic points.

## Standalone portfolio pages

Edit portfolio.template and run `node build.mjs`. The pages.mjs generator creates the homepage, /about/, /skills/, /certifications/, /contact/, /command/, /intelligence/ and /projects/. Do not edit their generated index.html files directly. Keep section marker comments intact. The fixed midnight palette applies to the portfolio. Work and Lab retain their separate appearance controls. The interactive globe is on About. The dashboards load only on their own routes.

## Homepage highlights

The homepage combines a one-photo introduction, rotating globe, auto-scrolling logos, security preview, skills, work, Lab portal and contact links. The dedicated routes remain in place. Edit landing.template and home-footer.template for the new content, landing.css for layout and landing.mjs for the local assistant and feeds. Rebuild with Node after template changes. The assistant matches questions against curated portfolio facts, with no chat service or transmitted questions. Update its availability answer if your job search changes.

Only the homepage carousel uses repeated display copies for seamless movement. The count comes from the original certification records. The carousel stops on hover, keyboard focus or pause. With reduced motion the logos are manually browsable. The controls on the full certification page keep the original swipe behaviour.

The animated map illustrates network traffic. It does not locate real incidents. The preview checks a public CISA KEV mirror and the original news feed through RSS2JSON when scrolled near the viewport. When unavailable it identifies the saved catalogue and links to the full news page. Review the date and original sources before relying on a saved entry. The command terminal also accepts lab and orbit.
