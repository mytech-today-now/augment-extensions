from flask import Blueprint, Flask, abort, jsonify, render_template, request


catalog = Blueprint("catalog", __name__)

ITEMS = {
    1: {"id": 1, "title": "Sample book"},
}


@catalog.route("/items/<int:item_id>", methods=["GET"])
def item_detail(item_id):
    item = ITEMS.get(item_id)
    if item is None:
        abort(404)
    return jsonify({"item": item})


@catalog.route("/preview", methods=["GET"])
def item_preview():
    title = request.args.get("title", "Sample title")
    return render_template("item_preview.html", title=title)


@catalog.errorhandler(404)
def not_found(error):
    return jsonify({"error": {"code": "not_found", "message": "Item not found"}}), 404


def create_app(test_config=None):
    app = Flask(__name__, template_folder="templates")
    app.config.from_mapping(TESTING=False)
    if test_config is not None:
        app.config.update(test_config)
    app.register_blueprint(catalog, url_prefix="/catalog")
    return app
