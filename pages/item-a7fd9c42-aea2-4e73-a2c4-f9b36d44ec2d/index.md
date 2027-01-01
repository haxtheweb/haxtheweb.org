Drupal gives you parts to build a system from. Many Drupal sites ended up being pages, a few lists and a form, with a team to keep it all upgraded. If that is yours, HAX is a smaller thing to own. If you built an application, read the gaps first.

<grid-plate layout="1-1"><div slot="col-1"><h3>A good time to move if</h3><ul><li>Your site is mostly pages, news, events and contact forms.</li><li>A major version upgrade is coming and you would rather not.</li><li>Editors find the forms hard, and want to write on the page itself.</li></ul></div><div slot="col-2"><h3>Wait if you need</h3><ul><li>Many roles, or rules on who may see or edit which field.</li><li>Approval steps between editors.</li><li>Drupal Commerce, or the same pages in several languages.</li></ul></div></grid-plate>

What you have, and what it becomes
----------------------------------

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Drupal and HAX, part by part</caption><thead><tr><th>In Drupal</th><th>In HAX</th></tr></thead><tbody><tr><th>Basic pages, articles, books</th><td>Pages in an outline. The outline is the menu.</td></tr><tr><th>Content types with fields of their own</th><td>A plugin with its own kind of record. <code>hax port scaffold</code> writes the start of one from a module.</td></tr><tr><th>Paragraphs and Layout Builder</th><td>Blocks in the HAX editor.</td></tr><tr><th>Views</th><td>The Views plugin: lists, grids and tables of pages and records, and CSV, JSON and RSS.</td></tr><tr><th>Blocks and regions</th><td>Regions: header, sidebars, above and below the content, and two for the footer. Rules such as "only on these pages" come along.</td></tr><tr><th>Taxonomy</th><td>Tags.</td></tr><tr><th>Theme</th><td>A HAX theme with your colors, typefaces and logo, or one HAX has. There are themes on USWDS and Bootstrap.</td></tr><tr><th>URL aliases and Pathauto</th><td>Page addresses are made from titles, and you can change them.</td></tr><tr><th>Configuration in YAML</th><td>A plugin's settings and records are files in the site's folder.</td></tr></tbody></table></editable-table>

Your modules
------------

We looked at 102 of the most used Drupal modules and themes. For 83 of them there is nothing left to do: HAX does it, a HAX plugin does it, or HAX has no need of it. HAX does part of what 14 do, and does not do 5 yet. These are some of the best known.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Well known Drupal modules</caption><thead><tr><th>Module</th><th>In HAX</th></tr></thead><tbody><tr><th>Pathauto, Metatag, Redirect, Simple XML sitemap</th><td><strong>Built in.</strong> Addresses, titles, redirects and the sitemap are written with the site.</td></tr><tr><th>Paragraphs</th><td><strong>Built in.</strong> Each kind you made is a block HAX has, or a template.</td></tr><tr><th>Token, Chaos Tool Suite, Entity API, Libraries API</th><td><strong>Not needed.</strong> They are there for other modules.</td></tr><tr><th>Admin Toolbar, Gin Admin Theme, Module Filter</th><td><strong>Not needed.</strong> They improve Drupal's own admin screens.</td></tr><tr><th>Views (for Drupal 7), Views data export</th><td><strong>A HAX plugin.</strong> Views.</td></tr><tr><th>CAPTCHA, Honeypot, reCAPTCHA</th><td><strong>A HAX plugin.</strong> Forms checks for robots quietly, with no puzzle and no outside service.</td></tr><tr><th>Scheduler</th><td><strong>A HAX plugin.</strong> Publish scheduler.</td></tr><tr><th>Webform</th><td><strong>Partly.</strong> Contact, sign-up and survey forms, with pages, conditions and sums. No file uploads and no payments. Forms and submissions can come along.</td></tr><tr><th>Search API</th><td><strong>Partly.</strong> The site has its own search. No facets, and no outside search server.</td></tr><tr><th>Feeds</th><td><strong>Partly.</strong> Files are imported once. Nothing pulls in content on a schedule.</td></tr><tr><th>External Authentication</th><td><strong>Not yet.</strong> HAXiam signs people in with an organization's accounts. HAX on its own does not.</td></tr><tr><th>Field Permissions, View Unpublished</th><td><strong>Not yet.</strong> One kind of editor per site for now. <a href="https://github.com/haxtheweb/issues/issues/2479">Roles are on our list</a>.</td></tr><tr><th>Commerce</th><td><strong>Not yet.</strong> No shop yet. <a href="https://github.com/haxtheweb/issues/issues/2090">A button that leads to a payment page is on our list</a>.</td></tr></tbody></table></editable-table>

To check all of yours, point at the folder they are in:

Your own modules too: `hax port scan web/modules/custom` says what each one adds and what that becomes in HAX.

