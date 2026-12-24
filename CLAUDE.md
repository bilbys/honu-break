# Turtle Surf

Single-file Three.js game: everything is in `index.html`, with no build step.

## Git and authorship
- Never list Claude or Anthropic as an author, co-author or contributor. No `Co-Authored-By` trailers, "Generated with" lines or similar in commits, pull requests, tags or release notes.
- Commit with the repo's configured git identity (the owner's GitHub no-reply address). Don't change it.

## Release every iteration
After each completed change to the game, without being asked again:
1. Check that the game still runs (load, steer, jump, wipeout, restart).
2. Commit and push to `main`.
3. Publish the next alpha as a GitHub pre-release with `index.html` attached. Increase the last number each time: `v0.1.0-alpha.1`, `v0.1.0-alpha.2`, ...

```sh
gh release list --limit 1
git push origin main
gh release create v0.1.0-alpha.N index.html --target main --prerelease --title "v0.1.0-alpha.N" --notes "What changed"
```
