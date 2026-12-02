import argparse
import json
import time
from pathlib import Path

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry


BASE_URL = "https://api.gbif.org/v1"

OUTPUT_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "species.json"
)

session = requests.Session()

retry = Retry(
    total=3,
    backoff_factor=1,
    status_forcelist=[429, 500, 502, 503, 504],
    allowed_methods=["GET"]
)

session.mount(
    "https://",
    HTTPAdapter(max_retries=retry)
)

session.headers.update({
    "User-Agent": "WhatTheBug/1.0 (Educational project)"
})


def request_gbif(endpoint, params=None):
    response = session.get(
        f"{BASE_URL}/{endpoint}",
        params=params,
        timeout=30
    )

    response.raise_for_status()

    return response.json()


def get_insecta_key():
    result = request_gbif(
        "species/match",
        {
            "name": "Insecta",
            "rank": "CLASS",
            "strict": "true"
        }
    )

    if (
        "usageKey" not in result
        or result.get("matchType") != "EXACT"
    ):
        raise RuntimeError(
            "Impossible de trouver le taxon Insecta"
        )

    return result["usageKey"]


def get_species_keys(insecta_key, limit):
    result = request_gbif(
        "occurrence/search",
        {
            "taxonKey": insecta_key,
            "country": "FR",
            "limit": 0,
            "facet": "speciesKey",
            "facetLimit": limit
        }
    )

    for facet in result.get("facets", []):
        if facet["field"].upper() == "SPECIES_KEY":
            return facet.get("counts", [])

    return []


def get_french_name(species_key, fallback):
    offset = 0

    while True:
        result = request_gbif(
            f"species/{species_key}/vernacularNames",
            {
                "limit": 100,
                "offset": offset
            }
        )

        names = result.get("results", [])

        for name in names:
            if (
                name.get("language") in ["fra", "fre", "fr"]
                and name.get("vernacularName")
            ):
                return name["vernacularName"]

        if result.get("endOfRecords") or not names:
            break

        offset += len(names)

    return fallback


def get_species_details(species_key, occurrence_count):
    result = request_gbif(
        f"species/{species_key}"
    )

    if result.get("rank") != "SPECIES":
        return None

    if result.get("class") != "Insecta":
        return None

    if result.get("taxonomicStatus") != "ACCEPTED":
        return None

    scientific_name = result.get("canonicalName")

    if not scientific_name:
        return None

    common_name = get_french_name(
        species_key,
        scientific_name
    )

    return {
        "id": species_key,
        "gbifKey": species_key,
        "scientificName": scientific_name,
        "commonName": common_name,
        "kingdom": result.get("kingdom"),
        "phylum": result.get("phylum"),
        "class": result.get("class"),
        "order": result.get("order"),
        "family": result.get("family"),
        "genus": result.get("genus"),
        "occurrenceCount": occurrence_count
    }


def generate_catalog(limit):
    insecta_key = get_insecta_key()

    print(f"Identifiant Insecta : {insecta_key}")
    print("Récupération des espèces...")

    entries = get_species_keys(insecta_key, limit)

    if not entries:
        raise RuntimeError(
            "Aucune espèce récupérée depuis GBIF"
        )

    print(f"{len(entries)} espèces candidates trouvées")

    species_list = []
    seen_keys = set()

    for index, entry in enumerate(entries, start=1):
        species_key = int(entry["name"])
        count = entry["count"]

        if species_key in seen_keys:
            continue

        print(
            f"[{index}/{len(entries)}] "
            f"Récupération de l'espèce {species_key}"
        )

        species = get_species_details(
            species_key,
            count
        )

        if species:
            species_list.append(species)
            seen_keys.add(species_key)

        time.sleep(0.2)

    if not species_list:
        raise RuntimeError("Catalogue vide")

    species_list.sort(
        key=lambda species: species["occurrenceCount"],
        reverse=True
    )

    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    temporary_path = OUTPUT_PATH.with_suffix(".tmp")

    with open(temporary_path, "w", encoding="utf-8") as file:
        json.dump(
            species_list,
            file,
            ensure_ascii=False,
            indent=4
        )

    temporary_path.replace(OUTPUT_PATH)

    print("\n=== GÉNÉRATION TERMINÉE ===")
    print(f"Espèces enregistrées : {len(species_list)}")
    print(f"Fichier : {OUTPUT_PATH}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()

    parser.add_argument(
        "--limit",
        type=int,
        default=300
    )

    args = parser.parse_args()

    if not 1 <= args.limit <= 1000:
        parser.error("--limit doit être compris entre 1 et 1000")

    generate_catalog(args.limit)