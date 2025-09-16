CREATE TABLE `products` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`description` text NOT NULL,
	`source_country` text NOT NULL,
	`category` text NOT NULL,
	`stock_amount` integer NOT NULL,
	`selling_price` real NOT NULL
);
