class BinaryTreeNode{
    constructor(value){
        this.value=value;
        this.left=null;
        this.right=null;
    }
}

function breadthFirstSearch(root, target){
    if(!root) return false;
    const queue_array= [root];
    while(queue_array.length >0){
        const current_node= queue_array.shift();
        if(current_node.value==target) return true; //visit operation performs here
        if(current_node.left) queue_array.push(current_node.left);
        if(current_node.right) queue_array.push(current_node.right);
    }
    return false;
    
}

const root= new BinaryTreeNode('a');
root.left = new BinaryTreeNode('b');
root.right = new BinaryTreeNode('c');
root.left.left = new BinaryTreeNode('d');
root.left.right = new BinaryTreeNode('e');
root.right.right = new BinaryTreeNode('f');

console.log(breadthFirstSearch(root,'e'));//true
console.log(breadthFirstSearch(root,'z'));//false
console.log(breadthFirstSearch(root,'w'));//false