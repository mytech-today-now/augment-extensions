class Article < ApplicationRecord
  scope :published, -> { where(published: true) }

  validates :title, presence: true, length: { maximum: 160 }
  validates :body, presence: true
end
