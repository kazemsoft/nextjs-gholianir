import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_FILE = path.join(__dirname, '../generated-site-content.ts');

const read = (name) =>
  JSON.parse(fs.readFileSync(path.join(__dirname, '../content', name), 'utf-8'));

const services = read('services.json');
const library = read('library.json');
const answers = read('answers.json');

const tsContent = `// This file is auto-generated. Do not edit manually.
// Generated on: ${new Date().toISOString()}

import { AnswerItem, LibraryItem, ServiceItem } from './types';

export const SERVICES_DATA: ServiceItem[] = ${JSON.stringify(services, null, 2)};

export const LIBRARY_DATA: LibraryItem[] = ${JSON.stringify(library, null, 2)};

export const ANSWERS_DATA: AnswerItem[] = ${JSON.stringify(answers, null, 2)};
`;

fs.writeFileSync(OUTPUT_FILE, tsContent);

console.log(
  `✅ Generated ${services.length} services, ${library.length} library items and ${answers.length} answers to ${OUTPUT_FILE}`
);
