# Personal DevTools workbook — candidate-owned evidence
**Not completed.** The exercises are deliberate faults in the isolated V7 training page, not undisclosed bugs in the live shop. AI created fixtures and automated checks. Perform, document and commit your own repairs before claiming hands-on DevTools experience.

## Setup (Windows, PowerShell)
```powershell
git clone https://github.com/bharathprabha1/form-field-storefront.git
cd form-field-storefront
git switch engineering-v7
git switch -c bharath-devtools-practice
npm ci
npm run serve
```
Open http://localhost:8080/engineering/lab.html in Google Chrome. Press Ctrl+Shift+I. Keep the original V7 branch intact. Create `docs/v7/personal/` for your screenshots and findings. Do not expose personal browser tabs or sensitive information.

## 1. Elements + responsive debugging (15 minutes)
- Open Device Toolbar (Ctrl+Shift+M). Set 320 CSS px. Inspect the frame and .sample-grid in Elements > Styles and Computed.
- Capture the horizontal scrollbar and fixed width rule. Observe the lab's clientWidth/scrollWidth.
- Disable the width rule in Styles and verify no overflow. In your editor change the faulty rule in `dist/engineering/studio.css` to `width:100%; min-width:0`. Reload. Check 320/375/768 widths and capture the final Computed panel.
- The page has a repaired toggle for comparison. Testing it alone is not a source fix.
- Commit the change on your personal branch, e.g. `git add dist/engineering/studio.css` then `git commit -m "Fix practice grid overflow"`.

## 2. Network debugging (15 minutes)
- Open Network, Preserve log, Disable cache, filter Fetch/XHR and click Request missing JSON. Capture the actual 404 and Initiator tab. Find the pathname in lab.js.
- Inspect Response and Headers. Change the faulty button's path to ../data/products.json in lab.js. Reload, request again, and inspect the 200 response and array of four items. Capture before and after and record the actual request duration.
- On the actual store page (not lab), observe the products.json request. Use Network request blocking for just *products.json and reload. Confirm the error state. Remove the block and hit Retry. This is a deliberate fault injection, not a production outage.
- Commit only your intended source changes. The original V7 tests expect the deliberate broken fixtures; don't weaken them on the original branch. On your personal branch, update or add tests to reflect your actual fixed behavior.

## 3. Console + Sources (15 minutes)
- Open Console and click Run faulty handler. Capture the error and stack. Click the stack link to Sources, add a breakpoint, trigger the handler again, and inspect the null querySelector result.
- Repair #console-statuz to #console-status in lab.js, reload, confirm the text changes and no error is emitted. Screenshot Console and Sources. Commit the fix.

## 4. Performance (20 minutes)
- In Performance, start recording, click Run blocking task, wait for completion, stop. Inspect the Main track, find the long event task, select it and record duration plus scripting time.
- Repeat for the non-blocking timer. Record actual Main-thread task differences, not just elapsed wall time. The duration target is ~180ms in both cases but CPU occupation is different.
- On the actual storefront run a separate cold-load trace at 375px with DevTools Disable cache. Note FCP/LCP markers, waterfall, largest assets, blocking tasks, and any layout shifts. Repeat three times under same network/CPU setting; report median. Export a trace if comfortable (inspect locally for private data before sharing).
- Optional run Lighthouse three times with mobile preset and compare to historical automated Lighthouse results. Do not present local and CI scores as the same environment.

## Fill this in yourself
| Case | Date / browser / viewport | Symptom & measured before | Root cause | Actual change | Measured after | Screenshot filenames | Commit |
|---|---|---|---|---|---|---|---|
| Elements | Pending | | | | | | |
| Network | Pending | | | | | | |
| Console | Pending | | | | | | |
| Performance | Pending | | | | | | |

Record the browser version, local URL, and whether network or CPU throttling was active. Use git diff to inspect changes; push your personal practice branch after reviewing it. Do not modify main just to create a fault. Only after completion can you truthfully claim that you used Chrome DevTools to diagnose and fix the specific problems above. Never claim the automated captures were manual work.
