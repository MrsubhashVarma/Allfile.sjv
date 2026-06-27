class BankAccount:

    def __init__(self, accholder, account_num, balance):
        self.accholder = accholder
        self.account_num = account_num
        self.balance = balance

    def display_balance(self):
        print("\nAccount Holder :", self.accholder)
        print("Account Number :", self.account_num)
        print("Current Balance :", self.balance)

    def deposit(self, amount):
        self.balance = self.balance + amount
        print(amount, "deposited successfully")
        print("Updated Balance :", self.balance)

    def withdraw(self, amount):

        if amount <= self.balance:
            self.balance = self.balance - amount
            print(amount, "withdrawn successfully")
            print("Remaining Balance :", self.balance)

        else:
            print("Insufficient Balance")



name = input("Enter Account Holder Name : ")
acc_num = int(input("Enter Account Number : "))
balance = float(input("Enter Initial Balance : "))


account = BankAccount(name, acc_num, balance)


account.display_balance()


deposit_amount = float(input("\nEnter Deposit Amount : "))
account.deposit(deposit_amount)


withdraw_amount = float(input("\nEnter Withdraw Amount : "))
account.withdraw(withdraw_amount)


account.display_balance()