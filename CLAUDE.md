# Honu Break

Single-file Three.js game: all source is in `index.html`. `npm run build` bundles it with Three.js into `dist/honu-break.html`, the offline file players download.

It must run well on a MacBook Air: keep per-pixel shader work low, and keep the automatic resolution scaling working.

## Git and authorship
- Never list Claude or Anthropic as an author, co-author or contributor. No `Co-Authored-By` trailers, "Generated with" lines or similar in commits, pull requests, tags or release notes.
- Commit with the repo's configured git identity (the owner's GitHub no-reply address). Don't change it.

## Release every iteration
After each completed change to the game, without being asked again:
1. Run `npm run build` and check that the built game still runs (load, steer, jump, wipeout, restart).
2. Commit and push to `main`.
3. Publish the next alpha as a GitHub pre-release with `dist/honu-break.html` attached. Increase the last number each time: `v0.1.0-alpha.1`, `v0.1.0-alpha.2`, ...

```sh
gh release list --limit 1
git push origin main
gh release create v0.1.0-alpha.N dist/honu-break.html --target main --prerelease --title "v0.1.0-alpha.N" --notes "What changed"
```
