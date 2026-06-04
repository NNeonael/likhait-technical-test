namespace :db do
  namespace :seed do
    task if_empty: :environment do
      if Expense.count.zero?
        Rake::Task['db:seed'].invoke
        puts "Seeded successfully"
      else
        puts "DB already has data, skipping seed"
      end
    end
  end
end