This reads names and files. It runs nothing from your old site and sends nothing anywhere.

What HAX does not do yet
------------------------

Better to know now than after the move.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Not in HAX yet</caption><thead><tr><th>If you use</th><th>Where it stands</th></tr></thead><tbody><tr><th>Roles, field access and approval steps</th><td>One kind of editor per site for now. <a href="https://github.com/haxtheweb/issues/issues/2479">Roles are on our list</a>. There is no approval flow.</td></tr><tr><th>Commerce and paid forms</th><td><a href="https://github.com/haxtheweb/issues/issues/2090">A button that leads to a payment page is on our list</a>.</td></tr><tr><th>Several languages</th><td><a href="https://github.com/haxtheweb/issues/issues/3555">On our list</a>.</td></tr><tr><th>Rules and other automation</th><td>HAX can tell other systems about a change (webhooks). You cannot set up rules in HAX.</td></tr><tr><th>Single sign-on</th><td>Through HAXiam, for institutions. Not in HAX on its own.</td></tr></tbody></table></editable-table>

Move it
-------

You need the [HAX command line tool](get-started). Not comfortable there? Paste this page into an AI agent and ask it to do the steps with you, or ask in the [community](community).

Every step reads the old site and none changes it. Keep it up until the new one is right.

Is your site one Drupal book? **Import** in HAX takes its address, with no command line.

<ddd-steps-list><ddd-steps-list-item title="Read the look, and the places for content"><p>The first line reads the colors, typefaces and logo of your live site. With a copy of your theme (and its base theme beside it), the second adds its structure: its regions become HAX regions.</p><code-sample copy-clipboard-button="" type="bash"><template>hax blueprint scan https://example.gov --design brand.json
hax port theme web/themes/custom/my_theme --design brand.json</template></code-sample><p>No copy of it? Leave the second line out.</p></ddd-steps-list-item><ddd-steps-list-item title="Make the site"><p>This reads your live site and makes a HAX site from it, with that look:</p><code-sample copy-clipboard-button="" type="bash"><template>hax blueprint convert https://example.gov --site my-site --design brand.json --max 500</template></code-sample><p>HAX reads 40 pages unless you say more with <code>--max</code>.</p></ddd-steps-list-item><ddd-steps-list-item title="Fill the regions"><p>With a copy of the database, your own blocks and smaller menus go where they were. Anything only signed-in people could see stays behind:</p><code-sample copy-clipboard-button="" type="bash"><template>drush sql:dump &gt; old-site.sql
hax port regions old-site.sql --theme web/themes/custom --from https://example.gov --into my-site</template></code-sample><p>It says what it put where, and what is left for you. The footer came with the pages, so it is not brought twice.</p></ddd-steps-list-item><ddd-steps-list-item title="Bring the webforms"><p>This writes a file. Turn on Forms for the new site, open its screen and choose Import, then put each form on its page:</p><code-sample copy-clipboard-button="" type="bash"><template>hax port records old-site.sql --to forms</template></code-sample><p>The database has private things in it. Delete your copy when you are done.</p></ddd-steps-list-item><ddd-steps-list-item title="Look at it"><p>Open the site with its editor:</p><code-sample copy-clipboard-button="" type="bash"><template>cd my-site
hax serve</template></code-sample><p>When it is right, <a href="hosting">pick where to publish it</a>.</p></ddd-steps-list-item></ddd-steps-list>

What to expect
--------------

*   **Your words, pictures and page order come over.** The report says how much of each page did, and names what to look at.
*   **Most addresses stay the same.** Ones that end in `.php` or `.html`, or have a question mark in them, get a new one. Links between your own pages are fixed for you. For links from elsewhere, add `--format json` to the convert command to get the list, and enter them on the site's Redirects screen.
*   **The look is close, not the same.** Colors, typefaces, logo and menu carry over onto a HAX theme that is accessible and has a dark mode. It is not a copy of your old theme.
*   **Things a program made have to be made again.** A list of the latest news becomes a Views list, a shop page does not come over.
*   **Layout Builder sections come over as pages look, not as sections.** Blocks with fields of their own besides a body have to be made again.
*   **Accounts and roles stay behind.**
*   **Forms need a live site.** A plain-file copy has nobody to send answers to. Host the site on PHP or Node if it has forms.
*   **No database, and no updates to chase for dozens of plugins.** The new site is a folder of files. Back it up by copying it. It runs on the same kind of PHP hosting, on Node, or as plain files on a free host.

Ask about anything that is missing
----------------------------------

A plugin that is not in our list, or an answer that is wrong, is worth telling us about: [open an issue](https://github.com/haxtheweb/issues/issues). The answers are kept as data that anyone can add to, in [the HAX command line tool](https://github.com/haxtheweb/create/tree/main/src/lib/port). See also [how HAX and Drupal compare](compare) and [everything HAX imports](migrate). Last checked January 2027.