var postorderTraversal = function(root) {
    let ans=[];
    var postorder=function(root){
        if(root===null){
            return;
        }
        postorder(root.left);
        postorder(root.right);
        ans.push(root.val);
    }
    postorder(root);
    return ans;
};