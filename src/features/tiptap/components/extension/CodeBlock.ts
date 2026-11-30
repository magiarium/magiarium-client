import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import css from 'highlight.js/lib/languages/css';
import java from 'highlight.js/lib/languages/java';
import js from 'highlight.js/lib/languages/javascript';
import md from 'highlight.js/lib/languages/markdown';
import scss from 'highlight.js/lib/languages/scss';
import sh from 'highlight.js/lib/languages/shell';
import sql from 'highlight.js/lib/languages/sql';
import ts from 'highlight.js/lib/languages/typescript';
import html from 'highlight.js/lib/languages/xml';
import yaml from 'highlight.js/lib/languages/yaml';
import { all, createLowlight } from 'lowlight';

/** コードブロック登録済み言語 */
export const CODE_BLOCK_LANGUAGES = [
  'html',
  'css',
  'scss',
  'js',
  'ts',
  'java',
  'sql',
  'sh',
  'md',
] as const;

// lowlight
const lowlight = createLowlight(all);
lowlight.register('html', html);
lowlight.register('css', css);
lowlight.register('scss', scss);
lowlight.register('js', js);
lowlight.register('ts', ts);
lowlight.register('java', java);
lowlight.register('sql', sql);
lowlight.register('sh', sh);
lowlight.register('md', md);
lowlight.register('yaml', yaml);

/** コードブロックextensions */
export const CodeBlock = CodeBlockLowlight.configure({
  lowlight,
});
