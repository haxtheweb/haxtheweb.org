Grav and HAX agree on the main thing: a site should be files you can read, with no database. Moving is less a rescue than a change of editor. You write on the page instead of in markdown, and pages are made of blocks that explain themselves to screen readers and search engines.

<grid-plate layout="1-1"><div slot="col-1"><h3>A good time to move if</h3><ul><li>People who do not write markdown have to keep the site up.</li><li>You want richer pages without writing Twig.</li><li>You want a site that also works as plain files on a free host.</li></ul></div><div slot="col-2"><h3>Wait if you need</h3><ul><li>To keep writing in markdown files.</li><li>Pages that come back by themselves from a git host.</li><li>Several languages, or pages for members only.</li></ul></div></grid-plate>

What you have, and what it becomes
----------------------------------

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Grav and HAX, part by part</caption><thead><tr><th>In Grav</th><th>In HAX</th></tr></thead><tbody><tr><th>Page folders and their numbers</th><td>Pages in an outline, in the same order.</td></tr><tr><th>Front matter: title, date, tags, published</th><td>Each page's title, dates, tags and whether it is published.</td></tr><tr><th>Markdown</th><td>HTML, edited on the page.</td></tr><tr><th>Modular pages</th><td>One page, with each module as a part of it.</td></tr><tr><th>Pages of a blog</th><td>The same pages under their listing page, newest first.</td></tr><tr><th>Twig in a page</th><td>Left out, and counted. Lists become the Views plugin.</td></tr><tr><th>Shortcodes</th><td>Blocks in the HAX editor. The words inside a shortcode are kept.</td></tr><tr><th>Flex objects</th><td>Records of a plugin. <code>hax port scaffold</code> writes the start of one.</td></tr><tr><th>Theme</th><td>A HAX theme. Your theme's colors and areas can carry over.</td></tr><tr><th>The Admin panel</th><td>The HAX editor, outline and workbench.</td></tr></tbody></table></editable-table>

Your plugins
------------

We looked at 31 well known Grav plugins. For 20 of them there is nothing left to do: HAX does it, a HAX plugin does it, or HAX has no need of it. HAX does part of what 9 do, and does not do 2 yet. These are some of the best known.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Well known Grav plugins</caption><thead><tr><th>Plugin</th><th>In HAX</th></tr></thead><tbody><tr><th>Admin Panel, SEO, Sitemap, SimpleSearch, Breadcrumbs</th><td><strong>Built in.</strong> Part of every HAX site.</td></tr><tr><th>Shortcode Core, YouTube, Highlight</th><td><strong>Built in.</strong> Blocks in the editor.</td></tr><tr><th>Email</th><td><strong>Built in.</strong> Mail goes through your own mail server.</td></tr><tr><th>Feed</th><td><strong>A HAX plugin.</strong> Feeds.</td></tr><tr><th>Pagination</th><td><strong>A HAX plugin.</strong> Views.</td></tr><tr><th>Comments</th><td><strong>A HAX plugin.</strong> Comments, with Spam guard.</td></tr><tr><th>Events</th><td><strong>A HAX plugin.</strong> Events.</td></tr><tr><th>Form</th><td><strong>Partly.</strong> Contact and survey forms, with pages and conditions. No file uploads.</td></tr><tr><th>Login</th><td><strong>Partly.</strong> Editors sign in with a password, passkey or emailed link. No accounts for visitors.</td></tr><tr><th>Git Sync</th><td><strong>Partly.</strong> Every change is kept as history. Changes made at the git host do not come back by themselves.</td></tr><tr><th>LangSwitcher</th><td><strong>Not yet.</strong> <a href="https://github.com/haxtheweb/issues/issues/3555">Several languages are on our list</a>.</td></tr><tr><th>Problems, Error</th><td><strong>Not needed.</strong> They look after Grav itself.</td></tr></tbody></table></editable-table>

To check all of yours:

This reads names and files. It runs nothing from your old site and sends nothing anywhere.

What HAX does not do yet
------------------------

Better to know now than after the move.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Not in HAX yet</caption><thead><tr><th>If you use</th><th>Where it stands</th></tr></thead><tbody><tr><th>Several languages</th><td>One comes over. <a href="https://github.com/haxtheweb/issues/issues/3555">More are on our list</a>.</td></tr><tr><th>Accounts for visitors, private pages</th><td><a href="https://github.com/haxtheweb/issues/issues/3583">On our list</a>.</td></tr><tr><th>Two-way git sync</th><td>History is kept in git. Pulling changes back in by itself is not there.</td></tr><tr><th>File uploads in forms</th><td>Not yet.</td></tr></tbody></table></editable-table>

Move it
-------

<ddd-steps-list><ddd-steps-list-item title="Bring the pages"><p>In HAX, open <strong>Import</strong> and choose Grav. Give it a zip of your site, or just its <code>user</code> folder, or the address of its GitHub repository. Pages, order, dates, tags, pictures and links come over, and old addresses lead to the new pages.</p></ddd-steps-list-item><ddd-steps-list-item title="Bring the look"><p>With the <a href="get-started">HAX command line tool</a>, make a HAX theme from your Grav theme and put it in the new site:</p><code-sample copy-clipboard-button="" type="bash"><template>hax port theme user/themes/my-theme --into my-site</template></code-sample><p>Or start from the live site instead, which reads the look as well as the pages:</p><code-sample copy-clipboard-button="" type="bash"><template>hax blueprint convert https://example.org --site my-site --max 500</template></code-sample><p>HAX reads 40 pages unless you say more with <code>--max</code>.</p></ddd-steps-list-item><ddd-steps-list-item title="Fill the sidebar and the footer"><p>In Grav these are in the theme or in a page, so there is nothing to read them from. Point at a region in HAX and write in it.</p></ddd-steps-list-item><ddd-steps-list-item title="Look at it"><p>Open the site with its editor:</p><code-sample copy-clipboard-button="" type="bash"><template>cd my-site
hax serve</template></code-sample><p>When it is right, <a href="hosting">pick where to publish it</a>.</p></ddd-steps-list-item></ddd-steps-list>

What to expect
--------------

*   **Your words, pictures and page order come over.** The report says how much of each page did, and names what to look at.
*   **Old addresses keep working** when you use Import. Routes and aliases become redirects.
*   **The look is close, not the same.** Colors, typefaces, logo and menu carry over onto a HAX theme that is accessible and has a dark mode. It is not a copy of your old theme.
*   **Things a program made have to be made again.** A list of the latest news becomes a Views list, a shop page does not come over.
*   **Your markdown files are not used any more.** Keep them, they cost nothing.
*   **Forms need a live site.** A plain-file copy has nobody to send answers to. Host the site on PHP or Node if it has forms.
*   **No database, and no updates to chase for dozens of plugins.** The new site is a folder of files. Back it up by copying it. It runs on the same kind of PHP hosting, on Node, or as plain files on a free host.

Ask about anything that is missing
----------------------------------

A plugin that is not in our list, or an answer that is wrong, is worth telling us about: [open an issue](https://github.com/haxtheweb/issues/issues). The answers are kept as data that anyone can add to, in [the HAX command line tool](https://github.com/haxtheweb/create/tree/main/src/lib/port). See also [how HAX and Grav compare](compare) and [everything HAX imports](migrate). Last checked January 2027.