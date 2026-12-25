class ArticlesController < ApplicationController
  def index
    @articles = Article.published.order(created_at: :desc, id: :desc)
  end

  def show
    @article = Article.published.find(params[:id])
  end
end
