import torch

from config import MIN_INSECT_SCORE


class ImageValidator:

    CATEGORIES = {
        "insect": [
            "Insecta",
            "Coleoptera",
            "Lepidoptera",
            "Hymenoptera",
            "Diptera",
            "Hemiptera",
            "Orthoptera",
            "Odonata",
            "Mantodea",
            "Dermaptera",
            "Blattodea",
            "Phasmatodea"
        ],
        "arachnid": [
            "Arachnida",
            "Araneae",
            "Scorpiones",
            "Opiliones",
            "Acari"
        ],
        "other_invertebrate": [
            "Gastropoda",
            "Chilopoda",
            "Diplopoda",
            "Annelida",
            "Crustacea"
        ],
        "animal": [
            "Mammalia",
            "Aves",
            "Reptilia",
            "Amphibia",
            "Actinopterygii"
        ],
        "plant": [
            "Plantae",
            "Magnoliopsida",
            "Liliopsida"
        ],
        "person": [
            "Homo sapiens",
            "human",
            "person"
        ],
        "object": [
            "car",
            "furniture",
            "computer",
            "everyday object"
        ],
        "landscape": [
            "landscape",
            "building",
            "city",
            "road"
        ]
    }

    def __init__(self, model, tokenizer, device):
        self.model = model
        self.tokenizer = tokenizer
        self.device = device

        self.labels = list(self.CATEGORIES.keys())

        self.text_features = self.prepare_categories()

    @torch.inference_mode()
    def prepare_categories(self):

        all_features = []

        self.category_ranges = {}

        start = 0

        for category, prompts in self.CATEGORIES.items():

            tokens = self.tokenizer(prompts).to(
                self.device
            )

            features = self.model.encode_text(tokens)

            features = torch.nn.functional.normalize(
                features,
                dim=-1
            )

            all_features.append(features)

            end = start + len(prompts)

            self.category_ranges[category] = (
                start,
                end
            )

            start = end

        return torch.cat(all_features, dim=0)

    @torch.inference_mode()
    def validate(self, image_features):

        similarities = (
            image_features @ self.text_features.T
        )[0]

        category_similarities = []

        for category in self.labels:

            start, end = self.category_ranges[category]

            best_similarity = similarities[start:end].max()

            category_similarities.append(
                best_similarity
            )

        category_similarities = torch.stack(
            category_similarities
        )

        logits = (
            self.model.logit_scale.exp()
            * category_similarities
        )

        scores = logits.softmax(dim=-1)

        best_index = scores.argmax().item()

        insect_index = self.labels.index("insect")

        insect_score = scores[insect_index].item()

        best_category = self.labels[best_index]

        return {
            "isInsect": (
                best_category == "insect"
                and insect_score >= MIN_INSECT_SCORE
            ),
            "category": best_category,
            "insectScore": round(insect_score * 100, 2),
            "categories": [
                {
                    "name": label,
                    "score": round(scores[i].item() * 100, 2)
                }
                for i, label in enumerate(self.labels)
            ]
        }