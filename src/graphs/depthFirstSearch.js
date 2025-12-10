// Depth First Search (DFS) implementation for a graph represented as an adjacency list
function depthFirstSearch(list, target) {
  const visitedSet = new Set();
  const traverse = (node) => {
    if (visitedSet.has(node)) return false;
    // check operation performed in here
    if (node === target) return true;
    // do not forget to add the current in visitedSet node
    visitedSet.add(node);
    const children = list[node];
    for (let child of children) {
      if (traverse(child)) {
        return true;
      }
    }
    return false;
  };
  for (let key in list) {
    if (traverse(key)) {
      return true;
    }
  }
  return false;
}
export default depthFirstSearch;

