// Generates placeholder content. Re-run with `node scripts/seed-content.mjs`.
// Replace the output with real resources; all names/copy are invented placeholders.
import { writeFileSync, mkdirSync } from 'node:fs';

const professions = [
  ['school-counselor', 'School Counselor', 'Lessons, small groups and tools for comprehensive school counseling programs.', 'school'],
  ['behavior-practitioner', 'Behavior Practitioner', 'Data sheets, reinforcement systems and plans that make behavior work easier.', 'chart'],
  ['occupational-therapist', 'Occupational Therapist', 'Regulation, fine-motor and sensory resources ready for your next session.', 'hand'],
  ['speech-language-pathologist', 'Speech-Language Pathologist', 'Language, social-communication and articulation activities with built-in data.', 'speech'],
  ['psychologist', 'Psychologist', 'Psychoeducation handouts, worksheets and assessment-friendly supports.', 'brain'],
  ['teacher', 'Teacher', 'Classroom-ready SEL, calm-down and community-building materials.', 'book'],
];
const areas = [
  ['school-counseling', 'School Counseling', 'Classroom lessons, career readiness and program-planning tools.', 'school'],
  ['mental-health-support', 'Mental Health Support', 'Worksheets and handouts for anxiety, mood and coping skills.', 'heart'],
  ['behavior-support', 'Behavior Support', 'Visuals, trackers and positive-behavior systems.', 'chart'],
  ['speech-therapy', 'Speech Therapy', 'Language and communication activities for every level.', 'speech'],
  ['occupational-therapy', 'Occupational Therapy', 'Sensory, motor and self-care skill builders.', 'hand'],
  ['small-group-curriculum', 'Small Group Curriculum', 'Done-for-you multi-week group plans.', 'group'],
  ['play-sandplay-therapy', 'Play & Sandplay Therapy', 'Prompts, trays and therapeutic play planning tools.', 'sprout'],
  ['therapeutic-supports', 'Therapeutic Supports', 'Calm corners, feelings tools and regulation visuals.', 'leaf'],
  ['learning-support', 'Learning Support', 'Executive-function and study-skills scaffolds.', 'bulb'],
  ['trauma-informed-care', 'Trauma-Informed Care', 'Safety-first resources for sensitive, supportive practice.', 'shield'],
];
const tax = (r) => r.map(([slug, name, description, icon]) => ({ id: slug, name, slug, description, icon }));
writeFileSync('src/content/professions.json', JSON.stringify(tax(professions), null, 2));
writeFileSync('src/content/practice-areas.json', JSON.stringify(tax(areas), null, 2));

const testimonials = [
  ['Maya R.', 'Elementary School Counselor', 'I used to spend my Sundays building lessons. Now I prep a full week of classroom guidance in an hour.'],
  ['Devon T.', 'Behavior Analyst', 'The data sheets are clean, practical and my teams actually use them. The membership paid for itself in a month.'],
  ['Priya S.', 'Pediatric OT', 'Warm, kid-friendly visuals that do not feel babyish for my older students. Exactly what I was looking for.'],
  ['Jordan L.', 'School SLP', 'Every resource has built-in goals and data tracking. It cuts my paperwork time in half.'],
  ['Alex M.', 'School Psychologist', 'The psychoeducation handouts are accurate, readable and easy to send home to families.'],
  ['Sam K.', '3rd Grade Teacher', 'My calm corner finally works. The students use the choice boards without being reminded.'],
  ['Renee B.', 'Mental Health Therapist', 'Beautiful, flexible worksheets. My teens respond so much better to these than to plain handouts.'],
  ['Chris N.', 'Middle School Counselor', 'The small-group curriculum is thoughtfully sequenced. I can run it as written or adapt it.'],
].map(([name, role, quote], i) => ({ id: `t${i + 1}`, name, role, quote, rating: i % 3 === 0 ? 4 : 5 }));
writeFileSync('src/content/testimonials.json', JSON.stringify(testimonials, null, 2));

