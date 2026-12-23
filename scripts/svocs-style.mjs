// SPDX-License-Identifier: MPL-2.0
import { copyFile, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

export async function applySvocsStyle(site, overlay) {
  const layoutFile = resolve(site, 'src/routes/+layout.svelte')
  const htmlFile = resolve(site, 'src/app.html')
  const [layout, html, boot] = await Promise.all([
    readFile(layoutFile, 'utf8'),
    readFile(htmlFile, 'utf8'),
    readFile(resolve(overlay, 'ayu-init.html'), 'utf8')
  ])

  const nextLayout = layout
    .replace(
      "import ThemeToggle from '#lib/themes/docs/ThemeToggle.svelte';",
      "import AyuThemeSelector from '#lib/themes/docs/AyuThemeSelector.svelte';\n\timport '../ayu.css';"
    )
    .replace('<ThemeToggle />', '<AyuThemeSelector />')
    .replace("href={resolve('/')}", "href={resolve('/docs')}")
  if (
    !nextLayout.includes("import '../ayu.css';") ||
    !nextLayout.includes('<AyuThemeSelector />')
  )
    throw new Error('SVOCS layout no longer matches the Ayu overlay')

  const nextHtml = html.replace(
    /<script>[^]*?<\/script>/g,
    (script) => (script.includes('svocs-theme') ? boot.trimEnd() : script)
  )
  if (!nextHtml.includes(boot.trimEnd()))
    throw new Error('SVOCS theme boot script could not be located')

  await Promise.all([
    writeFile(layoutFile, nextLayout),
    writeFile(htmlFile, nextHtml),
    ...[
      ['AyuThemeSelector.svelte', 'src/lib/themes/docs/AyuThemeSelector.svelte'],
      ['ayu.css', 'src/ayu.css'],
      ['+page.svelte', 'src/routes/+page.svelte'],
      ['+page.ts', 'src/routes/+page.ts']
    ].map(([source, dest]) => copyFile(resolve(overlay, source), resolve(site, dest)))
  ])
}
