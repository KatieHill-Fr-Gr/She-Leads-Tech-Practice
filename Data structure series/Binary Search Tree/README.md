# Binary Search Tree

A tree has a `root`, which is `null` when empty. Each node stores a number in `val` and has `left` and `right` children. Every value in a node's left subtree is smaller, and every value in its right subtree is larger. Duplicate values are ignored.

| Exercise | TypeScript starter | Reference solution |
| --- | --- | --- |
| Insert a value | [4-insert.ts](./4-insert.ts) | [Solution](./Solutions/4-insert.ts) |

## Insert

Implement `insert(val: number): this`. Assume `val` is a finite number. Insert it in the correct position while preserving the binary search tree ordering, and return this tree so calls can be chained. In an empty tree, the new node becomes `this.root`. Ignore duplicate values and return the tree unchanged.

Use iteration. Do not convert the tree to an array or rebalance it. For an empty tree, `insert(10).insert(6).insert(15)` creates a root of `10`, a left child of `6`, and a right child of `15`. Calling `insert(6)` again leaves that tree unchanged.

Check an empty tree, insertion on both sides, insertion several levels deep, negative and fractional values, duplicate values, chaining, and inserting values in sorted order. Explain how sorted input affects the tree's shape and the cost of later insertions.

## Practice and run

Write your steps in plain English before coding. Trace an example by hand, check the boundary cases, and explain time and space complexity in terms of tree height. Consider both balanced and skewed trees.

Implement the starter, uncomment its example, and run it from the repository root:

```sh
node "Data structure series/Binary Search Tree/4-insert.ts"
```

After attempting the exercise, review the matching file in [Solutions](./Solutions/4-insert.ts). It explains the approach and complexity and includes a commented example. To run it, uncomment the example and use:

```sh
node "Data structure series/Binary Search Tree/Solutions/4-insert.ts"
```

See [how to run TypeScript locally](../../README.md#run-typescript-locally) for setup and console output.
