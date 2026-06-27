'''a = [10,20,30,40,50,60]
print(a[-2])
a.append(60)
print(a)
a.insert(4,45)
a.extend([4,45])
print(a)

a[1] = 25
print(a.pop())
print(a)
a.remove(45)
del a[4]
print(a)
del a[0:10] #a.clear()
print(a)'''
a = [10,20,30,40,50,60]
ascii = [i+5 for i in a]
print(ascii)