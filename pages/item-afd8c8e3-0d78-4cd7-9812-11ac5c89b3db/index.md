Most WordPress sites are pages, a menu, a contact form and a handful of plugins that keep the rest running. All of that has a place in HAX. This page says what becomes of each part, what HAX cannot do yet, and how to move.

<grid-plate layout="1-1"><div slot="col-1"><h3>A good time to move if</h3><ul><li>Your site is pages, news, events and forms.</li><li>You are tired of updates, security plugins and a database to look after.</li><li>You want to own the whole site as files, and host it for little or nothing.</li></ul></div><div slot="col-2"><h3>Wait if you need</h3><ul><li>A shop, or forms that take a payment.</li><li>The same pages in several languages.</li><li>Different rights for different editors.</li></ul></div></grid-plate>

What you have, and what it becomes
----------------------------------

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>WordPress and HAX, part by part</caption><thead><tr><th>In WordPress</th><th>In HAX</th></tr></thead><tbody><tr><th>Pages and their parents</th><td>Pages in an outline. The outline is the menu, so there is no separate menu to keep in step.</td></tr><tr><th>Posts</th><td>Pages too, under one Posts page, newest first, with their dates.</td></tr><tr><th>Categories and tags</th><td>Tags.</td></tr><tr><th>Blocks, Elementor and other page builders</th><td>Blocks in the HAX editor: cards, columns, galleries, things that open and close.</td></tr><tr><th>Theme</th><td>A HAX theme with your colors, typefaces and logo, or one of the themes HAX has.</td></tr><tr><th>Widgets and footer menus</th><td>Regions: header, sidebars, above and below the content, and two for the footer.</td></tr><tr><th>Media library</th><td>The file manager, which also shows where a file is used.</td></tr><tr><th>Shortcodes</th><td>Each is a block in HAX, or nothing when HAX does not need it.</td></tr><tr><th>Comments</th><td>The Comments plugin. Old comments stay behind: they hold other people's names and addresses.</td></tr></tbody></table></editable-table>

Your plugins
------------

We looked at 103 of the most installed WordPress plugins. For 68 of them there is nothing left to do: HAX does it, a HAX plugin does it, or HAX has no need of it. HAX does part of what 16 do, and does not do 19 yet. These are some of the best known.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Well known WordPress plugins</caption><thead><tr><th>Plugin</th><th>In HAX</th></tr></thead><tbody><tr><th>Yoast SEO, Rank Math SEO, All in One SEO</th><td><strong>Built in.</strong> Titles, descriptions, sharing tags and a sitemap are written with the site.</td></tr><tr><th>Elementor, Spectra, Kadence Blocks</th><td><strong>Built in.</strong> The editor does this. Pages built with them come over when you convert the site.</td></tr><tr><th>LiteSpeed Cache, WP Super Cache, W3 Total Cache</th><td><strong>Built in.</strong> Pages are files, so there is little to cache.</td></tr><tr><th>Redirection</th><td><strong>Built in.</strong> The Redirects screen. It keeps no log of missing pages.</td></tr><tr><th>Contact Form 7, WPForms</th><td><strong>A HAX plugin.</strong> Forms. Your forms and the messages sent with them can come along.</td></tr><tr><th>The Events Calendar</th><td><strong>A HAX plugin.</strong> Events. Your events come along, with places and repeats.</td></tr><tr><th>Site Kit by Google, MonsterInsights</th><td><strong>Partly.</strong> Visits are measured. The figures are read in Google, not in HAX.</td></tr><tr><th>Wordfence Security</th><td><strong>Partly.</strong> Sign-in is protected. A firewall belongs to your web host.</td></tr><tr><th>UpdraftPlus</th><td><strong>Partly.</strong> Copy or download a whole site at any time. Not on a schedule yet.</td></tr><tr><th>Classic Editor, Disable Comments, Better Search Replace</th><td><strong>Not needed.</strong> They undo or repair something in WordPress itself.</td></tr><tr><th>WooCommerce</th><td><strong>Not yet.</strong> No shop yet. <a href="https://github.com/haxtheweb/issues/issues/2090">A button that leads to a payment page is on our list</a>.</td></tr><tr><th>Advanced Custom Fields, Custom Post Type UI</th><td><strong>Not yet.</strong> What you built with them has to become a small plugin. <code>hax port scaffold</code> writes the start of one.</td></tr><tr><th>Polylang</th><td><strong>Not yet.</strong> <a href="https://github.com/haxtheweb/issues/issues/3555">Several languages are on our list</a>.</td></tr></tbody></table></editable-table>

To check all of yours, save the list and look it up:

No WP-CLI? Put one plugin name on each line of a text file and give it that. For a plugin we have not listed, point at its folder: `hax port scan wp-content/plugins/my-plugin`.

This reads names and files. It runs nothing from your old site and sends nothing anywhere.

What HAX does not do yet
------------------------

