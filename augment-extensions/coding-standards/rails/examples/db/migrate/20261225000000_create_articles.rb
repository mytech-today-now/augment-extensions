class CreateArticles < ActiveRecord::Migration[8.1]
  def change
    create_table :articles do |t|
      t.string :title, null: false, limit: 160
      t.text :body, null: false
      t.boolean :published, null: false, default: false
      t.timestamps null: false
    end

    add_index :articles, [:published, :created_at]
  end
end
