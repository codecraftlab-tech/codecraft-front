interface Orderable {
  lessonOrder?: number;
  order?: number;
}

export function sortItemsByOrder<T extends Orderable>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const orderA = a.lessonOrder ?? a.order ?? 0;
    const orderB = b.lessonOrder ?? b.order ?? 0;
    return orderA - orderB;
  });
}
