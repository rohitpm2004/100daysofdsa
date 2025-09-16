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
        
        let newnode = new Node(data)
        newnode.next = this.head
        this.head = newnode

    }
    



    addLast(data){
        let newnode = new Node(data)
        if(this.head === null){
            this.head = newnode
            return
        }
        let current = this.head
        while(current.next !==null){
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
         let newnode = new Node(data)
        if(index < 0 || index > this.size()){
            console.log("invalid index");
            return
        }
        if(index == 0){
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

    popfront(){
        if(this.head ===null){
            console.log("we cant");
            return
            
        }
        this.head = this.head.next
    }

    popback(){
        if(this.head ===null){
            console.log("we cant");
            return
            
        }
        let current = this.head
        while (current.next.next !== null) {
            current = current.next
        }
        current.next = null
    }

    remAtPosition(index){
        if(index < 0 || index > this.size()){
            console.log("invalid index");
            return
        }
        if(index == 0){
            this.head = this.head.next
            return
        }
        let current = this.head
        for (let i = 0; i < index-1; i++) {
             current = current.next
        }

        if(current.next!==null){
            current.next = current.next.next
        }
    }

    print(){
        let temp = this.head
        let result = ""
        while(temp !== null){
            result += temp.data + "->";
            temp = temp.next

        }
         console.log(result ,"null" );
         

    }

}

let list = new LinkedList()

list.addFirst(10)
list.addFirst(10)
list.addFirst(10)
list.addFirst(10)
list.atPosition(4,20)
list.remAtPosition(4)
console.log(list.size());

list.print() 
