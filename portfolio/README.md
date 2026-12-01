# Rahul Kumar Gautam — Personal Portfolio

Responsive personal portfolio built with HTML, CSS and vanilla JavaScript.

## What's included
- Animated responsive portfolio with circular profile photo
- About, technical skills, education and contact sections
- Education: B.Tech IT, admission in May 2025, second year / third semester, expected graduation in 2029
- Mobile contact link and direct **Call Me** buttons: +91 91203 92278 (tap to call from a compatible device)
- Four certificate cards with the uploaded original certificate images
- Click any certificate image or "View Certificate" to open the full-size original
- Print-ready resume: click **Download Resume** and choose **Save as PDF** in the browser print dialog
- Projects section intentionally marked **in progress**; no unfinished or sample projects are presented as completed
- GitHub and LinkedIn profile links

## Run locally in VS Code
1. Extract the ZIP file.
2. Open the `portfolio` folder in VS Code.
3. Install the **Live Server** extension if needed.
4. Right-click `index.html` → **Open with Live Server**.

The page uses Google Fonts from the internet. The rest of the site is static and does not require a backend.

## Certificates included
1. **GEN AI NASSCOM** — assessment completion certificate issued by SFJ; dated 30 November 2026.
2. **Career Guidance Webinar** — Skill Dunia Edutech; dated 16 March 2026.
3. **Dandiya Raas 2026** — participation in Dainik Jagran Inter-Institutional Dandiya Dance Competition; 17–18 October 2026, Lucknow.
4. **Prabandhan 6.0** — certificate shows second position in the Allie Point Competition; SRM Business School; 1 October 2026.

Certificate files are in `assets/certificates/`. They are image files (not PDF files) as uploaded in the chat. The wording above follows the visible certificate text; check spelling of the handwritten event name against the original if you want to refine it.

## Add projects later
When each project is complete, add a project card in the `#projects` section of `index.html`. Recommended fields:
- Project title and 2–3 sentence description
- Technology tags
- Screenshot saved in `assets/projects/`
- GitHub repository URL
- Live demo URL (for example, GitHub Pages)

Do not add a project as completed until its code is published and tested. For a screenshot, add an image element inside the project card, for example:

```html
<img src="assets/projects/project-one.png" alt="Screenshot of Project One">
```

## Resume
The **Download Resume** button opens the browser print dialog with a clean one-page resume layout. Select **Save as PDF**. The resume contains the provided details: name, mobile number, email, education (B.Tech IT, admission May 2025, second year / third semester, expected graduation 2029), skills, profile links and the four certificates. Grades, experience and verified project links can be added when available.

## Before publishing
- Test all links and the mobile menu.
- Review certificate details and dates.
- Replace or update profile photo if needed.
- Add completed project links and screenshots when ready.
- Keep personal/sensitive details off the public site unless you intend to publish them.


### Latest UI polish
- Unified hover lift, glow and light-sweep animation across the main action buttons.
- Redesigned the Download Resume button with a gradient finish and download icon.
- Added a matching hover treatment to the Contact panel and contact actions.
