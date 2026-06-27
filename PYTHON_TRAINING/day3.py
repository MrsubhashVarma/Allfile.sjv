'''for i in range(20):
    
    if i % 2 == 0:
        print(i)
'''

'''
#PROGRAM FOR EVEN ODD IN RNADOM LIST INDENTATION IS IMPORTANT
l = [2,3,4,5,6,7,8,9,11,22,42,5,256,76,89,91,40,50,60,70,80,90,100]

even =[]

for i in l:
    if i % 2 == 0:
        even.append(i)
print(even)
odd = []
for j in l:
    if j % 3 == 0:
        odd.append(j)
print(odd)
'''
'''
l = [2,3,4,5,6,7,8,9,11,22,42,5,256,76,89,91,40,50,60,70,80,90,100]
by3 = []
by5 = []
for i in l:
    if i%3 == 0:
        by3.append(i)
print(by3)
for k in l:
    if k%5 == 0:
        by5.append(k)
print(by5)
'''
#slicing
'''
t = ('w','r','t','y','u','u','a','u','s','d','e','v','a','n','s','h','a','n','d')
print(t[9:16])
'''
'''
tup = (8,4,5,2,1,9)
print(tup[0:4])

q,*w,r = tup
print(q)
print(w) #startong from a elememnt in tuple
print(r)

s = [45,78,34,1,2,3,4,5,6,7,'nan','qwrty,5,6,78,45,4,5,6']
print(s)
#list
print(type(s))
s1 = set(s)
s[1] = 60

'''

'''
s = [45,78,34,1,2,3,4,5,6,7,'nan','qwrty',5,6,78,45,4,5,6]
s1 = ["hari",67,5,45,8,98,96,23,'there','num','key']
print(s is s1)
print(s!=s1)
print(s<=s1)
print(s>=s1)
print(s == s1)
'''
'''
d = {'name':'john','age':30,'city':'india'}
print(d['name'])
l = ['w','r','t','y','u','u','a','u','s','d','e','v','a','n','s','h','a','n','d']
print(*l)
 '''
s = {1,2,3,"Ram","hanuamn","laxman",8,9,10,'H','A'}

s.add("ramayan")
print(s)
s.remove('H')

print(s)

