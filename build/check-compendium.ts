import fs from "fs";
import { glob } from "glob";
import path from "path";

interface PackEntry {
    slug: string;
    uuid: string;
}

const compendiumFiles = (await glob("./src/compendium-packs/*.json")).sort();
const packs = new Map<string, Map<string, string>>();
const allUuids = new Set<string>();

for (const file of compendiumFiles) {
    const enumName = path.basename(file, ".json").toUpperCase().replaceAll("-", "_");
    const entries = JSON.parse(fs.readFileSync(file, "utf8")) as PackEntry[];
    const slugs = new Map<string, string>();
    for (const entry of entries) {
        slugs.set(entry.slug, entry.uuid);
        allUuids.add(entry.uuid);
    }
    packs.set(enumName, slugs);
}

const sourceFiles = (
    await glob("./src/**/*.{ts,json}", {
        ignore: ["src/compendium-packs.ts", "src/compendium-packs/**"],
    })
).sort();

const errors: string[] = [];
let enumReferences = 0;
let uuidReferences = 0;
let automationFiles = 0;

for (const file of sourceFiles) {
    if (!file.endsWith(".ts")) continue;
    const contents = fs.readFileSync(file, "utf8");

    for (const match of contents.matchAll(/(PF2E_[A-Z0-9_]+)\["([^"]+)"\]/g)) {
        enumReferences++;
        const [, enumName, slug] = match;
        const pack = packs.get(enumName);
        if (!pack) {
            errors.push(`${file}: unknown compendium enum ${enumName}`);
        } else if (!pack.has(slug)) {
            errors.push(`${file}: missing ${enumName}["${slug}"]`);
        }
    }

    for (const match of contents.matchAll(/Compendium\.(?:pf2e|sf2e)[A-Za-z0-9_.-]+/g)) {
        uuidReferences++;
        if (!allUuids.has(match[0])) {
            errors.push(`${file}: missing UUID ${match[0]}`);
        }
    }
}

const paths = new Map<string, string>();
for (const file of (await glob("./src/data/**/*.ts")).sort()) {
    automationFiles++;
    const contents = fs.readFileSync(file, "utf8");
    const match = contents.match(/export const path\s*=\s*\[([^\]]+)\]/);
    if (!match) {
        errors.push(`${file}: missing exported path`);
        continue;
    }
    const segments = [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    const key = JSON.stringify(segments);
    const existing = paths.get(key);
    if (existing) {
        errors.push(`${file}: duplicate automation path ${key} (also in ${existing})`);
    } else {
        paths.set(key, file);
    }
}

console.log(
    `Checked ${packs.size} compendium packs, ${automationFiles} automation files, ${enumReferences} enum references, and ${uuidReferences} UUID references.`
);

if (errors.length > 0) {
    console.error(`\n${errors.length} compendium reference problem(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
}

console.log("All compendium references and automation paths are valid.");
