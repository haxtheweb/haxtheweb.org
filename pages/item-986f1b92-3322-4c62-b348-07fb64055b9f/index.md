Joomla keeps articles in one place, menus in another and modules in a third, and a page is where they meet. In HAX a page is one thing: its words, its place in the menu and its address together. This page says what becomes of each part of a Joomla site.

<grid-plate layout="1-1"><div slot="col-1"><h3>A good time to move if</h3><ul><li>Your site is articles, menus, a few modules and a form.</li><li>You are facing a template or an extension that has no version for the next Joomla.</li><li>You want one place to edit a page, on the page.</li></ul></div><div slot="col-2"><h3>Wait if you need</h3><ul><li>A shop such as VirtueMart or HikaShop, or events with paid sign-up.</li><li>Access levels for groups of visitors.</li><li>The same pages in several languages.</li></ul></div></grid-plate>

What you have, and what it becomes
----------------------------------

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Joomla and HAX, part by part</caption><thead><tr><th>In Joomla</th><th>In HAX</th></tr></thead><tbody><tr><th>Articles</th><td>Pages.</td></tr><tr><th>Menus and menu items</th><td>The outline. A page is in the menu because of where it is, and can be hidden from it.</td></tr><tr><th>Categories</th><td>Pages with pages under them, or tags.</td></tr><tr><th>Modules and positions</th><td>Regions: header, sidebars, above and below the content, and two for the footer. Modules for certain menu items stay on those pages.</td></tr><tr><th>Template</th><td>A HAX theme with your colors, typefaces and logo, or one of the themes HAX has.</td></tr><tr><th>SP Page Builder and others</th><td>Blocks in the HAX editor.</td></tr><tr><th>Components</th><td>A HAX plugin.</td></tr><tr><th>Access levels</th><td>None for visitors yet. What only some could see is left behind.</td></tr></tbody></table></editable-table>

Your extensions
---------------

We looked at 36 well known Joomla extensions. For 17 of them there is nothing left to do: HAX does it, a HAX plugin does it, or HAX has no need of it. HAX does part of what 11 do, and does not do 8 yet. These are some of the best known.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Well known Joomla extensions</caption><thead><tr><th>Extension</th><th>In HAX</th></tr></thead><tbody><tr><th>JCE, SP Page Builder, Widgetkit</th><td><strong>Built in.</strong> The editor does this. Pages built with them come over when you convert the site.</td></tr><tr><th>sh404SEF, OSMap</th><td><strong>Built in.</strong> Readable addresses and a sitemap are written with the site.</td></tr><tr><th>Modules Anywhere</th><td><strong>Built in.</strong> Any block goes anywhere on a page.</td></tr><tr><th>JEvents</th><td><strong>A HAX plugin.</strong> Events. Your events come along.</td></tr><tr><th>EasyBlog</th><td><strong>A HAX plugin.</strong> Pages, tags, comments and feeds.</td></tr><tr><th>JComments</th><td><strong>A HAX plugin.</strong> Comments, with Spam guard.</td></tr><tr><th>RSForm! Pro, ChronoForms, Convert Forms</th><td><strong>Partly.</strong> Forms, without payments. The old forms have to be made again.</td></tr><tr><th>Akeeba Backup</th><td><strong>Partly.</strong> Copy or download a whole site at any time. Not on a schedule yet.</td></tr><tr><th>Admin Tools</th><td><strong>Partly.</strong> Sign-in is protected. A firewall belongs to your web host.</td></tr><tr><th>K2</th><td><strong>Partly.</strong> Pages, tags and comments. Extra fields have to become a small plugin.</td></tr><tr><th>AcyMailing</th><td><strong>Not yet.</strong> Forms can collect addresses. Something else has to send the mail.</td></tr><tr><th>VirtueMart, HikaShop</th><td><strong>Not yet.</strong> No shop yet. <a href="https://github.com/haxtheweb/issues/issues/2090">A button that leads to a payment page is on our list</a>.</td></tr><tr><th>Kunena</th><td><strong>Not yet.</strong> No forum.</td></tr></tbody></table></editable-table>

To check all of yours, point at the site's own folder. What came with Joomla is passed over:

This reads names and files. It runs nothing from your old site and sends nothing anywhere.

What HAX does not do yet
------------------------

Better to know now than after the move.

