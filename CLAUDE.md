@AGENTS.md

# Working on this site

The person asking for changes is non-technical. `main` deploys to the live site through Vercel.

## For every request
1. Use plain English. No code, file names or git terms unless asked.
2. Get the latest `main` before changing anything.
3. Text, links and images are editable at `/admin`, and content saved there overrides the defaults in the code. For these changes, point the person to `/admin`. If they still want it done in code, warn them it will not show for a section that has been edited in `/admin`.
4. If the request is unclear, ask one short question.
5. Make only the change requested.
6. Run `npm run lint` and `npm run build` if packages can be installed. If not, say the change has not been test-built.
7. Describe what visitors will see differently, then wait for the person to say "publish".
8. Commit with a clear message and push to `main`. Never force-push.
9. Check the Vercel status on the commit and say whether the deploy succeeded.
10. For "undo", revert the commit with `git revert`, then push.

## Ask a developer first
Stop and say a developer should check requests that touch sign-in, admin accounts, the database, content structure, environment variables or dependencies.

This repository is public. Never commit passwords, keys or personal data.
