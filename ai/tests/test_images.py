from pathlib import Path
from PIL import Image

from services.classifier import InsectClassifier


def main():

    classifier = InsectClassifier()

    images_dir = (
        Path(__file__).parent / "images"
    )

    for path in sorted(images_dir.iterdir()):

        if path.suffix.lower() not in [
            ".jpg",
            ".jpeg",
            ".png",
            ".webp"
        ]:
            continue

        print("\n" + "=" * 50)
        print(f"Image : {path.name}")

        with Image.open(path) as image:
            result = classifier.predict(image)

        print(f"Statut : {result['status']}")

        print(
            f"Catégorie : "
            f"{result['validation']['category']}"
        )

        print(
            f"Score insecte : "
            f"{result['validation']['insectScore']} %"
        )

        if result["metrics"]:
            print(f"Métriques : {result['metrics']}")

        if result["predictions"]:

            best = result["predictions"][0]

            print(
                f"Espèce proposée : "
                f"{best['scientificName']}"
            )

            print(f"Score : {best['score']} %")


if __name__ == "__main__":
    main()