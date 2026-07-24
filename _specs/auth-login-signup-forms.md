# Spec for auth-login-signup-forms

branch: claude/feature/auth-login-signup-forms

## Summary
Add authentication forms to the `/login` and `/signup` pages. Both forms collect an email and password, allow the user to toggle password visibility, and submit via a labeled button ("Login" or "Sign Up"). For now, submitting a form does not call any backend — it only logs the submitted form details to the console. Users should be able to easily switch between the login and signup forms (e.g. via a link or toggle), without needing a full page reload if possible.

## Functional Requirements
- `/login` page displays a login form with:
  - Email input field
  - Password input field
  - A "hide/show password" icon/button that toggles the password field's visibility
  - A submit button labeled "Login"
- `/signup` page displays a signup form with:
  - Email input field
  - Password input field
  - A "hide/show password" icon/button that toggles the password field's visibility
  - A submit button labeled "Sign Up"
- Both forms share the same layout and behavior, differing only in labeling/copy and submit action.
- On submit, the form logs the collected field values (email, password) to the console instead of sending them to a server.
- Each form provides a clearly visible link or control to switch to the other form (login ↔ signup), so a user can move between the two without confusion.
- The password visibility toggle defaults to hidden (masked) password text, and switches to plain text when toggled on, and back when toggled off.

## Possible Edge Cases
- User submits the form with empty email and/or password fields.
- User submits the form with an email in an invalid format (e.g. missing "@").
- User toggles password visibility multiple times in a row.
- User switches between login and signup forms after partially filling one out — should the other form retain, clear, or ignore that data?
- User submits the form multiple times in quick succession (e.g. double-clicking submit).
- Very long input values in email or password fields.
- Navigating directly to `/login` vs `/signup` via URL versus via the in-app switch link.

## Acceptance Criteria
- [ ] Visiting `/login` renders a form with email, password, hide-password toggle, and a "Login" submit button.
- [ ] Visiting `/signup` renders a form with email, password, hide-password toggle, and a "Sign Up" submit button.
- [ ] Clicking the hide-password icon toggles the password field between masked and plain text.
- [ ] Submitting either form logs the entered email and password values to the console and does not navigate away or hit a backend endpoint.
- [ ] Each form includes a visible way to switch to the other form, and using it correctly displays the other form.
- [ ] Switching forms updates the page/URL appropriately (e.g. `/login` ↔ `/signup`) if routing is used.

## Open Questions
- Should switching between login and signup forms use client-side navigation (no full page reload), or is a standard page navigation between `/login` and `/signup` acceptable?
- Should any client-side validation (e.g. required fields, basic email format check) be shown before allowing submit, or should invalid submissions still log to console as-is?
- Should form field values be cleared when switching between login and signup, or preserved if the user switches back?
- Is there an existing design system, icon set, or component library in this project that the hide-password icon and form styling should follow?
- Should the password field have any minimum length or complexity hint, even though there's no real authentication yet?

## Testing Guidelines
Create a test file(s) in the ./tests folder for the new feature, and create meaningful tests for the follow cases, without going to heavy:
- Rendering the login form on `/login` with all expected fields and the "Login" submit button.
- Rendering the signup form on `/signup` with all expected fields and the "Sign Up" submit button.
- Toggling the hide-password icon correctly switches the password input's visibility/type.
- Submitting a form with sample email/password values results in those values being logged to the console (and not sent anywhere else).
- Using the switch control on the login form navigates to/renders the signup form, and vice versa.
