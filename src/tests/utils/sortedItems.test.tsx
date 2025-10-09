import { describe, it, expect } from "vitest";
import { Orderable } from "@/interfaces/Orderable";
import { sortItemsByOrder } from "@/utils/sortedItems";

interface TestItem extends Orderable {
  id: number;
  name: string;
}

describe("sortItemsByOrder", () => {
  it("Deve retornar uma array vazia se a entrada for uma array vazia", () => {
    const items: TestItem[] = [];
    expect(sortItemsByOrder(items)).toEqual([]);
  });

  it("Deve ordenar corretamente com base na propriedade 'lessonOrder'", () => {
    const items: TestItem[] = [
      { id: 1, name: "Lição 2", lessonOrder: 2 },
      { id: 2, name: "Lição 1", lessonOrder: 1 },
      { id: 3, name: "Lição 3", lessonOrder: 3 },
    ];
    const expected = [
      { id: 2, name: "Lição 1", lessonOrder: 1 },
      { id: 1, name: "Lição 2", lessonOrder: 2 },
      { id: 3, name: "Lição 3", lessonOrder: 3 },
    ];
    expect(sortItemsByOrder(items)).toEqual(expected);
  });

  it("Deve ordenar corretamente com base na propriedade 'order'", () => {
    const items: TestItem[] = [
      { id: 1, name: "Módulo C", order: 3 },
      { id: 2, name: "Módulo A", order: 1 },
      { id: 3, name: "Módulo B", order: 2 },
    ];
    const expected = [
      { id: 2, name: "Módulo A", order: 1 },
      { id: 3, name: "Módulo B", order: 2 },
      { id: 1, name: "Módulo C", order: 3 },
    ];
    expect(sortItemsByOrder(items)).toEqual(expected);
  });

  it("Deve priorizar 'lessonOrder' sobre 'order'", () => {
    const items: TestItem[] = [
      { id: 1, name: "Item B", lessonOrder: 2, order: 1 },
      { id: 2, name: "Item A", lessonOrder: 1, order: 2 },
    ];
    const expected = [
      { id: 2, name: "Item A", lessonOrder: 1, order: 2 },
      { id: 1, name: "Item B", lessonOrder: 2, order: 1 },
    ];
    expect(sortItemsByOrder(items)).toEqual(expected);
  });

  it("Deve tratar itens sem propriedade de ordem como ordem 0", () => {
    const items: TestItem[] = [
      { id: 1, name: "Item com Ordem", lessonOrder: 1 },
      { id: 2, name: "Item sem Ordem" },
    ];
    const result = sortItemsByOrder(items);

    expect(result[0].name).toBe("Item sem Ordem");
    expect(result[1].name).toBe("Item com Ordem");
  });

  it("Não deve modificar a array original (imutabilidade)", () => {
    const originalItems: TestItem[] = [
      { id: 1, name: "B", lessonOrder: 2 },
      { id: 2, name: "A", lessonOrder: 1 },
    ];
    const originalItemsCopy = JSON.parse(JSON.stringify(originalItems));

    sortItemsByOrder(originalItems);

    expect(originalItems).toEqual(originalItemsCopy);
  });
});
