import Vertix from './graph.js';

const topologicalSort = (edges)=>{
  const adjacencyList = {};
  const sortedGraph = [];
  const visitedSet = new Set();

  //convert edges list to adjacency list
  for(let [from, to] of edges){
    if(!adjacencyList[from]) adjacencyList[from]=new Vertix(from);
    if(!adjacencyList[to]) adjacencyList[to]=new Vertix(to);
    adjacencyList[from].children.push(to);
  }
  
  const visit = (nodevalue, ancestors = new Set())=>{
    const node = adjacencyList[nodevalue];
    const {value} = node;
    if(visitedSet.has(value)) return ;
    visitedSet.add(value);
    ancestors.add(value);
    const children = node.children;
    for(let child of children){
      // recursive depth first search 
      if(ancestors.has(child)){
        throw new Error('Graph is not a DAG - it has at least one cycle');
      }
      visit(child, ancestors);
    }
    sortedGraph.unshift(value);
    ancestors.delete(value);
  }

  //Topological sort
  for(let nodevalue in adjacencyList){
     visit(nodevalue);
  }
  return sortedGraph;
}

export default topologicalSort;