import pytest

from application_factory import create_app


@pytest.fixture()
def client():
    app = create_app({"TESTING": True})
    return app.test_client()


def test_item_detail_returns_json(client):
    response = client.get("/catalog/items/1")

    assert response.status_code == 200
    assert response.is_json
    assert response.json == {"item": {"id": 1, "title": "Sample book"}}


def test_missing_item_returns_a_not_found_response(client):
    response = client.get("/catalog/items/999")

    assert response.status_code == 404
    assert response.json == {
        "error": {"code": "not_found", "message": "Item not found"}
    }


def test_preview_escapes_untrusted_html(client):
    response = client.get("/catalog/preview", query_string={"title": "<script>alert(1)</script>"})
    body = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "&lt;script&gt;alert(1)&lt;/script&gt;" in body
    assert "<script>" not in body
