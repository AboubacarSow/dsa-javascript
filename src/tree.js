class BinaryTreeNode{
    constructor(value){
        this.value=value;
        this.left=null;
        this.right=null;
    }
}
class TreeNode{
    constructor(value=0, left=null, right= null){
        this.value=value;
        this.left=left;
        this.right=right;
    }
}
//comparable to pre-order traversal
function depthFirstSearch(root, target){
    if(!root) return false;
    // operation starts here
    if(root.value===target) return true;
    // operation finishes here
    const left= depthFirstSearch(root.left,target);
    const right= depthFirstSearch(root.right, target);
    return left || right;
}

//uses a queue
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

function zigzagTraversal(root){
    if(!root) return [];
    let queue= [root];
    let result = [];
    let level = 1;
    while(queue.length >0){
        const isLeftToRight = level %2 ===1;
        const subLength = queue.length;
        const subList= [];
        for(let i=0; i<subLength;i++){
            let node;
            if(isLeftToRight){
                node= queue.shift();
                if(node.left) queue.push(node.left);
                if(node.right) queue.push(node.right);
            }
            else{
                node= queue.pop();
                if(node.right) queue.unshift(node.right);
                if(node.left) queue.unshift(node.left);
            }
            subList.push(node.value);
        }
        level++;
        result.push(subList);
    }
    return result;
}

function getHeight(root) {
    // Your code here
    if(!root) return -1;
    const left_size = getHeight(root.left);
    const right_size = getHeight(root.right);
    return 1 + Math.max(left_size,right_size);
}