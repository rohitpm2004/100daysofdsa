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
    AddAtFirst(data){
        let newnode = new Node(data)
        newnode.next = this.head
        this.head = newnode
    }
    AddAtLast(data){
        let newnode = new Node(data)

        if(this.head === null){
            this.head = newnode
            return
        }
        let current = this.head

        while (current.next!==null) {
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

    AddAtPosition(index,data){
        let newnode = new Node(data)
        if(index<0 || index>this.size()){
            console.log("wrong");
            return
        }
        if(index === 0){
            newnode.next = this.head
            this.head = newnode
        }
        let current = this.head
        for (let i = 0; i < index -1; i++) {
            current = current.next
        }

        newnode.next = current.next
        current.next = newnode
        
    }

    popAtHead(){
        if(this.head === null){
            console.log("WE CANT");
            return
        }

        this.head = this.head.next

    }

    popAtLast(){
        if(this.head === null){
            console.log("WE CANT");
            return
        }
        if(this.head.next === null){
            this.head =  null
            return
        }

        let current = this.head

        while(current.next.next!==null){
            current = current.next
        }
        current.next = null
    }


    popAtPosition(index){
        if(index<0 || index>=this.size()){
            console.log("wrong");
            return
        }
        if(index === 0){
            this.head = this.head.next
            return
        }
        let current = this.head
        for (let i = 0; i < index -1; i++) {
            current = current.next
        }
        if(current.next!==null){
            current.next = current.next.next
        }

    }

    deleteByValue(val){

        if(this.head === null) return
        if(this.head.data === val) {
            this.head = this.head.next
           }
           
           
        //    while(this.head!==null && this.head.data===val){
        //        this.head = this.head.next
        //     }
            
            
            let current = this.head
            while(current!==null && current.next!== null) {
                if(current.next.data === val){
                current.next = current.next.next
            }else{
                current = current.next
            }
            }
        
    }

    print(){
        let result = ""
        let temp = this.head
        while(temp!==null){
            result +=temp.data + "->"
            temp = temp.next
        }
        console.log(result,"null");
        
    }
}

let list = new LinkedList()

list.AddAtFirst(10)
list.AddAtFirst(10)
list.AddAtFirst(10)
list.AddAtFirst(50)
list.AddAtFirst(10)
list.AddAtLast(20)
list.AddAtPosition(1,15)
list.AddAtPosition(1,15)
list.AddAtPosition(1,15)
list.AddAtLast(20)
// list.deleteByValue(15)
list.deleteByValue(10)
// list.deleteByValue(20)
console.log(list.size());

list.print() 