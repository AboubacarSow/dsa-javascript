class TreeNode{
    constructor(value=null, left= null,right= null){
        this.value = value;
        this.left= left;
        this.right= right;
    }
}

class BinarySearchTree{
    constructor(){
        this.root= null;
    }

    print(){
        this._print(this.root);
    }
    _print(node){
        if(node===null) return;
        // In here we're making an In-Order traversal
        this._print(node.left);
        console.log(node.value);
        this._print(node.right);
    }

    

    insert(val){
        const newNode= new TreeNode(val);
        if(!this.root){
            this.root= newNode;
            return;
        }
        let currentNode= this.root;
        while(true){
            if(currentNode.value > newNode.value){
                if(!currentNode.left){
                    currentNode.left= newNode;
                    return;
                }
                currentNode=currentNode.left;
            }
            else {
                if(!currentNode.right){
                    currentNode.right=newNode;
                    return;
                }
                currentNode = currentNode.right;
            }
        }
    }
    search(val){
        if(!this.root){
            return false;
        }
        let current_node= this.root;
        while(current_node !== null){
            if(current_node.value === val) {
                return true;
            }
            if(val < current_node.value){
                current_node = current_node.left;
            }
            else{
                current_node = current_node.right;
            }
        }
        return false;
    }

    delete(val, node = this.root, parent = null){
        while(node !== null){
            if(val < node.value){
                parent = node;
                node = node.left;
            }
            else if (node.val < val){
                parent = node;
                node = node.right;
            }
            else{
                if(node.left && node.right){
                    const successor = this.findMin(node.right);
                    node.value = successor.value;
                    this.delete(successor.value, node.right,node)
                } else if(!node.left && !node.right){
                    if(parent === null){
                        this.root =null;
                    }else if(parent.left === node){
                        parent.left = null;
                    }
                    else if(parent.right === node){
                        parent.right= null;
                    }
                }else{
                    const child = node.left && node.right;
                    if(parent === null){
                        this.root = child;
                    } else if( parent.left === node){
                        parent.left = child;
                    }
                    else if(parent.right === node){
                        parent.right = child;
                    }
                }

                return;
            }
        }
    }

    findMin(node){
        while(node.left){
            node= node.left;
        }
        return node;
    }

    kthSmallest(k){
        const inorder = (node)=>{
            let count=0;
            let result;
            if(!node){
                return;
            }
            inorder(node.left);
            count++;
            if(count === k){
                result = node.value;
                return;
            }
            inorder(node.right);
        }
        inorder(this.root);
        return result;
    }

    isValidBst(node=this.root){
        const helper = (node, lower, higher)=>{
            if(!node) return true;
            if(node.value <= lower || node.value >= higher) return false;

            const isLeftSubtree= helper(node.left, lower, node.value);
            const isRightSubtree = helper(node.right, node.value, higher);
            return isLeftSubtree && isRightSubtree;
        }
        return helper(node, -Infinity, Infinity);
    }
}



const bst= new BinarySearchTree();

bst.insert(8);
bst.insert(4);
bst.insert(12);
bst.insert(14);
bst.insert(4);
bst.insert(6);
bst.insert(3);
bst.insert(13);

bst.print();

console.log(bst.search(3));// true;
console.log(bst.search(13));//true;
console.log(bst.search(5)) //false;