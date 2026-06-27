#MODULES PACKAGES
#ITERATORS
'''num = [10,20,30]

iterator = iter(num)

print(next(iterator))
print(next(iterator))
print(next(iterator))
'''
'''#GENERATOR
def numbers():
    yield 1
    yield 2
    yield 3

gen = numbers()

print(next(gen))
print(next(gen))
print(next(gen))
'''
#DECORATOR

# @decorator_name
# def function():
#     pass
'''
def decorator(func):
    def wrapper():
        print("Before Function")

        func()

        print("After Function")

    return wrapper
'''
'''@decorator
def greet():
    print("Hello")
greet()'''


##HOME WORK SUMS

#1
'''class Student:
    def id(self,id):
        return id
    def name(self,name):
        return name
    def age(self,age):
        return age
o = Student()
print(o.name("ram"))
print(o.age(24))
print(o.id(1))'''

#2
'''class Employee:
    def emp_id(self,id):
        return id
    def emp_name(self,name):
        return name
    def salary(self,age):
        return age
o = Employee()
print(o.emp_id("007"))
print(o.emp_name("Marco"))
print(o.salary(1000000000000))'''



'''class Car():
    def brand(self):
        print("Chaverlete")
    def model(self):
        print("s7")
    def year(self):
        print("1999")
m1 = Car()
m2 = Car()
m1.brand()
m1.model()
m1.year()
m2.brand()
m2.model()
m2.year()'''


#INIT TYPE
'''class Car():
    def __init__(self,brand,model,year):
        self.brand = brand
        self.model = model
        self.year = year
    def display(self):
        return f"model = {self.model}\n brand = {self.brand}\n year = {self.year}"
wagon = Car("Mustang","German",1999)
wagono = Car("XUV","TOYOTA",2020)
print(wagono.display())
print(wagon.display())'''

























