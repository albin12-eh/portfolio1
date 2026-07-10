/// <reference types="node" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vite.dev/config/
//
// `base` matters for GitHub Pages project sites, which serve from
// https://<user>.github.io/<repo>/ rather than the domain root.
//
//  - Vercel / custom domain / GH Pages *user* site  → base = "/"
//  - GH Pages *project* site                         → base = "/<repo>/"
//
// The workflow sets GH_PAGES=true, so we switch the base automatically.
// Change "portfolio" to your actual repository name.
const REPO = 'portfolio1';
const isGithubPages = process.env.GH_PAGES === 'true';
export default defineConfig({
    plugins: [react()],
    base: isGithubPages ? `/${REPO}/` : '/',
});