Better to know now than after the move.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Not in HAX yet</caption><thead><tr><th>If you use</th><th>Where it stands</th></tr></thead><tbody><tr><th>A shop, donations or paid forms</th><td><a href="https://github.com/haxtheweb/issues/issues/2090">A button that leads to a payment page is on our list</a>.</td></tr><tr><th>Several languages</th><td><a href="https://github.com/haxtheweb/issues/issues/3555">On our list</a>.</td></tr><tr><th>Editors with different rights</th><td>One kind of editor per site for now. <a href="https://github.com/haxtheweb/issues/issues/2479">Roles are on our list</a>.</td></tr><tr><th>Members-only pages</th><td><a href="https://github.com/haxtheweb/issues/issues/3583">On our list</a>.</td></tr><tr><th>Newsletters</th><td>Forms can collect addresses. Something else has to send the mail.</td></tr><tr><th>Forums</th><td>Not planned yet. Keep the forum where it is and link to it.</td></tr></tbody></table></editable-table>

Move it
-------

### The short way, with no command line

In WordPress, open Tools, then Export, and choose All content. In HAX, open **Import** and give it that file. You get every page and post, drafts too, with their pictures and redirects from the old addresses. It does not bring the look, widgets or plugins. Drafts and private pages arrive unpublished, but their words are in the new site's files, so delete what has to stay secret before you publish.

### The full way

You need the [HAX command line tool](get-started). Not comfortable there? Paste this page into an AI agent and ask it to do the steps with you, or ask in the [community](community).

Every step reads the old site and none changes it. Keep it up until the new one is right.

<ddd-steps-list><ddd-steps-list-item title="Read the look, and the places for content"><p>The first line reads the colors, typefaces and logo of your live site. With a copy of your theme, the second adds its structure: its sidebars and other areas become HAX regions.</p><code-sample copy-clipboard-button="" type="bash"><template>hax blueprint scan https://example.com --design brand.json
hax port theme wp-content/themes/my-theme --design brand.json</template></code-sample><p>No copy of it? Leave the second line out.</p></ddd-steps-list-item><ddd-steps-list-item title="Make the site"><p>This reads your live site and makes a HAX site from it, with that look:</p><code-sample copy-clipboard-button="" type="bash"><template>hax blueprint convert https://example.com --site my-site --design brand.json --max 500</template></code-sample><p>HAX reads 40 pages unless you say more with <code>--max</code>.</p></ddd-steps-list-item><ddd-steps-list-item title="Fill the sidebars"><p>With a copy of the database (Export in phpMyAdmin), widgets and smaller menus go where they were:</p><code-sample copy-clipboard-button="" type="bash"><template>hax port regions old-site.sql --theme wp-content/themes --into my-site</template></code-sample><p>It says what it put where, and what is left for you. The footer came with the pages, so it is not brought twice.</p></ddd-steps-list-item><ddd-steps-list-item title="Bring forms and events"><p>These write a file each. Turn on Forms and Events for the new site, open their screens and choose Import. Then put each form on its page. Set the site's time zone first for events:</p><code-sample copy-clipboard-button="" type="bash"><template>hax port records old-site.sql --to forms
hax port records old-site.sql --to events</template></code-sample><p>The database has private things in it. Delete your copy when you are done.</p></ddd-steps-list-item><ddd-steps-list-item title="Look at it"><p>Open the site with its editor:</p><code-sample copy-clipboard-button="" type="bash"><template>cd my-site
hax serve</template></code-sample><p>When it is right, <a href="hosting">pick where to publish it</a>.</p></ddd-steps-list-item></ddd-steps-list>

What to expect
--------------

*   **Your words, pictures and page order come over.** The report says how much of each page did, and names what to look at.
*   **Most addresses stay the same.** Ones that end in `.php` or `.html`, or have a question mark in them, get a new one. Links between your own pages are fixed for you. For links from elsewhere, add `--format json` to the convert command to get the list, and enter them on the site's Redirects screen.
*   **The look is close, not the same.** Colors, typefaces, logo and menu carry over onto a HAX theme that is accessible and has a dark mode. It is not a copy of your old theme.
*   **Things a program made have to be made again.** A list of the latest news becomes a Views list, a shop page does not come over.
*   **Accounts stay behind.** Nobody's password or profile is copied.
*   **Forms need a live site.** A plain-file copy has nobody to send answers to. Host the site on PHP or Node if it has forms.
*   **No database, and no updates to chase for dozens of plugins.** The new site is a folder of files. Back it up by copying it. It runs on the same kind of PHP hosting, on Node, or as plain files on a free host.

Ask about anything that is missing
----------------------------------

A plugin that is not in our list, or an answer that is wrong, is worth telling us about: [open an issue](https://github.com/haxtheweb/issues/issues). The answers are kept as data that anyone can add to, in [the HAX command line tool](https://github.com/haxtheweb/create/tree/main/src/lib/port). See also [how HAX and WordPress compare](compare) and [everything HAX imports](migrate). Last checked January 2027.