# # max count of consecutive 1's in a binary string
'''
line = input("Binary:")
lis = []
count = 0
for i in line:
    if i == '1':
        count +=1
        lis.append(count)
    else:
        count = 0
print(lis)
print(max(lis))'''
'''

s = "11010101010101010111"
count = 0
maxc= 0
for char in s:
    if (char =="1"):
        count += 1
        maxc = max(maxc, count)
    else:
        count = 0
print(maxc)'''


#pattern programs
# n=6
# for i in range(6):          
#     for j in range(1,i + 1):        
#         print(j, end=" ")
#     print()



# n= 6
# for i in range(n):
#     for j in range(n-i):
#         print(" ", end=" ")
#     for j in range(i+1):
#         print("#", end=" ")
#     for j in range(i):
#         print("#", end=" ") 
#     print()
    
# for i in reversed(range(n-1)):
#     for j in range(n-i):
#         print(" ", end=" ")
#     for j in range(i+1):
#         print("#", end=" ")
#     for j in range(i):
#         print("#", end=" ") 
#     print()



# n = 5

# # Diamond pattern using the upper and lower halves
# for i in range(n):
#     print(" " * (n - i - 1) + "# " * (i + 1))

# for i in range(n - 2, -1, -1):
#     print(" " * (n - i - 1) + "# " * (i + 1))


#FUNCTIONS
def func(x,y):
    print(x+y)
func(5,6)