from pathlib import Path
from PIL import Image

from services.classifier import InsectClassifier


def main():
    classifier = InsectClassifier()

    image_path = (
        Path(__file__).parent / "coccinelle.jpg"
    )

    with Image.open(image_path) as image:
        predictions = classifier.predict(image)

    print("\n=== WHAT THE BUG ===\n")

    for index, prediction in enumerate(predictions, start=1):
        print(
            f"{index}. {prediction['commonName']} "
            f"({prediction['scientificName']})"
        )

        print(f"Score : {prediction['score']} %\n")


if __name__ == "__main__":
    main()