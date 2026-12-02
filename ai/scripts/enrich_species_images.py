import argparse
import json
import time

from pathlib import Path
from urllib.parse import urlparse

import requests

from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry


GBIF_API = "https://api.gbif.org/v1"

SPECIES_FILE = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "species.json"
)


def create_session():

    session = requests.Session()

    retry = Retry(
        total=3,
        backoff_factor=1,
        status_forcelist=[429, 500, 502, 503, 504]
    )

    session.mount(
        "https://",
        HTTPAdapter(max_retries=retry)
    )

    session.headers.update({
        "User-Agent": "WhatTheBug/1.0 Educational project"
    })

    return session


def is_allowed_license(license_url):

    if not license_url:
        return False

    parsed = urlparse(license_url)

    if parsed.hostname not in [
        "creativecommons.org",
        "www.creativecommons.org"
    ]:
        return False

    return (
        parsed.path.startswith("/licenses/by/")
        or parsed.path.startswith("/publicdomain/zero/")
    )


def find_image(session, gbif_key):

    response = session.get(
        f"{GBIF_API}/occurrence/search",
        params={
            "taxonKey": gbif_key,
            "mediaType": "StillImage",
            "country": "FR",
            "limit": 30
        },
        timeout=30
    )

    response.raise_for_status()

    for occurrence in response.json().get("results", []):

        for media in occurrence.get("media", []):

            if media.get("type") != "StillImage":
                continue

            image_url = media.get("identifier")

            license_url = media.get("license")

            if not image_url:
                continue

            if urlparse(image_url).scheme != "https":
                continue

            if not is_allowed_license(license_url):
                continue

            return {
                "url": image_url,
                "license": license_url,
                "creator": media.get("creator"),
                "rightsHolder": media.get("rightsHolder"),
                "source": (
                    f"https://www.gbif.org/occurrence/"
                    f"{occurrence['key']}"
                )
            }

    return None


def save_catalog(species):

    temporary_file = SPECIES_FILE.with_suffix(".tmp")

    temporary_file.write_text(
        json.dumps(
            species,
            ensure_ascii=False,
            indent=4
        ),
        encoding="utf-8"
    )

    temporary_file.replace(SPECIES_FILE)


def main():

    parser = argparse.ArgumentParser()

    parser.add_argument(
        "--limit",
        type=int,
        default=None
    )

    args = parser.parse_args()

    if args.limit is not None and args.limit < 1:
        parser.error("--limit doit être supérieur à 0")

    species = json.loads(
        SPECIES_FILE.read_text(encoding="utf-8")
    )

    session = create_session()

    candidates = [
        item for item in species
        if "image" not in item
        and item.get("gbifKey")
    ]

    if args.limit is not None:
        candidates = candidates[:args.limit]

    total = len(candidates)

    for index, item in enumerate(candidates, start=1):

        print(
            f"[{index}/{total}] "
            f"{item['scientificName']}"
        )

        try:

            image = find_image(
                session,
                item["gbifKey"]
            )

            item["image"] = image

            if image:
                print("  Image trouvée")
            else:
                print("  Aucune image compatible")

            save_catalog(species)

        except requests.RequestException as error:

            print(f"  Erreur : {error}")

        time.sleep(0.3)

    session.close()

    print("\nEnrichissement terminé.")


if __name__ == "__main__":
    main()