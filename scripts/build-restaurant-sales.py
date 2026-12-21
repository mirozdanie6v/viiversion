from pathlib import Path
from shutil import copytree
root = Path(__file__).resolve().parents[1]
source = root / "site_assets/demo/restaurant-sales"
target = root / "public/demo"
copytree(source / "shared", target / "restaurant-sales-shared", dirs_exist_ok=True)
for client in sorted(source.iterdir()):
    if not client.is_dir() or client.name == "shared":
        continue
    for name in ("index.html", "menu.html", "data.json"):
        if not (client / name).is_file():
            raise RuntimeError(f"Missing {client.name}/{name}")
    copytree(client, target / client.name, dirs_exist_ok=True, ignore=lambda p, names: [n for n in names if n == "README.md"])
    print(f"Restaurant preview: /demo/{client.name}/")