<editable-table bordered="" striped="" condensed="" column-header="" row-header="" responsive=""><table><caption>Not in HAX yet</caption><thead><tr><th>If you use</th><th>Where it stands</th></tr></thead><tbody><tr><th>A shop, or paid sign-up</th><td><a href="https://github.com/haxtheweb/issues/issues/2090">A button that leads to a payment page is on our list</a>.</td></tr><tr><th>Pages for groups of visitors</th><td><a href="https://github.com/haxtheweb/issues/issues/3583">On our list</a>.</td></tr><tr><th>Several languages</th><td><a href="https://github.com/haxtheweb/issues/issues/3555">On our list</a>.</td></tr><tr><th>Editors with different rights</th><td>One kind of editor per site for now. <a href="https://github.com/haxtheweb/issues/issues/2479">Roles are on our list</a>.</td></tr><tr><th>Newsletters and forums</th><td>Keep the one you have, and link to it.</td></tr></tbody></table></editable-table>

Move it
-------

You need the [HAX command line tool](get-started). Not comfortable there? Paste this page into an AI agent and ask it to do the steps with you, or ask in the [community](community).

Every step reads the old site and none changes it. Keep it up until the new one is right.

<ddd-steps-list><ddd-steps-list-item title="Read the look, and the places for content"><p>The first line reads the colors, typefaces and logo of your live site. With a copy of your template, the second adds its structure: its positions become HAX regions. Names such as <code>position-7</code> say nothing, so those are left for you.</p><code-sample copy-clipboard-button="" type="bash"><template>hax blueprint scan https://example.org --design brand.json
hax port theme templates/my-template --design brand.json</template></code-sample><p>No copy of it? Leave the second line out.</p></ddd-steps-list-item><ddd-steps-list-item title="Make the site"><p>This reads your live site and makes a HAX site from it, with that look:</p><code-sample copy-clipboard-button="" type="bash"><template>hax blueprint convert https://example.org --site my-site --design brand.json --max 500</template></code-sample><p>HAX reads 40 pages unless you say more with <code>--max</code>.</p></ddd-steps-list-item><ddd-steps-list-item title="Fill the regions"><p>With a copy of the database (Export in phpMyAdmin), custom modules and smaller menus go where they were:</p><code-sample copy-clipboard-button="" type="bash"><template>hax port regions old-site.sql --theme templates --from https://example.org --into my-site</template></code-sample><p>It says what it put where, and what is left for you. The footer came with the pages, so it is not brought twice.</p></ddd-steps-list-item><ddd-steps-list-item title="Bring the events"><p>From JEvents. Turn on Events for the new site, set its time zone, open its screen and choose Import a schedule:</p><code-sample copy-clipboard-button="" type="bash"><template>hax port records old-site.sql --to events</template></code-sample><p>The database has private things in it. Delete your copy when you are done.</p></ddd-steps-list-item><ddd-steps-list-item title="Look at it"><p>Open the site with its editor:</p><code-sample copy-clipboard-button="" type="bash"><template>cd my-site
hax serve</template></code-sample><p>When it is right, <a href="hosting">pick where to publish it</a>.</p></ddd-steps-list-item></ddd-steps-list>

What to expect
--------------

*   **Your words, pictures and page order come over.** The report says how much of each page did, and names what to look at.
*   **Most addresses stay the same.** Ones that end in `.php` or `.html`, or have a question mark in them, get a new one. Links between your own pages are fixed for you. For links from elsewhere, add `--format json` to the convert command to get the list, and enter them on the site's Redirects screen.
*   **The look is close, not the same.** Colors, typefaces, logo and menu carry over onto a HAX theme that is accessible and has a dark mode. It is not a copy of your old theme.
*   **Things a program made have to be made again.** A list of the latest news becomes a Views list, a shop page does not come over.
*   **Accounts and access levels stay behind.** What was only for registered visitors is not brought over.
*   **Forms need a live site.** A plain-file copy has nobody to send answers to. Host the site on PHP or Node if it has forms.
*   **No database, and no updates to chase for dozens of plugins.** The new site is a folder of files. Back it up by copying it. It runs on the same kind of PHP hosting, on Node, or as plain files on a free host.

Ask about anything that is missing
----------------------------------

A plugin that is not in our list, or an answer that is wrong, is worth telling us about: [open an issue](https://github.com/haxtheweb/issues/issues). The answers are kept as data that anyone can add to, in [the HAX command line tool](https://github.com/haxtheweb/create/tree/main/src/lib/port). See also [how HAX compares with other platforms](compare) and [everything HAX imports](migrate). Last checked January 2027.