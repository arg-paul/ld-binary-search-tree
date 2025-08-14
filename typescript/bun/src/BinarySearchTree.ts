export const LESS_THAN = -1;
export const EQUAL_TO = 0;
export const GREATER_THAN = 1;

interface TreeNode {
  key: any;
  data: any;
  left: TreeNode | null;
  right: TreeNode | null;
}

export type Comparator = (
  a: any,
  b: any
) => typeof LESS_THAN | typeof EQUAL_TO | typeof GREATER_THAN;

class TreeNode {
  key: any;
  data: any;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(key: any, data: any) {
    this.key = key;
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  comparator;
  root: TreeNode | null = null;

  constructor(comparator: Comparator) {
    this.comparator = comparator;
  }

  insert(key: any, data: any) {
    if (!this.root) {
      this.root = new TreeNode(key, data);
      return;
    }

    let current = this.root;

    while (true) {
      const comparison = this.comparator(key, current.key);

      const direction = comparison === LESS_THAN ? "left" : "right";
      if (current[direction] === null) {
        current[direction] = new TreeNode(key, data);
        return;
      }
      current = current[direction];
    }
  }

  search(key: any) {
    let current = this.root;

    while (current) {
      if (current.key === key) {
        return current.data;
      }
      const comparison = this.comparator(key, current.key);
      current = comparison === LESS_THAN ? current.left : current.right;
    }
    return "Not Found";
  }

  delete(key: any) {}
}
