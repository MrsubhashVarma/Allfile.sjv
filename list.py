l = list(map(int,input().split()))
f = [8,9,10,11,12,13,14,15,16,17,18,19,20]     

l.append(f)
print(l)
print(l[1:5])
l.extend(f)
print(l)
print(l[4:9:2])
print(l[0:8:2])