// title, areas, professions, formats, age, pages, price, sale, featured, member
const P = [
  ['Feelings Thermometer Toolkit', ['therapeutic-supports', 'mental-health-support'], ['school-counselor', 'psychologist', 'teacher'], ['PDF'], 'Elementary', 32, 8, 0, true, true],
  ['Anxiety Coping Skills Workbook', ['mental-health-support'], ['psychologist', 'school-counselor'], ['PDF', 'Google Slides'], 'Middle School', 48, 14, 11, true, true],
  ['Calm Corner Starter Kit', ['therapeutic-supports', 'behavior-support'], ['teacher', 'school-counselor', 'occupational-therapist'], ['PDF'], 'Elementary', 24, 7, 0, false, true],
  ['Career Exploration Lessons, Grades 6-8', ['school-counseling'], ['school-counselor'], ['Google Slides', 'PDF'], 'Middle School', 60, 18, 0, true, true],
  ['Positive Behavior Reward Menu Bundle', ['behavior-support'], ['behavior-practitioner', 'teacher'], ['PDF', 'Excel'], 'Elementary', 36, 9, 0, false, true],
  ['ABC Data Collection Sheets', ['behavior-support'], ['behavior-practitioner'], ['PDF', 'Excel'], 'All Ages', 18, 6, 0, false, true],
  ['Articulation Carryover Game Boards', ['speech-therapy'], ['speech-language-pathologist'], ['PDF', 'Interactive'], 'Elementary', 40, 10, 8, false, true],
  ['Social Communication Story Cards', ['speech-therapy', 'small-group-curriculum'], ['speech-language-pathologist', 'school-counselor'], ['PDF'], 'Early Childhood', 52, 12, 0, true, true],
  ['Sensory Diet Planning Pack', ['occupational-therapy'], ['occupational-therapist'], ['PDF'], 'All Ages', 28, 9, 0, false, true],
  ['Fine Motor Cutting Practice Mega Bundle', ['occupational-therapy', 'learning-support'], ['occupational-therapist', 'teacher'], ['PDF'], 'Early Childhood', 96, 16, 12, false, true],
  ['Friendship Skills Group: 8-Week Curriculum', ['small-group-curriculum', 'school-counseling'], ['school-counselor'], ['Google Slides', 'PDF'], 'Elementary', 120, 24, 0, true, true],
  ['Grief Support Group Curriculum', ['small-group-curriculum', 'trauma-informed-care'], ['school-counselor', 'psychologist'], ['PDF', 'Google Slides'], 'Middle School', 88, 22, 0, false, true],
  ['Sandplay Story Prompts and Tray Planner', ['play-sandplay-therapy'], ['psychologist', 'school-counselor'], ['PDF'], 'All Ages', 30, 11, 0, false, true],
  ['Play Therapy Session Note Templates', ['play-sandplay-therapy'], ['psychologist'], ['PDF', 'Excel'], 'All Ages', 20, 8, 0, false, true],
  ['Executive Function Planner Set', ['learning-support'], ['teacher', 'psychologist', 'school-counselor'], ['PDF', 'Interactive'], 'High School', 44, 13, 0, false, true],
  ['Study Skills Digital Escape Room', ['learning-support'], ['teacher', 'school-counselor'], ['Interactive', 'Google Slides'], 'High School', 30, 10, 0, true, false],
  ['Trauma-Informed Classroom Visuals', ['trauma-informed-care', 'therapeutic-supports'], ['teacher', 'school-counselor'], ['PDF'], 'Elementary', 36, 12, 0, false, true],
  ['Safe Place Visualization Scripts', ['trauma-informed-care', 'mental-health-support'], ['psychologist', 'school-counselor'], ['PDF'], 'All Ages', 26, 9, 7, true, true],
  ['Zones of Regulation-Style Check-In Slides', ['therapeutic-supports'], ['occupational-therapist', 'teacher', 'school-counselor'], ['Google Slides'], 'Elementary', 40, 8, 0, false, true],
  ['Behavior Intervention Plan Template Pack', ['behavior-support'], ['behavior-practitioner', 'psychologist'], ['PDF', 'Excel'], 'All Ages', 22, 12, 0, false, true],
  ['Classroom Guidance: Kindness Month', ['school-counseling'], ['school-counselor', 'teacher'], ['Google Slides', 'PDF'], 'Elementary', 45, 15, 0, false, true],
  ['Teen Emotion Regulation Cards', ['mental-health-support'], ['psychologist', 'school-counselor'], ['PDF'], 'High School', 54, 9, 0, false, true],
  ['Language Builder Barrier Games', ['speech-therapy'], ['speech-language-pathologist'], ['PDF', 'Interactive'], 'Early Childhood', 66, 14, 0, false, false],
  ['Handwriting Without Tears-Style Warmups', ['occupational-therapy', 'learning-support'], ['occupational-therapist', 'teacher'], ['PDF'], 'Early Childhood', 50, 10, 0, false, true],
];
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
mkdirSync('src/content/products', { recursive: true });
P.slice(0, 24).forEach(([title, pa, pr, fm, age, pages, price, sale, featured, member], i) => {
  const slug = slugify(title);
  const date = new Date(Date.UTC(2026, 11, 3) - i * 9 * 864e5).toISOString().slice(0, 10);
  const fm_ = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `slug: ${slug}`,
    `price: ${price}`,
    sale ? `salePrice: ${sale}` : null,
    `shortDescription: ${JSON.stringify(`A ready-to-use ${pa[0].replace(/-/g, ' ')} resource: print it, project it or share it digitally. Placeholder copy.`)}`,
    `images: []`,
    `professions: ${JSON.stringify(pr)}`,
    `practiceAreas: ${JSON.stringify(pa)}`,
    `format: ${JSON.stringify(fm)}`,
    `ageRange: ${JSON.stringify(age)}`,
    `pages: ${pages}`,
    `includedInMembership: ${member}`,
    `featured: ${featured}`,
    `publishedAt: ${date}`,
    '---',
  ].filter(Boolean).join('\n');
  const body = `
## About this resource

**${title}** is placeholder content for a ready-to-use resource. Replace this text with your own description, outcomes and suggested use cases.

## What's included

- ${pages} print-and-go pages with clear, friendly visuals
- Teacher / clinician instructions and tips
- Optional low-ink versions
- Editable ${fm.includes('Google Slides') ? 'Google Slides' : 'cover'} files where noted

## How to use it

1. Download the files after purchase from **My Downloads**.
2. Print, project or assign digitally.
3. Adapt for your setting, caseload or classroom.

## Licensing

Single-user license for one professional. Placeholder text for demonstration only.
`;
  writeFileSync(`src/content/products/${slug}.mdx`, `${fm_}\n${body}`);
});

