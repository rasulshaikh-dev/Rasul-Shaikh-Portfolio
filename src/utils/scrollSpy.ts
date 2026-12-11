export interface SectionOffset {
  id: string;
  top: number;
}

export function resolveActiveSection(
  sections: SectionOffset[],
  scrollY: number,
  offset = 140,
  viewportHeight = 900,
  documentHeight = 5000
): string {
  if (sections.length === 0) {
    return 'home';
  }

  if (scrollY + viewportHeight >= documentHeight - 24) {
    return sections[sections.length - 1].id;
  }

  const probe = scrollY + offset;
  let current = sections[0].id;

  for (const section of sections) {
    if (section.top <= probe) {
      current = section.id;
    } else {
      break;
    }
  }

  return current;
}
