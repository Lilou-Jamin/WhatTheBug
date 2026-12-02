import json
from pathlib import Path

import torch
import open_clip
from PIL import Image

import hashlib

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
    def prepare_species(self, batch_size=32):

        names = [
            species["scientificName"]
            for species in self.species
        ]

        if not names:
            raise RuntimeError("Le catalogue est vide")

        cache_dir = (
            Path(__file__).resolve().parent.parent
            / ".cache"
        )

        cache_dir.mkdir(
            parents=True,
            exist_ok=True
        )

        cache_content = json.dumps(
            {
                "model": self.model_name,
                "species": names,
                "cacheVersion": 1
            },
            ensure_ascii=False
        )

        cache_hash = hashlib.sha256(
            cache_content.encode("utf-8")
        ).hexdigest()

        cache_path = (
            cache_dir / f"text_features_{cache_hash}.pt"
        )

        if cache_path.exists():

            print("Chargement des représentations en cache...")

            try:
                features = torch.load(
                    cache_path,
                    map_location=self.device,
                    weights_only=True
                )

                if (
                    isinstance(features, torch.Tensor)
                    and features.ndim == 2
                    and features.shape[0] == len(names)
                ):
                    return features

            except Exception:
                print("Cache invalide, recalcul nécessaire")

        print(
            f"Préparation de {len(names)} espèces..."
        )

        all_features = []

        for start in range(0, len(names), batch_size):

            batch = names[start:start + batch_size]

            tokens = self.tokenizer(batch).to(
                self.device
            )

            features = self.model.encode_text(tokens)

            features = (
                features
                / features.norm(dim=-1, keepdim=True)
            )

            all_features.append(features.cpu())

            processed = min(
                start + batch_size,
                len(names)
            )

            print(f"Espèces préparées : {processed}/{len(names)}")

        text_features = torch.cat(
            all_features,
            dim=0
        )

        torch.save(
            text_features,
            cache_path
        )

        print("Représentations enregistrées en cache !")

        return text_features.to(self.device)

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
            **species,
            "score": round(score.item() * 100, 2)
        })

        return predictions