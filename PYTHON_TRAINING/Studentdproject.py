class Studentdetails:

    def __init__(self, Student_id, Stu_name, Stu_percentage):
        self.Student_id = Student_id
        self.Stu_name = Stu_name
        self.Stu_percentage = Stu_percentage

    def display_student(self):
        print("Student ID :", self.Student_id)
        print("Student Name :", self.Stu_name)
        print("Percentage :", self.Stu_percentage)

    def check_internship(self):

        if self.Stu_percentage >= 75:
            print(self.Stu_name, "got internship")

        else:
            print(self.Stu_name, "did not get internship")


student = Studentdetails(101, "Subhash", 82)

student.display_student()
student.check_internship()