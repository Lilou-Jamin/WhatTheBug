import json
from pathlib import Path

import torch
import open_clip
from PIL import Image


class InsectClassifier:

    def __init__(self):
        self.model_name = "hf-hub:imageomics/bioclip-2"

        self.device = (
            "cuda" if torch.cuda.is_available() else "cpu"
        )

        print(f"Device utilisé : {self.device}")
        print("Chargement de BioCLIP 2...")

        self.model, _, self.preprocess = (
            open_clip.create_model_and_transforms(
                self.model_name
            )
        )

        self.model = self.model.to(self.device)
        self.model.eval()

        self.tokenizer = open_clip.get_tokenizer(
            self.model_name
        )

        self.species = self.load_species()
        self.text_features = self.prepare_species()

        print("BioCLIP 2 chargé avec succès !")

    def load_species(self):
        path = (
            Path(__file__).resolve().parent.parent
            / "data"
            / "species.json"
        )

        with open(path, "r", encoding="utf-8") as file:
            return json.load(file)

    @torch.inference_mode()
    def prepare_species(self):
        names = [
            species["scientificName"]
            for species in self.species
        ]

        tokens = self.tokenizer(names).to(self.device)

        text_features = self.model.encode_text(tokens)

        text_features = (
            text_features
            / text_features.norm(dim=-1, keepdim=True)
        )

        return text_features

    @torch.inference_mode()
    def predict(self, image: Image.Image, top_k: int = 3):
        image = image.convert("RGB")

        image_tensor = (
            self.preprocess(image)
            .unsqueeze(0)
            .to(self.device)
        )

        image_features = self.model.encode_image(
            image_tensor
        )

        image_features = (
            image_features
            / image_features.norm(dim=-1, keepdim=True)
        )

        logits = (
            self.model.logit_scale.exp()
            * image_features
            @ self.text_features.T
        )

        probabilities = logits.softmax(dim=-1)

        top_k = min(top_k, len(self.species))

        scores, indices = probabilities.topk(top_k, dim=-1)

        predictions = []

        for score, index in zip(scores[0], indices[0]):
            species = self.species[index.item()]

            predictions.append({
                "id": species["id"],
                "scientificName": species["scientificName"],
                "commonName": species["commonName"],
                "score": round(score.item() * 100, 2)
            })

        return predictions