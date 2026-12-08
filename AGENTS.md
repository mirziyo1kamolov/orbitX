<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application architecture
- Use the shared Orbit shell for education content routes so navigation and student context remain consistent.
- Keep demo course content in a browser-safe shared data module; practice and tutor interactions are session-only demonstrations until a real service is requested.
- Define visual roles and responsive layouts in the global design system; use the existing Button for all controls.