const posts = [
  ['5 Calming Strategies Kids Will Actually Use', 'Simple regulation tools you can teach in under ten minutes.', ['regulation', 'school-counseling'], 'Dr. Ellis Park'],
  ['How to Plan a Small Group Series Without Burning Out', 'A repeatable template for planning, delivering and tracking groups.', ['small-groups', 'planning'], 'Marisol Vega'],
  ['Data Collection That Does Not Take Over Your Day', 'Lightweight ways to track progress for behavior and therapy goals.', ['behavior', 'data'], 'Tobias Reid'],
  ['Trauma-Informed Language: A Quick Guide', 'Swap a few phrases to make your space feel safer and more predictable.', ['trauma-informed-care', 'communication'], 'Dr. Ellis Park'],
  ['Sensory Breaks in the Classroom: What Works', 'Practical, low-prep ideas from occupational therapy practice.', ['sensory', 'occupational-therapy'], 'Naomi Chen'],
  ['Membership vs. Single Resources: Which Is Right for You?', 'A simple framework to decide based on caseload and budget.', ['membership', 'planning'], 'Marisol Vega'],
];
mkdirSync('src/content/posts', { recursive: true });
posts.forEach(([title, description, tags, author], i) => {
  const date = new Date(Date.UTC(2026, 10, 28) - i * 12 * 864e5).toISOString().slice(0, 10);
  const para = 'This is placeholder article text. Replace it with your own practical advice, examples and stories from practice. Good posts are specific, kind and easy to act on, with short paragraphs and clear steps readers can try this week. ';
  const mdx = `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
date: ${date}
tags: ${JSON.stringify(tags)}
author: ${JSON.stringify(author)}
draft: false
---

${para}${para}

## Why it matters

${para.repeat(3)}

## Try this first

1. Pick one routine to change this week.
2. Keep notes for five school days.
3. Adjust based on what you see.

${para.repeat(2)}

### A quick example

${para.repeat(2)}

## Keep going

${para.repeat(3)}

## Final thoughts

${para.repeat(2)}
`;
  writeFileSync(`src/content/posts/${slugify(title)}.mdx`, mdx);
});
console.log('seeded', P.length, 'products,', posts.length, 'posts');
