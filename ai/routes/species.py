import unicodedata

from fastapi import (
    APIRouter,
    Request,
    Query,
    HTTPException
)

from typing import Literal


router = APIRouter(
    prefix="/species",
    tags=["Species"]
)


def normalize_text(value: str):

    normalized = unicodedata.normalize(
        "NFD",
        value.casefold()
    )

    return "".join(
        char for char in normalized
        if not unicodedata.combining(char)
    )


def get_catalog(request: Request):

    return request.app.state.classifier.species


@router.get("")
def get_species(
    request: Request,
    search: str = Query("", max_length=100),
    order: str = Query("", max_length=100),
    family: str = Query("", max_length=100),
    sort: Literal["name", "observations"] = "name",
    page: int = Query(1, ge=1),
    limit: int = Query(12, ge=1, le=100)
):

    species = get_catalog(request)

    normalized_search = normalize_text(search.strip())

    filtered = []

    for item in species:

        scientific_name = normalize_text(
            item.get("scientificName") or ""
        )

        common_name = normalize_text(
            item.get("commonName") or ""
        )

        if normalized_search and (
            normalized_search not in scientific_name
            and normalized_search not in common_name
        ):
            continue

        if order and item.get("order") != order:
            continue

        if family and item.get("family") != family:
            continue

        filtered.append(item)

    if sort == "observations":

        filtered.sort(
            key=lambda item: (
                item.get("occurrenceCount") or 0
            ),
            reverse=True
        )

    else:

        filtered.sort(
            key=lambda item: normalize_text(
                item.get("commonName")
                or item.get("scientificName")
                or ""
            )
        )

    total = len(filtered)

    total_pages = (total + limit - 1) // limit

    start = (page - 1) * limit

    end = start + limit

    return {
        "items": filtered[start:end],
        "pagination": {
            "page": page,
            "limit": limit,
            "total": total,
            "totalPages": total_pages
        }
    }


@router.get("/filters")
def get_filters(request: Request):

    species = get_catalog(request)

    orders = sorted({
        item["order"]
        for item in species
        if item.get("order")
    })

    families = sorted({
        item["family"]
        for item in species
        if item.get("family")
    })

    return {
        "orders": orders,
        "families": families
    }


@router.get("/{species_id}")
def get_species_by_id(
    species_id: int,
    request: Request
):

    species = get_catalog(request)

    for item in species:

        if item["id"] == species_id:
            return item

    raise HTTPException(
        status_code=404,
        detail="Espèce introuvable."
    )