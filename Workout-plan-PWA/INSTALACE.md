# Týdenní workout plán – instalace do Androidu (PWA)

1. V původní aplikaci exportuj zálohu JSON a ulož ji soukromě (ne do GitHub repozitáře).
2. Na GitHubu vytvoř nový repozitář, například `workout-plan`. Pro bezplatný GitHub Pages zvol Public. Veřejný bude zdrojový kód, nikoli tvoje soukromé záznamy.
3. Rozbal ZIP. V repozitáři vyber Add file → Upload files a nahraj obsah ZIPu přímo do kořene repozitáře, včetně složky icons. Potvrď Commit changes. index.html musí být v kořeni, nikoli uvnitř další složky.
4. Settings → Pages → Build and deployment → Source: Deploy from a branch → main → / (root) → Save.
5. Po publikování otevři zobrazený HTTPS odkaz v Chromu na telefonu.
6. V nabídce ⋮ zvol instalaci aplikace (případně Přidat na plochu → Instalovat), potvrď. Po prvním online načtení a instalaci offline komponenty lze aplikaci otevřít i bez internetu. Vyzkoušej ji v režimu letadlo.
7. Importuj svou zálohu JSON v nové aplikaci.

Záznamy jsou v místním úložišti prohlížeče; nepřenášejí se automaticky ze starého HTML ani mezi zařízeními. Průběžně exportuj zálohy: vymazání dat webu či zařízení může smazat deník. Nezveřejňuj zálohu tréninkových záznamů na GitHubu.

## Pro vývoj
PWA má manifest, samostatný režim a service worker pro offline načtení. Při další úpravě offline souborů zvyš verzi CACHE v sw.js. Nové verze se aktivují po zavření starých otevřených instancí; otevři stránku online pro aktualizaci. GitHub Pages používá HTTPS; otevření index.html přímo jako file: funguje v původním režimu bez instalace a service workeru.

Původní zdrojový kód je pod MIT licencí. Test logiky: node test-logic.cjs.

Oficiální návody:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid
