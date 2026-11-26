CREATE DATABASE restaurant_db;

USE restaurant_db;

SHOW TABLES;

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

INSERT INTO categories (name) VALUES
('Indian'),
('Chinese'),
('Italian'),
('Fast Food'),
('Beverage'),
('Desserts');

SELECT * FROM categories;

CREATE TABLE foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    availability VARCHAR(30) DEFAULT 'Available',
    image TEXT
);

INSERT INTO foods
(name, price, category, description, availability, image)
VALUES
('Paneer Tikka', 220, 'Indian', 'Soft paneer cubes marinated with Indian spices and grilled to perfection.', 'Available', '../Images/paneer-tikka.jpg'),

('Butter Paneer', 240, 'Indian', 'Creamy paneer cooked in a rich buttery tomato gravy.', 'Available', '../Images/butter-paneer.jpg'),

('Masala Dosa', 150, 'Indian', 'Crispy South Indian dosa filled with spicy potato masala.', 'Available', '../Images/masala-dosa.jpg'),

('Veg Biryani', 210, 'Indian', 'Aromatic basmati rice cooked with fresh vegetables and flavorful spices.', 'Available', '../Images/veg-biryani.jpg'),

('Veg Hakka Noodles', 180, 'Chinese', 'Stir-fried noodles tossed with fresh vegetables and Chinese sauces.', 'Available', '../Images/hakka-noodles.jpg'),

('Veg Manchurian', 170, 'Chinese', 'Crispy vegetable balls tossed in a delicious Manchurian sauce.', 'Available', '../Images/manchurian.jpg'),

('Schezwan Fried Rice', 190, 'Chinese', 'Spicy fried rice prepared with vegetables and Schezwan sauce.', 'Available', '../Images/schezwan-rice.jpg'),

('Spring Rolls', 160, 'Chinese', 'Crispy rolls filled with seasoned fresh vegetables.', 'Available', '../Images/spring-rolls.jpg'),

('Margherita Pizza', 299, 'Italian', 'Classic pizza topped with tomato sauce, mozzarella and fresh herbs.', 'Available', '../Images/margherita-pizza.jpg'),

('Pasta Alfredo', 260, 'Italian', 'Creamy Alfredo pasta prepared with rich white sauce and herbs.', 'Available', '../Images/pasta-alfredo.jpg'),

('Arrabbiata Pasta', 250, 'Italian', 'Pasta tossed in a spicy tomato and garlic Arrabbiata sauce.', 'Available', '../Images/arrabbiata-pasta.jpg'),

('Garlic Bread', 140, 'Italian', 'Toasted bread topped with garlic butter and herbs.', 'Available', '../Images/garlic-bread.jpg'),

('Classic Burger', 199, 'Fast Food', 'Juicy vegetable patty served in a soft burger bun with fresh toppings.', 'Available', '../Images/classic-burger.jpg'),

('Cheese Burger', 229, 'Fast Food', 'Delicious burger with a crispy patty, melted cheese and fresh vegetables.', 'Available', '../Images/cheese-burger.jpg'),

('French Fries', 120, 'Fast Food', 'Golden crispy potato fries seasoned to perfection.', 'Available', '../Images/french-fries.jpg'),

('Veg Sandwich', 150, 'Fast Food', 'Fresh vegetables layered between toasted bread with delicious sauces.', 'Available', '../Images/veg-sandwich.jpg'),

('Fresh Lemonade', 99, 'Beverage', 'Refreshing lemonade prepared with fresh lemon and chilled water.', 'Available', '../Images/fresh-lemonade.jpg'),

('Cold Coffee', 130, 'Beverage', 'Chilled creamy coffee blended with milk and ice.', 'Available', '../Images/cold-coffee.jpg'),

('Mango Shake', 140, 'Beverage', 'Thick and creamy mango shake made with fresh mangoes.', 'Available', '../Images/mango-shake.jpg'),

('Masala Chaas', 70, 'Beverage', 'Refreshing buttermilk blended with Indian spices and herbs.', 'Available', '../Images/masala-chaas.jpg'),

('Chocolate Brownie', 149, 'Desserts', 'Rich and fudgy chocolate brownie served as a delicious dessert.', 'Available', '../Images/chocolate-brownie.jpg'),

('Gulab Jamun', 110, 'Desserts', 'Soft milk-solid dumplings soaked in sweet sugar syrup.', 'Available', '../Images/gulab-jamun.jpg'),

('Ice Cream', 120, 'Desserts', 'Creamy and delicious ice cream served chilled.', 'Available', '../Images/ice-cream.jpg'),

('Cheesecake', 180, 'Desserts', 'Smooth and creamy cheesecake with a delicious dessert base.', 'Available', '../Images/cheesecake.jpg'),

('Veg Seekh Kebab', 190, 'Indian', 'Grilled vegetable seekh kebabs prepared with aromatic Indian spices and herbs.', 'Available', '../Images/veg-seekh-kabab.jpg');

SELECT * FROM foods;

