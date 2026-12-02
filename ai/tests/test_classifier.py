from pathlib import Path
from PIL import Image

from services.classifier import InsectClassifier


def main():

    classifier = InsectClassifier()

    image_path = (
        Path(__file__).parent / "coccinelle.jpg"
    )

    with Image.open(image_path) as image:
        result = classifier.predict(image)

    print("\n=== WHAT THE BUG ===\n")

    print(f"Statut : {result['status']}")
    print(f"Message : {result['message']}")

    print(
        f"Score insecte : "
        f"{result['validation']['insectScore']} %"
    )

    print(f"Métriques : {result['metrics']}")

    for index, prediction in enumerate(
        result["predictions"],
        start=1
    ):
        print(
            f"\n{index}. "
            f"{prediction['commonName']}"
        )

        print(f"Score : {prediction['score']} %")

        print(
            f"Similarité : "
            f"{prediction['similarity']}"
        )


if __name__ == "__main__":
    main()