export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export async function generateUniqueSlug(title: string, Model: any, existingSlug?: string): Promise<string> {
  let slug = generateSlug(title);
  let counter = 0;
  let finalSlug = slug;

  while (true) {
    const existing = await Model.findOne({ slug: finalSlug });
    if (!existing || (existingSlug && existing.slug === existingSlug)) {
      break;
    }
    counter++;
    finalSlug = `${slug}-${counter}`;
  }

  return finalSlug;
}
