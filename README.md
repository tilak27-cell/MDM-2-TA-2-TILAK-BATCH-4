# Electronics Bazaar - TA-2 Mini Project

Hello Ma'am, 

This is my TA-2 Mini Project. I made an e-commerce website called **Electronics Bazaar**. I took my old single-page website from TA-1 and upgraded it. Now, it has multiple pages and works like a real website using **React Router** and **Event Handling**.

Here is a simple explanation of what I built:

## 1. What Coding Tools Did I Use?
*   **React Router:** I used this to make different pages (like Home, Shop, and Contact) without the website refreshing when you click a link.
*   **useState:** I used this to remember things on the screen. For example, it remembers what items are in your shopping cart or what you typed in the search box.
*   **Event Handling:** I added actions for when a user clicks a button (`onClick`), types in a form (`onChange`), or submits a form (`onSubmit`).

---

## 2. What Pages Did I Make?

My website has a top menu (Header) and a sliding Shopping Cart. Inside, there are 4 main pages:

### 1. Home Page (`/`)
*   **What it is:** The welcome page.
*   **What is inside:** A big welcome banner, a list of store features (like "Free Delivery"), and a list of our best-selling products. 
*   **How it works:** You can click the "Shop" button to see all products, or directly click "Add to Bag" to put an item in your cart.

### 2. Products Page (`/products`)
*   **What it is:** The main shopping page with all items.
*   **What is inside:** A search bar, category buttons (like Laptops or Watches), and all the products.
*   **How it works:** When you type in the search box or click a category, the screen changes instantly to show what you want. It also updates the website link at the top so you can share it.

### 3. Product Detail Page (`/products/:id`)
*   **What it is:** A page just for one specific product.
*   **What is inside:** A huge picture of the product, text describing it, Star ratings, and technical details.
*   **How it works:** When you click a product from the shop, React Router grabs its ID and opens this page. I added (+) and (-) buttons so the user can choose how many items they want to buy.

### 4. Contact Page (`/contact`)
*   **What it is:** A support page.
*   **What is inside:** Store details (like email and phone) and a message form.
*   **How it works:** I added event handling to check for mistakes. If you leave your name blank or type a bad email, it shows a red error message. When you click "Send Message", it shows a nice success screen.

---

## 3. The Shopping Cart
*   **What is inside:** A cart that slides out from the right side of the screen anytime you click the Bag icon.
*   **How it works:** I used event handling here so you can click the `+` or `-` buttons to change item amounts. If you click the `x`, it removes the item entirely. The cart automatically does the math for the total cost and tax.

## 4. UI & Design
*   I wrote my own CSS to make the website look very clean and premium, like a real modern store. I did not copy heavy templates. I also used a library called `lucide-react` for the small icons like the shopping bag and search glass.

---

### How to Run the Website:
1. Open the terminal.
2. Type `npm install` and press Enter.
3. Type `npm run dev` and press Enter.
4. Click the link that appears (usually http://localhost:5173).
