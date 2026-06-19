# Vidhilikit AI Tech — Base44 Upload Bundle

This folder is everything you put **into Base44**. (The Play Store `.aab` is generated *by* Base44
afterwards — you don't upload that here; see the last section.)

## What's in this bundle

| File | What it is | Where it goes in Base44 |
|------|------------|--------------------------|
| `index.html` | The complete working app (10 verticals, syllabus, AI notes, virtual courtroom, exams, certificate, EN/MR/HI). Deployment-ready with secure proxy support. | Import as the app, **or** paste into the Base44 AI chat as the source to rebuild, **or** load in a webview/iframe page. |
| `manifest.json` | PWA manifest (name, icons, theme) so it installs like an app. | Add to the app root; keep it next to `index.html`. |
| `icon-512.png` + sizes | App icons (incl. `icon-512-maskable.png`). वि mark, brand colours. | App icon / favicon, and the Play listing icon (use 512). |
| `feature-graphic-1024x500.png` | Play Store feature graphic. | Google Play listing (not needed inside the app). |
| `privacy-policy.html` | Privacy policy (DPDP + Play compliant). **Fill in the `[INSERT ...]` blanks.** | Add as a `/privacy` page in the app AND host it so you have a public URL for Play. |
| `ai-proxy-function.js` | Template backend function that hides your Anthropic key. | Create a Base44 **backend function** from this; add `ANTHROPIC_API_KEY` as a secret. |

## Step-by-step in Base44 (Builder plan)

1. **Bring the app in.** Easiest: open the Base44 AI chat and say *"Build my app from this HTML"* and paste
   `index.html`, or import it and add `manifest.json` + the icons alongside it.
2. **Wire up AI securely.** Create a backend function from `ai-proxy-function.js`. Add a **secret**
   `ANTHROPIC_API_KEY` with your Anthropic key. Copy the function's URL.
3. **Point the app at the proxy.** In `index.html`, near the top of the `<script>`, set
   `CONFIG.proxyUrl = "<your function URL>"`. Leave `apiKey` empty. (Without this, the Courtroom/Notes/Tutor
   won't run outside the preview — but syllabus, skills, exams and the certificate all work offline.)
4. **Add the privacy page.** Drop `privacy-policy.html` in as a page, fill the `[INSERT ...]` fields, and note
   its public URL — you'll need it for the Play listing and Data Safety form.
5. **Test on mobile** inside Base44's preview (try EN/MR/HI, run a courtroom round, complete an exam).

## Then: generate the Android app (done by Base44, not uploaded here)

6. **Publish → Mobile.** Base44 scans your app against Google's guidelines; use the AI chat to fix anything it
   flags.
7. **Download the store-ready bundle** (`.aab`) Base44 generates.
8. **Submit in Google Play Console** (one-time US$25 developer account): create the app, upload the `.aab`,
   add the icon + feature graphic + screenshots + the privacy-policy URL, complete the Data Safety form
   (declare: name stored locally; text sent to an AI provider), and roll out.

## Notes
- **Package id** suggestion: `tech.vidhilikit.app` (must be unique and permanent).
- **Push notifications** aren't supported by Base44 apps yet — don't promise them in the listing.
- Keep the certificate wording as "Foundation / not a licence to practise" (already in the app) to stay clear
  of bar-council holding-out rules.
