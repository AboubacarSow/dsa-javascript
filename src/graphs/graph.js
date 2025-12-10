import depthFirstSearch from './depthFirstSearch.js';
import breadthFirstSearch from './breadthFirstSearch.js';
import topologicalSort from './topologicalSort.js';

export default class Vertix {
  constructor(val) {
    this.value = val;
    this.children = [];
  }
}

class Graph {
  constructor() {
    this.nodes = new Map();
  }

  addVertix(val) {
    //prevent duplicate element
    if (!this.nodes.has(val)) {
      this.nodes.set(val, new Vertix(val));
    }
  }

  addEdges(val1, val2) {
    let node1 = this.nodes.get(val1);
    let node2 = this.nodes.get(val2);
    if (node1 && node2) {
      node1.children.push(node2);
      node2.children.push(node1);
    }
  }

  display() {
    for (let [key, node] of this.nodes.entries()) {
      const child = node.children.map((child) => child.value).join(", ");
      console.log(`${key} -> ${child}`);
    }
  }
}







// Topology of a graph can be represented in three ways
//1. Edges list
//2. Adjacency list
//3. Adjacency matrix




const vertices = ["A", "B", "C", "D"];
//edges list : from -> to
const edgesList = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
];
const courses = [
    ['A', 'C'],
    ['A', 'D'],
    ['C', 'J'],
    ['B', 'J'],
    ['J', 'K']
]
const coursesWithCycle = [
    ['A', 'B'],
    ['B', 'C'],
    ['C', 'A'],
]
const adjacencyList = {
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A"],
  D: ["B"],
};

const adjacencyMatrix = [
  //A , B, C , D
  [0, 1, 1, 0], //A
  [1, 0, 0, 1], //B
  [1, 0, 0, 0], //A
  [0, 1, 0, 0], //A
];


const edges =
  [["ClassD", "ClassJ"],
  ["ClassA", "ClassC"],
  ["ClassA", "ClassD"],
  ["ClassB", "ClassK"],
  ["ClassJ", "ClassK"],
  ["ClassC", "ClassJ"],
];
const edgesSorted =
[
  ["ClassI", "ClassH"],
  ["ClassG", "ClassF"],
  ["ClassF", "ClassE"],
  ["ClassE", "ClassD"],
  ["ClassD", "ClassC"],
]
//test if there is an edge betwen A and D
const islinked = adjacencyMatrix[0][3] === 1;
const isConnected = adjacencyList.A.some((child) => child === "C");
console.log(`A and D is connected :${islinked}`); //false
console.log(`A and C is connected :${isConnected}`); //false

console.log("======== Depth First Search =========");
"ABICDEF".split("").forEach((child) => {
  console.log(`${child} : ${depthFirstSearch(adjacencyList, child)}`);
});
console.log("======== Breadth First Search =========");
"ABICDEF".split("").forEach((child) => {
  console.log(`${child} : ${breadthFirstSearch(adjacencyList, child)}`);
});

console.log("======== Topological Sort - edges =========");
console.log(topologicalSort(courses));
console.log("======== Topological Sort - courses =========");
console.log(topologicalSort(coursesWithCycle));