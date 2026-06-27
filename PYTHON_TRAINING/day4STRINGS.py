'''dic = {1:'the',2:'man',3:'and',4:'myth',5:'wonderful'}
print(dic)
print(dic[1])
print(dic)
d = {1:'the',2:'for',4:'part',5:'king',6:'pin',7:'narco',8:'walter',9:'white',10:'heisenberg'}
d1 = dic.copy()
print(dic)
'''
'''
#string
str  = "qiucklazydog"
print(str[::-1])
for i in str:
    if i == "a" or i == "e" or i == "i" or i == "o" or i == "u":
        
        print(i)

#METHOD 2
'''
''' 
rev = str[::-1]
for char in str:
    res = res + char   #CENCATINATION
print(rev)
'''
# str = "qiucklazydog"
# res = ""
# a = 'aeiou'
# rev = str[::-1]
# for char in str:
#     if char in a:
#         res = res + char
# print(rev)
"""
#ANOTHER METHOD
s = input("Enter a string: ")
vowels = "aeiouAEIOU"
result = ""

    for ch in s:
        if ch not in vowels:
            result = ch + result
print(result)
"""
'''
#UPPER LOWER
str = "HELLO"
print(str.upper())
str = str.lower()
print(str)
str = "HELLO"
str1 = str.replace("HELL","ABC")
print(str.isnumeric())
print(str)'''
'''
#upper lower count
t = "HELLO Everyone present here a very warm Welcome to all "
print(t.capitalize())
u = 0
l = 0
for i in t:
    if i.isupper():
        u = u + 1
    elif i.islower():
        l = l + 1  
print("Upper case letters: ",u)
print("Lower case letters: ",l)
print(t.split())
'''
#DIGITS IN STRING
'''
s = "fai9la is a gre4t s7ng"
for i in s:

    if i.isdigit():
        print(i)
print(s.isdigit())'''
'''
s = "fai9la is a gre4t s7ng"
s2 = "man has thi9gs c4nt t7ll a himself"
s3 = "al9iaf si a t4erg n7s"
print(sorted(s) == sorted(s3))

for i in s2:
    if i == "a" or i == "e" or i == "i" or i == "o" or i == "u":
        print((i))
'''
'''
print(s2)   
#last occurrence of a in s2
strev = s2[::-1]
occ = len(s2 - 1) - strev.find("a") - 1
print(occ)'''

'''
dic == d = {}
st1 = "LISTEN"
st2 = "SILENT"
for i in st1:
    dic[i] = dic.get(i,0)+1
for i in st2:
    d[i] = d.get(i,0)+1
if dic.keys == d[st2]:
        print("ANAGRAM")
#  count = {}
dic = {'a': 1,'b':1}'''

'''
w = "abscdeefghhjibfklnkjinpqrst"
d = {'a': 1,'b':2,'c':1,}
for ch in w:
    d[ch] = d.get(ch,0)+1
print(d)'''

'''n = 10
while n%2 == 0:
    print(n)
    n = n//2'''
'''
t1 = 0
t2 = 1
n = 8

for i in range(n):
    print(t1)
    t3 = t1 + t2
    t1 = t2
    t2 = t3
    print(t1)'''
'''
num = 156
sum = 0

while num > 0:
    rem = num % 10
    sum = sum + rem
    num = num // 10
print(sum)'''
'''
pl1 = int(input("player 1 Enter: "))
pl2 = int(input("player 2 Enter: "))
if pl1 == 0:
    print("pl1 STONE ")
elif pl1 == 1:
    print("pl1 PAPER ") 
else:
    print("pl1 SCISSORS ")

if pl2 == 0:
    print("pl2 STONE ")
elif pl2 == 1:
    print("pl2 PAPER ")
else:
    print("pl2 SCISSORS ")

while pl1 > pl2 or pl2 > pl1 :
    print("PL1 WINS")
    break
    # if pl1 == 0 and pl2 == 2:
    #     print("PL1 WINS")
    #     break
    # elif pl1 == 1 and pl2 == 0:
    #     print("PL1 WINS")
    #     break
    # elif pl1 == 2 and pl2 == 1:
    #     print("PL1 WINS")
    #     break
    # else:
    #     print("PL2 WINS")
    #     break
'''



