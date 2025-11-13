graph = {
    'A':['B'],
    'B':['C','H'],
    'C':['D'],
    'H':['I','J','M'],
    'D':['E','G'],
    'I':[],
    'J':['K'],
    'M':[],
    'E':['F'],
    'G':[],
    'K':['L'],
    'F':[''],
    'L':[]
}
visited=[]
queue=[]

def A_to_F(node):
    visited.append(node)
    queue.append(node)
    while queue:
        m=queue.pop(0)
        print(m,end=" ")
        for neighbor in graph[m]:
            if neighbor not in visited:
                visited.append(neighbor)
                queue.append(neighbor)
        if(m=='F'):
            print(".",m,"found. Breaking Loop")
            break
A_to_F('A')      
   
