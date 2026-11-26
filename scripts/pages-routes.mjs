import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import ts from 'typescript'

function readData(name) {
  const path = `src/data/${name}.ts`
  return ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true)
}

function slugs(name) {
  const result = new Set()
  function visit(node) {
    if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name) &&
        node.name.text === 'slug' && ts.isStringLiteral(node.initializer) &&
        /^[a-z0-9][a-z0-9-]*$/.test(node.initializer.text)) {
      result.add(node.initializer.text)
    }
    ts.forEachChild(node, visit)
  }
  visit(readData(name))
  return [...result]
}

const projects = slugs('projects')
const paths = [...projects.map((slug) => `projects/${slug}`), ...slugs('articles').map((slug) => `articles/${slug}`)]
const portfolioEnabled = readData('portfolio').statements.some((statement) =>
  ts.isVariableStatement(statement) && statement.declarationList.declarations.some((declaration) =>
    ts.isIdentifier(declaration.name) && declaration.name.text === 'portfolioEnabled' &&
    declaration.initializer?.kind === ts.SyntaxKind.TrueKeyword,
  ),
)
if (portfolioEnabled) paths.push('portfolio', ...projects.map((slug) => `portfolio/projects/${slug}`))

for (const path of paths) {
  mkdirSync(`dist/${path}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${path}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')
