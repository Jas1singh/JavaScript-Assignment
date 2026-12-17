import os

script_dir = os.path.dirname(os.path.abspath(__file__))

folder_name = os.path.join(script_dir, "Assignment 4 - Number Pattern Analysis")

os.makedirs(folder_name, exist_ok=True)

for i in range(1,6):
    file_path = os.path.join(folder_name, f"Q{i}.js")
    with open(file_path, "w") as file:
        file.write(f'''/*\n# Assignment 4 - Number Pattern Analysis Using Loops and Conditions \n\n Question {i}: \n\n\n*/''')

print("Created successfully!")
print("Folder:", folder_name)