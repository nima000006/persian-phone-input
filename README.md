# Persian Mobile Input
A local-first React and TypeScript demo for Iranian mobile input. Persian, Arabic-Indic, and ASCII numerals can be typed or pasted. Common separators and bidi marks are ignored, and the caret is mapped back to the edit location. International output uses E.164. Validation checks format only, not assignment, carrier, ownership, or SMS reachability. No server, network submission, telemetry, account, or SMS is included.

## Run locally

    npm ci
    npm run dev
    npm test
    npx playwright install chromium
    npm run test:browser
    npm run build

To use an installed Chromium binary, set the PLAYWRIGHT_CHROMIUM_EXECUTABLE environment variable to its path. Mobile Chromium tests are browser emulation; they do not prove physical Android/iOS clipboard or keyboard behavior.

The React component lives in src/PhoneInput.tsx, with pure input conversion and format checks in src/phone.ts. The example numbers are input fixtures only; do not call or text them.
