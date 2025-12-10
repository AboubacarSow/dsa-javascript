const breadthFirstSearch = (list, target) => {
  const queue = [];
  const visitedSet = new Set();

  for (let key in list) {
    if (!visitedSet.has(key)) {
      queue.push(key);
    }
    while (queue.length > 0) {
      const current = queue.shift();
      if (current === target) {
        return true;
      }
      for (let neighboor of list[current]) {
        if (!visitedSet.has(neighboor)) {
          queue.push(neighboor);
          visitedSet.add(neighboor);
        }
      }
    }
  }

  return false;
};

export default breadthFirstSearch;