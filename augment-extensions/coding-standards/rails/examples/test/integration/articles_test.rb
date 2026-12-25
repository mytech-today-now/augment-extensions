require "test_helper"

class PublicArticlesTest < ActionDispatch::IntegrationTest
  test "index displays published articles and omits drafts" do
    get articles_path

    assert_response :success
    assert_select "article h2 a", text: "Published article"
    assert_select "article h2 a", text: "Draft article", count: 0
  end

  test "show renders a published article" do
    get article_path(articles(:published))

    assert_response :success
    assert_select "article h2", text: "Published article"
  end
end
