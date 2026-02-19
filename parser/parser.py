import ast
import sys
import json

file_path = sys.argv[1]

with open(file_path, "r", encoding="utf-8") as f:
    tree = ast.parse(f.read())

classes = []
functions = []

for node in ast.iter_child_nodes(tree):
    if isinstance(node, ast.ClassDef):
        methods = []
        for item in node.body:
            if isinstance(item, ast.FunctionDef):
                methods.append(item.name)

        classes.append({
            "name": node.name,
            "methods": methods
        })

    elif isinstance(node, ast.FunctionDef):
        functions.append(node.name)

print(json.dumps({
    "classes": classes,
    "functions": functions
}))
