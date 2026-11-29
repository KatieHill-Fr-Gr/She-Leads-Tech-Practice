/**
 * Insert a value into a binary search tree.
 *
 * Place a finite number at its correct position, making the first node
 * the root. Return this tree for chaining. Ignore duplicate values and
 * return the tree unchanged. Use iteration and preserve the BST ordering.
 *
 * Hint: Follow left or right children until you find an empty position.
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
    // Write steps in plain English first.
    throw new Error("TODO: implement insert");
  }
}

// Remove the block comment after implementing the starter to run this example.
/*
const tree = new BinarySearchTree();
tree.insert(10).insert(6).insert(15).insert(3).insert(8).insert(12).insert(20);
console.log(tree.root?.val); // 10
console.log(tree.root?.left?.right?.val); // 8
console.log(tree.root?.right?.left?.val); // 12
console.log(tree.insert(6) === tree); // true (duplicate ignored)
console.log(tree.root?.left?.val); // 6 (unchanged)
*/
