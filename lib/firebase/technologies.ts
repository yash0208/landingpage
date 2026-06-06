export function flattenTechnologies(technologies: unknown): string[] {
  if (Array.isArray(technologies)) {
    return technologies.filter((item): item is string => typeof item === 'string');
  }

  if (technologies && typeof technologies === 'object') {
    return Object.values(technologies)
      .flat()
      .filter((item): item is string => typeof item === 'string');
  }

  return [];
}
