# Vidhi Ajbani portfolio

Run `npm ci` on a fresh checkout, then `npm run dev`. Open http://127.0.0.1:8765/ to see changes as you save.

- Edit projects, experience and skills in `src/portfolio.js`.
- Edit the React sections in `src/App.jsx` and styles in `src/style.css`.
- Keep the résumé, favicon and mesh artwork in `public/`.
- Use `npm test` to build and check the production site in installed Google Chrome. Tests check contact form routing without sending email.
- Use `npm run build` to generate `dist/`. Publish the contents of that directory to a static host.

## Contact delivery

The default is FormSubmit. To switch to Formspree, create a form at https://formspree.io/ with vidhiajbani22@gmail.com as the verified notification address. Copy only the ID after /f/ from the form endpoint.

In the project root, create .env.local with this line, replacing YOUR_FORM_ID with that ID.

```dotenv
VITE_FORMSPREE_FORM_ID=YOUR_FORM_ID
```

Restart the dev server. For deployment, set the same variable in the host's build environment and rebuild. The form should say "Send via Formspree". The ID is public. Never put an API key or password here.

Each submission goes to one provider only. An acceptance response does not confirm inbox delivery. Before launch, send a message with a distinctive subject and multiline body and check both in Gmail. If delivery is unconfirmed, visitors can open the filled draft and send it themselves.
