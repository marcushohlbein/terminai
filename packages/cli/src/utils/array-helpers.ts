/**
 * Generic array utilities for immutable array operations
 */

/**
 * Finds the index of an item in an array by matching a property
 * @param items - The array to search
 * @param id - The id to match
 * @param idKey - The property name to match against (default: 'id')
 * @returns The index of the item, or -1 if not found
 */
export const findItemIndex = <T>(
  items: readonly T[],
  id: string,
  idKey: keyof T = "id" as keyof T
): number => items.findIndex((item) => item[idKey] === id);

/**
 * Finds an item in an array by matching a property
 * @param items - The array to search
 * @param id - The id to match
 * @param idKey - The property name to match against (default: 'id')
 * @returns The found item, or undefined if not found
 */
export const findItemById = <T>(
  items: readonly T[],
  id: string,
  idKey: keyof T = "id" as keyof T
): T | undefined => items.find((item) => item[idKey] === id);

/**
 * Updates an item in an array by id, returning a new array
 * Returns null if the item is not found
 * @param items - The array to update
 * @param id - The id of the item to update
 * @param updates - Partial updates to apply to the item
 * @param idKey - The property name to match against (default: 'id')
 * @returns A new array with the updated item, or null if not found
 */
export const updateItemById = <T>(
  items: readonly T[],
  id: string,
  updates: Partial<T>,
  idKey: keyof T = "id" as keyof T
): T[] | null => {
  const index = findItemIndex(items, id, idKey);
  if (index === -1) {
    return null;
  }

  const newItems = [...items];
  newItems[index] = { ...items[index], ...updates } as T;
  return newItems;
};
