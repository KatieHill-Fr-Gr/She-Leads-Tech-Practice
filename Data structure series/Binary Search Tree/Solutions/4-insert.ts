/**
 * Make the first value the root. Otherwise, compare at each node and
 * follow the appropriate child until an empty position is found.
 * Return immediately for a duplicate; return this tree for chaining.
 * Time O(h) and extra space O(1), where h is the tree height:
 * O(log n) when balanced and O(n) in the worst case.
 */
export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(val: number, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

export class BinarySearchTree {
  root: TreeNode | null;

  constructor(root: TreeNode | null = null) {
    this.root = root;
  }

  insert(val: number): this {
    if (this.root === null) {
      this.root = new TreeNode(val);
      return this;
    }

    let current = this.root;
    while (true) {
      if (val === current.val) return this;
      if (val < current.val) {
        if (current.left === null) {
          current.left = new TreeNode(val);
          return this;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new TreeNode(val);
          return this;
        }
        current = current.right;
      }
    }
  }
}

// Uncomment the example and run this file to see the output.
/*
const tree = new BinarySearchTree();
tree.insert(10).insert(6).insert(15).insert(3).insert(8).insert(12).insert(20);
console.log(tree.root?.val); // 10
console.log(tree.root?.left?.right?.val); // 8
console.log(tree.root?.right?.left?.val); // 12
console.log(tree.insert(6) === tree); // true (duplicate ignored)
console.log(tree.root?.left?.val); // 6 (unchanged)
*/
