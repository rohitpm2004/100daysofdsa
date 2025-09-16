class Node{
    constructor(data){
        this.data = data
        this.next = null
    }
}
class LinkedList{
    constructor(){
        this.head = null
    }

    addFirst(data){
        const newnode = new Node(data)
        newnode.next = this.head
        this.head = newnode
    }

    addLast(data){
        const newnode = new Node(data)
        if(this.head == null){
            this.head = newnode
        }
        let current = this.head
        while(current.next!==null){
            current = current.next
        }
        current.next = newnode
    }
    
    size(){
        let count = 0
        let current = this.head
        while(current !== null){
            count++
            current = current.next
        }
        return count

    }

    atPosition(index,data){
        const newnode = new Node(data)
        if(index<0 || index>this.size()){
            console.log("invalid index");
        }
        if(index === 0){
            newnode.next = this.head
            this.head = newnode
            return
        }
        let current = this.head

        
        for (let i = 0; i < index-1; i++) {
             current = current.next
            
        }
        newnode.next = current.next
        current.next = newnode
        
         
    }


    removeTop(){
        if(this.head === null){
            console.log("nothing to remove");
            return
        }
        this.head = this.head.next
    }


    removeLast(){
        if(this.head === null){
            console.log("nothing to remove");
            return
        }

        let current = this.head
        while(current.next.next !==null){
            current = current.next
        }
        current.next = null
    }



    deleteatPosition(index){
        if(index<0 || index>this.size()){
            console.log("invalid index");
        }
        if(index === 0){
            this.head =  this.head.next
            return
        }
        let current = this.head
        for (let i = 0; i < index-1; i++) {
             current = current.next
            
        }
        if(current.next !== null){
            current.next = current.next.next
        }
        
         
    }




    printList() {
        let temp = this.head;
        let result = "";
        while (temp) {
            result += temp.data + " -> ";
            
            
            temp = temp.next;
        }
        console.log(result + "null");
    }




}




let list = new LinkedList()

list.addFirst(20)
list.addLast(100)
list.removeTop()
console.log(list.size());

list.printList()