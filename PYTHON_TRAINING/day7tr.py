# import threading

# def ATMA():
#     print("ATM is running")

# def ATMB():
#     print("ATM is running")


# thread1 = threading.Thread(target=ATMA)
# thread2 = threading.Thread(target=ATMB)
# thread1.start()
# thread2.start()

# import threading

# def ATMA():
#     print("ATM A")

# def ATMB():
#     for i in range(10):
#         print("ATM B")


# thread1 = threading.Thread(target=ATMA)
# thread2 = threading.Thread(target=ATMB)
# thread1.start()
# thread2.start()


# import threading
# import time

# def task():
#     for i in range(6):
#         print(i)
#         time.sleep(0.5)
# t1 = threading.Thread(target=task)
# t1.start()


# import threading

# def greet(name):
#     print("Hello",name)
# t1 = threading.Thread(
#     target=greet, args=("Surya",)
# )

# t1.start()

# try:
#     age = int(input("Enter your age: "))
# except ValueError:
#     print("Please enter numbers only.")

# try:
#     result = 10 + "20"
# except TypeError:
#     print("Cannot add a number and a string.")

# try:
#     students = ["Alice", "Bob", "Charlie"]
#     print(students[5])
# except IndexError:
#     print("Index out of range.")

# try:
#     file = open("data.txt", "r")
# except FileNotFoundError:
    # print("File not found.")




# class Student:
#     def __init__(self, name):
#         self.name = name
#     def display(self):
#         print("Name:", self.name)
# s1 = Student("Surya")
# s1.display()    


# class ATM:
#     def __init__(self):
#         self.account = BankAccount()

#     def withdraw(self, amount):
#         self.account.get_blalance(amount)




# class BankAccount:
    
    
#     def __init__(self, balance):
#         self.__balance = balance   

   
#     def deposit(self, amount):
#         self.__balance += amount
#         print(f"₹{amount} deposited successfully.")

 
#     def withdraw(self, amount):
#         if amount > self.__balance:
#             print("Insufficient Balance")
#         else:
#             self.__balance -= amount
#             print(f"₹{amount} withdrawn successfully.")

   
#     def show_balance(self):
#         print(f"Current Balance: ₹{self.__balance}")


# account = BankAccount(10000)


# account.deposit(5000)


# account.withdraw(2000)

# account.show_balance()

#INHERITANCE PROGRAM
# class vehicle:
#     def start(self):
#         print("Vehicle is starting")

# class car(vehicle):
#     pass
# c = car()
# c.start()


# #Multiple Inheritance
# class person:
#     def show(self):
#         print("Person is doing something")

# class student(person):
#     def showt(self):
#         print("Student ")

# class Intern(student):
#     def intern(self):
#         print("Intern is doing something")
# i = Intern()
# i.show()
# i.intern()
# i.showt()

# class person:
#     def show(self):
#         print("Person is doing something")
# class Student(person):
#     print("Person ")
# class Employee(person):
#     pass
# s = Student()
# e = Employee()

# s.show()
# e.show()
'''
class Person():
    def nigga(self):
        print("I hate nigga")
class student(Person):
    def m(self):
        print("study")
e = Person()
s = student()

e.nigga()
s.m()
'''
# class A():
#     def t(self):
#         print("hi")
# class B(A):
#     def s(self):
#         print("Man")

'''
class Order():
    def place_order(self):
        print("Order placed Succes")

class Onlineorder(Order):
    def track_order(self):
        print("Order is out for delivery")
e = Order()
s = Onlineorder()

e.place_order()
s.track_order()
'''

# #MULTI LEVEL
'''class User():
    def login(self):
        print("login successful")
class Intern(User):
    def submit_project(self):
        print("Project submitted")
class TeamLead(Intern):
    def review_project(self):
        print("ok")
e = User()
e = Intern()
e = TeamLead()

e.login()
e.submit_project()
e.review_project()
'''

#HEIRARICHAL INHERITANCE

# class Product():
#     def show_product(self):
#         print("Product details")
# class Electronics(Product):
#     def Show_waranty(self):
#         n = input()
#         if n in ["Mobile","Laptop","TV"]:
#             print("Waranty : 2years")
# class Clothing(Product):
#     def show_size(self):
#         print("Size : A")
# e = Product()
# s = Electronics()
# s1 = Clothing()
# e.show_product()
# s.Show_waranty()    
# s1.show_size()

'''
class User():
    def login(self):
        print("Login successful")
class Student(User):
    def submit_assign(self):
        print("Assignment submitted")
class trainer(User):
    def conduct_session(self):
        print("Session conducted")
class Mentor(Student,trainer):
    def provide_guidance(self):
        print("Guidance provided")
e = User()
s = Student()
t = trainer()
m = Mentor()
e.login()
s.submit_assign()
t.conduct_session()
m.provide_guidance()'''

"""
class Animal:
    def sound(self):
        return "Roar"
class Dog(Animal):
    def sound(self):
        return "Woof"
class Cat(Animal):
    def sound(self):
        return "Meow"
#method overririding which is POLYNORPHIC BEHAVIOR
animals = [ Cat(),Dog(),Animal()]
for animal in animals:
    print(animal.sound())
"""



# class example:
#     def add (self,a,b):
#         x = a+b
#         return x
#     def add (self,a,b,c):
#         x = a+b+c
#         return x

# obj = example()
# print(obj.add(100,20,9))
# print(obj.add(1,2,5))



'''class UPI():
    def mk_payment(self,amount):
        print(f"Payment of ₹{amount} successful")
class Card():
    def mk_payment(self,amount):
        print(f"Payment of ₹{amount} successful")
class NetBanking():
    def mk_payment(self,amount):
        print(f"Payment of ₹{amount} successful")
s = UPI()
e = Card()
n = NetBanking()
s.mk_payment(1000)
e.mk_payment(2000)
n.mk_payment(3000)
'''

'''from abc import ABC, abstractmethod

class Vehicle(ABC):
    @abstractmethod
    def start(self):
        pass
class Car(Vehicle):
    def start(self):
        print("Car Started")

car = Car()

car.start()

'''





