# Plan: Auth Login/Signup Forms

## Context
The repo (`spec-dev-workflow`) is currently empty aside from `.claude/` and `_specs/` — this is a full greenfield build. The spec at `_specs/auth-login-signup-forms.md` calls for `/login` and `/signup` pages, each with an email field, a password field with a "hide password" icon toggle, a submit button (labeled "Login" or "Sign Up"), and an easy way to switch between the two forms. Submitting a form should only `console.log` the entered values for now — there's no backend yet. The goal here is to stand up the whole project (no existing tooling to build on) and implement these two forms cleanly and simply.

Confirmed stack decisions:
- React + Vite + React Router (client-side SPA)
- TypeScript (`.tsx`)
- Tailwind CSS v4 (via the `@tailwindcss/vite` plugin — no separate `tailwind.config.js`/`postcss.config.js` needed)
- Vitest + React Testing Library for tests
- `lucide-react` for the password show/hide icon (`Eye` / `EyeOff`)

## Project Scaffolding

### Dependencies
```
dependencies:      react, react-dom, react-router-dom, lucide-react
devDependencies:    vite, @vitejs/plugin-react, typescript,
                    tailwindcss, @tailwindcss/vite,
                    vitest, @testing-library/react, @testing-library/jest-dom,
                    @testing-library/user-event, jsdom, @types/react, @types/react-dom
```

### Files to create
```
package.json              # "type": "module", scripts: dev/build/preview/test
tsconfig.json             # standard Vite React TS config
tsconfig.node.json        # for vite.config.ts itself
vite.config.ts            # react() + tailwindcss() plugins, test: {...} (jsdom env, setupFiles)
index.html                # root div, script tag to /src/main.tsx
.gitignore                # node_modules, dist
src/
  main.tsx                # createRoot, <BrowserRouter><App/></BrowserRouter>
  index.css               # @import "tailwindcss";
  App.tsx                 # <Routes>: "/" -> redirect to /login, "/login", "/signup"
  pages/
    LoginPage.tsx          # <AuthForm mode="login" />
    SignupPage.tsx          # <AuthForm mode="signup" />
  components/
    auth/
      AuthForm.tsx          # shared form component (see below)
tests/
  setup.ts                 # imports '@testing-library/jest-dom'
  AuthForm.test.tsx         # rendering, password toggle, submit logging (both modes)
  navigation.test.tsx       # switching login <-> signup via the link
```

## Component Design

**One shared `AuthForm` component**, parameterized by a `mode: 'login' | 'signup'` prop, instead of two separate components. The two forms are identical in fields, layout, and behavior — differing only in copy (heading/button label) and which route the "switch" link points to. A single parameterized component avoids duplicating the state/handlers for a feature this small.

`AuthForm.tsx` responsibilities:
- Local state via `useState`: `email`, `password`, `showPassword` (defaults to `false`, i.e. masked)
- Copy derived from `mode`:
  - `login` → heading/button "Login", switch link "Don't have an account? Sign Up" → `/signup`
  - `signup` → heading/button "Sign Up", switch link "Already have an account? Login" → `/login`
- `handleSubmit`: `e.preventDefault(); console.log({ email, password });` — no navigation, no network call
- Password input: `type={showPassword ? 'text' : 'password'}`, paired with a `type="button"` toggle (critical — must not be `type="submit"` or it'll submit the form) rendering `lucide-react`'s `Eye`/`EyeOff` icon, with an `aria-label` ("Show password" / "Hide password") for accessibility and test queries
- Switch-form link uses React Router's `<Link>` (not `<a href>`) so navigation stays client-side (no full page reload), directly satisfying the spec's "easily switch between forms" requirement

`LoginPage.tsx` / `SignupPage.tsx` stay trivial wrappers (`<AuthForm mode="login" />` / `<AuthForm mode="signup" />`), following the standard "route = page component" pattern.

Because `/login` and `/signup` mount separate `AuthForm` instances, React unmounts/remounts the form on navigation — so fields naturally clear when switching forms, with no extra state-management code needed.

## Routing

`App.tsx` uses React Router's declarative JSX API (`<Routes>`/`<Route>` — no data router needed, since there's no data loading here):
```
"/"        -> redirect to "/login"
"/login"   -> LoginPage
"/signup"  -> SignupPage
```

## Testing

`vite.config.ts` test block: `environment: 'jsdom'`, `setupFiles: './tests/setup.ts'` (Vitest's default include glob already picks up `./tests/*.test.tsx` with no extra config).

Any test rendering `AuthForm` (directly or via a page) must wrap in `<MemoryRouter>`, since it renders a `<Link>`.

- `tests/AuthForm.test.tsx`: renders each mode inside `MemoryRouter`, asserts correct fields/heading/button label; clicks the toggle and asserts the password input's `type` flips `password` → `text` → `password`; fills fields and submits, asserting `console.log` was called with the entered `{ email, password }`.
- `tests/navigation.test.tsx`: renders the full `<App>` in `MemoryRouter initialEntries={['/login']}`, clicks the switch link, asserts the signup form now renders (and vice versa from `/signup`).

## Verification
1. `npm install`
2. `npm run dev` — manually visit `/login` and `/signup`, confirm fields render, password toggle works, submit logs `{ email, password }` to the browser console, and the switch link navigates between forms without a full reload.
3. `npm run test` — confirm all Vitest suites pass.
4. `npm run build` — confirm a production build succeeds with no TypeScript errors.

## Outcome
Implemented as planned, with two adjustments made during implementation:
- `react-router-dom` was bumped to v7 and `vitest` to v4 to resolve moderate/high/critical audit vulnerabilities in the originally planned v6/v2 versions (no code changes needed — the declarative Routes/Route/Link/Navigate API is unchanged).
- Verified end-to-end in a real headless browser (Playwright) rather than relying on tests alone: confirmed rendering, password toggle, console-logging on submit, and reload-free navigation between `/login` and `/signup`.
