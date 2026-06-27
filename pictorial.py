import tkinter as tk

# Create the main window
window = tk.Tk()
window.title("blue Background, gold Letter")

# Set the window size (width x height)
window.geometry("300x300")

# Set the background color of the window to red
window.configure(bg="blue")

# Create a label with a blue letter, red background, and large font
letter_label = tk.Label(window, text="RAM", fg="gold", bg="blue", font=("Arial", 150, "bold"))

# Center the label in the window
letter_label.pack(expand=True)

# Run the application
window.mainloop()