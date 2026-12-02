import pytest

from services.classifier import InsectClassifier


@pytest.fixture
def classifier():

    # Création de l'objet sans charger BioCLIP 2
    return InsectClassifier.__new__(
        InsectClassifier
    )


def test_identified(classifier):

    result = classifier.determine_status(
        similarity=0.35,
        best_score=90,
        second_score=5
    )

    assert result == "identified"


def test_unknown(classifier):

    result = classifier.determine_status(
        similarity=0.10,
        best_score=90,
        second_score=5
    )

    assert result == "unknown"


def test_uncertain_low_score(classifier):

    result = classifier.determine_status(
        similarity=0.35,
        best_score=40,
        second_score=20
    )

    assert result == "uncertain"


def test_uncertain_small_margin(classifier):

    result = classifier.determine_status(
        similarity=0.35,
        best_score=52,
        second_score=45
    )

    assert result == "uncertain"


def test_threshold_boundaries(classifier):

    result = classifier.determine_status(
        similarity=0.20,
        best_score=50,
        second_score=35
    )

    assert result == "identified"


def test_unknown_priority(classifier):

    result = classifier.determine_status(
        similarity=0.10,
        best_score=40,
        second_score=35
    )

    assert result == "unknown"