const products = [
  { id: 1, name: "Nike Air Max Tech", brand: "nike", category: "men", type: "sport", price: 150, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShfBxpxlDrcZLw-oXk6gIq3PjHzHMUGWFI4V5uVp4cIUg5XeDpZkEX3kP8yg&s", limited: false },
  { id: 2, name: "Nike Dunk High Retro", brand: "nike", category: "men", type: "limited", price: 180, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqMjXXft5o5iANrAyefg2K52ZJ3iahZriPihTPGQZ4UO10RtnAdYwRgx7EAqE&s", limited: true },
  { id: 3, name: "Nike Zoom Runner Extreme", brand: "nike", category: "men", type: "sport", price: 135, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEQxm6rS7tCgs3sx55tLCHPr7-vdEisH_TSz5-S3LvxYEDDRQld13XQHc28A&s", limited: false },
  { id: 4, name: "Nike Air Force Shadow Elite", brand: "nike", category: "men", type: "limited", price: 195, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9UTTuQCenGwjhW-pCqFweMnkNC6GiWcStqeK47hbCodHtzRWHwnO2RmVSBzU&s", limited: true },
  { id: 37, name: "Nike Air Max Lifestyle", brand: "nike", category: "men", type: "lifestyle", price: 145, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTm3T2I72VIraXYC-Ui7EX4RBIGln1s0KsURiE7eQF8sCTcU6b4NIRz8NRbg&s", limited: false },
  { id: 38, name: "Nike Jordan 1 Retro", brand: "nike", category: "men", type: "retro", price: 170, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqMjXXft5o5iANrAyefg2K52ZJ3iahZriPihTPGQZ4UO10RtnAdYwRgx7EAqE&s", limited: false },
  
  { id: 5, name: "Nike Air Force Female", brand: "nike", category: "women", type: "limited", price: 140, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuxC3Nt4imrjKh4-esMU8Z5UwQ8kCJ_Y8IIfXFEBI1-Akz5Rz-wzZE8lREDQ&s", limited: true },
  { id: 6, name: "Nike Court Vintage W", brand: "nike", category: "women", type: "sport", price: 95, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTm3T2I72VIraXYC-Ui7EX4RBIGln1s0KsURiE7eQF8sCTcU6b4NIRz8NRbg&s", limited: false },
  { id: 7, name: "Nike Air Max Comfort", brand: "nike", category: "women", type: "sport", price: 160, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTy_llxcXyKULhfSadw4I-6AYBJPfOmZwyiB2D382sLjzCDSEzpdgYh8hJ9d8&s", limited: false },
  { id: 8, name: "Nike Air Max Pink Custom", brand: "nike", category: "women", type: "limited", price: 175, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBS_28j04J-JGozrmhLoSyty_mdfnNrpnUDsdQuXkrkiJd25thfJS3-MmqWw&s", limited: true },
  { id: 39, name: "Nike Blazer Women Lifestyle", brand: "nike", category: "women", type: "lifestyle", price: 110, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDYqpeyZwT2isXMs6augMvsSjBOCNBVFdU8K0YlU8FV4dkozpZnw3KwTodBQ&s", limited: false },
  { id: 40, name: "Nike Cortez Classic Retro", brand: "nike", category: "women", type: "retro", price: 90, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTm3T2I72VIraXYC-Ui7EX4RBIGln1s0KsURiE7eQF8sCTcU6b4NIRz8NRbg&s", limited: false },
  
  { id: 9, name: "Nike Pegasus Kids", brand: "nike", category: "children", type: "sport", price: 75, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCCRGekuzL5DqrXHLVxkoSumc6Mzs6C7F6XMeb8KiLYDJDY_NW1zkTXckL_Q&s", limited: false },
  { id: 10, name: "Nike Revolution JR", brand: "nike", category: "children", type: "sport", price: 65, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYvWehvZUh4enJh1aJU-GZunzOP5Zem_6TDkjCsPD451O6AramHsJgxggpyDw&s", limited: false },
  { id: 11, name: "Nike Blazer Limited Kid", brand: "nike", category: "children", type: "limited", price: 90, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDYqpeyZwT2isXMs6augMvsSjBOCNBVFdU8K0YlU8FV4dkozpZnw3KwTodBQ&s", limited: true },
  { id: 12, name: "Nike Air Force Future Mini", brand: "nike", category: "children", type: "limited", price: 110, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZxrXTrhcwu3rrbDqMTZvw_-4r_dVgmLBH--0dWayC_bUBifdOdrljC8EMQA&s", limited: true },
  { id: 41, name: "Nike Air Max Kid Lifestyle", brand: "nike", category: "children", type: "lifestyle", price: 85, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTy_llxcXyKULhfSadw4I-6AYBJPfOmZwyiB2D382sLjzCDSEzpdgYh8hJ9d8&s", limited: false },
  { id: 42, name: "Nike Dunk Low Kid Retro", brand: "nike", category: "children", type: "retro", price: 95, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqMjXXft5o5iANrAyefg2K52ZJ3iahZriPihTPGQZ4UO10RtnAdYwRgx7EAqE&s", limited: false },

  { id: 13, name: "Adidas Ultraboost 22", brand: "adidas", category: "men", type: "sport", price: 190, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjic6yuwZH5WzRfzY8P7RdZ3mji7adp5XhgY0DqzTILp0wj6ZLGFUZo6x2rA&s", limited: false },
  { id: 14, name: "Adidas NMD R1 OG", brand: "adidas", category: "men", type: "limited", price: 170, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPl3EQohBu7buT0aMCZZ3sL4cmZe5YGWzSGZe3pqFBBfQB4eSN-rG4tdEsy24&s", limited: true },
  { id: 15, name: "Adidas Terrex Hiker Pro", brand: "adidas", category: "men", type: "sport", price: 155, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRObdDK2x4-X2iiINgcI5cXwjsL5t2C8LFHZwCaQAyM-DliRHcDKzTEPsIePQ&s", limited: false },
  { id: 16, name: "Adidas Yeezy Carbon Special", brand: "adidas", category: "men", type: "limited", price: 250, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsgtce9mbBwyLatLbK-17zwcwYy-sWY-ogZOjojZFy-N6wiwHnYovXKGkrctA&s", limited: true },
  { id: 43, name: "Adidas NMD Urban Lifestyle", brand: "adidas", category: "men", type: "lifestyle", price: 140, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPl3EQohBu7buT0aMCZZ3sL4cmZe5YGWzSGZe3pqFBBfQB4eSN-rG4tdEsy24&s", limited: false },
  { id: 44, name: "Adidas Samba OG Retro", brand: "adidas", category: "men", type: "retro", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYs0YfoXxUOeZoRXHgSAgkU0JhidFtL_ZGC72FHQjJvKHicByEq94J_6Tt7Fw&s", limited: false },
  
  { id: 17, name: "Adidas Forum Low Luxe", brand: "adidas", category: "women", type: "limited", price: 130, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP7afeYj1wB7bLcMZsahdvrA6PILYUxAng4TNoYSEq1ZNtTjcPavZp2skq08w&s", limited: true },
  { id: 18, name: "Adidas Stan Smith W", brand: "adidas", category: "women", type: "sport", price: 100, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYs0YfoXxUOeZoRXHgSAgkU0JhidFtL_ZGC72FHQjJvKHicByEq94J_6Tt7Fw&s", limited: false },
  { id: 19, name: "Adidas Ozelia Sport", brand: "adidas", category: "women", type: "sport", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUht1_TuGfEbWWEKTwT2by9DOFqz_N4Q7CUikxb8odXhPObjVevEn6JazvxvE&s", limited: false },
  { id: 20, name: "Adidas Stella McCartney", brand: "adidas", category: "women", type: "limited", price: 210, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe42npiZ1WjXyyoKhaXw0fiK133Ov39sQSjJ8si6DNpK_7-weMfZbWBQVbRg&s", limited: true },
  { id: 45, name: "Adidas Astir Lifestyle", brand: "adidas", category: "women", type: "lifestyle", price: 115, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUht1_TuGfEbWWEKTwT2by9DOFqz_N4Q7CUikxb8odXhPObjVevEn6JazvxvE&s", limited: false },
  { id: 46, name: "Adidas Gazelle Retro W", brand: "adidas", category: "women", type: "retro", price: 110, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDW4SjthQnsbvUeriZ1Fr077S9kDHMMcG7uaXq-oYMkBJkvMQ7YuVNWAh2Vw&s", limited: false },
  
  { id: 21, name: "Adidas Superstar Kid", brand: "adidas", category: "children", type: "sport", price: 65, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8wpQdGZDMsdAdzr44xP9RUk3baM71nWVeTf3sebvcBgA3hh_XDMKqMMZufA&s", limited: false },
  { id: 22, name: "Adidas Gazelle Junior", brand: "adidas", category: "children", type: "sport", price: 70, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDW4SjthQnsbvUeriZ1Fr077S9kDHMMcG7uaXq-oYMkBJkvMQ7YuVNWAh2Vw&s", limited: false },
  { id: 23, name: "Adidas Lego Special", brand: "adidas", category: "children", type: "limited", price: 95, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxb6bT6dPufu12jfqjtyXo3ZxORQR5nMHuQpko53mOTFCNg0xu3h0qjXKr-Ho&s", limited: true },
  { id: 24, name: "Adidas Star Wars Toddler", brand: "adidas", category: "children", type: "limited", price: 85, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5yLZEHZE_NPLxhD56XaYByIu51KEGITbBb7G8YaGUEUdvYGL0mnOtuI-aYA&s", limited: true },
  { id: 47, name: "Adidas Stan Smith Mini", brand: "adidas", category: "children", type: "lifestyle", price: 60, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYs0YfoXxUOeZoRXHgSAgkU0JhidFtL_ZGC72FHQjJvKHicByEq94J_6Tt7Fw&s", limited: false },
  { id: 48, name: "Adidas Forum Low Kid Retro", brand: "adidas", category: "children", type: "retro", price: 75, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP7afeYj1wB7bLcMZsahdvrA6PILYUxAng4TNoYSEq1ZNtTjcPavZp2skq08w&s", limited: false },

  { id: 25, name: "Puma RS-X Efekt Nitro", brand: "puma", category: "men", type: "sport", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZfBvPcmNKCzvdmKHeXJswHNgsW31Au3TnXbjtdQ_N-zxZGMDndwXklyDRhw&s", limited: false },
  { id: 26, name: "Puma Mirage Sport Run", brand: "puma", category: "men", type: "sport", price: 115, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZed89guIkdhZxoqHpLg4mAUEsXqpa_MivND5CqidrGxq3g7UPrb7yCeDuch8&s", limited: false },
  { id: 27, name: "Puma Suede Classic Designer", brand: "puma", category: "men", type: "limited", price: 140, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pbWMLAfFbFCTP17bj8Cd04Dtm8ysLwrN1CKDLX5PZqb9uir8HyrBK-scag&s", limited: true },
  { id: 28, name: "Puma King Ultimate Gold", brand: "puma", category: "men", type: "limited", price: 200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeZoUitL7SZ45WVEoavs62VUIu1J3lJdP3J-R2iaLbdDW0-0TTWbBMS8Jx1Mo&s", limited: true },
  { id: 49, name: "Puma RS-Fast Lifestyle", brand: "puma", category: "men", type: "lifestyle", price: 110, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZfBvPcmNKCzvdmKHeXJswHNgsW31Au3TnXbjtdQ_N-zxZGMDndwXklyDRhw&s", limited: false },
  { id: 50, name: "Puma Clyde Base Retro", brand: "puma", category: "men", type: "retro", price: 95, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pbWMLAfFbFCTP17bj8Cd04Dtm8ysLwrN1CKDLX5PZqb9uir8HyrBK-scag&s", limited: false },
  
  { id: 29, name: "Puma Mayze Stack Neon", brand: "puma", category: "women", type: "limited", price: 115, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5uPfLDhdC2eyYvznPptEEKxB5A7X4kUx88yHFFQtbJs104yjNHKPG55lHdg&s", limited: true },
  { id: 30, name: "Puma Carina Street", brand: "puma", category: "women", type: "sport", price: 85, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwjc29LOVLlHfXAwFZnDDJ23a9xMSwYPxs8oeGtsqH0Hcniw3YU9CzJhplL1c&s", limited: false },
  { id: 31, name: "Puma Cruise Rider Silk", brand: "puma", category: "women", type: "sport", price: 95, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnNbd2pyhSJ8jFsi98eOZDJgYQBDICFCzWdStCbFKuweViyFYUEuU2VE45kQ&s", limited: false },
  { id: 32, name: "Puma Cali Dream Limited", brand: "puma", category: "women", type: "limited", price: 130, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY54e45bSofKEOLCw7VyDKoEDR1z0T7SMAZorq_e6mcyA-Lzeuji7aqc2LvQU&s", limited: true },
  { id: 51, name: "Puma Hedra Lifestyle", brand: "puma", category: "women", type: "lifestyle", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnNbd2pyhSJ8jFsi98eOZDJgYQBDICFCzWdStCbFKuweViyFYUEuU2VE45kQ&s", limited: false },
  { id: 52, name: "Puma Suede Bow Retro", brand: "puma", category: "women", type: "retro", price: 90, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5uPfLDhdC2eyYvznPptEEKxB5A7X4kUx88yHFFQtbJs104yjNHKPG55lHdg&s", limited: false },
  
  { id: 33, name: "Puma Smash Kids", brand: "puma", category: "children", type: "sport", price: 55, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx9hym3h7dlNhCtGrZLB0qA2VxfOzJJIKGI9svImn4XUnjm9wkOseQMAVY774&s", limited: false },
  { id: 34, name: "Puma Future Play JR", brand: "puma", category: "children", type: "sport", price: 60, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy7P00SMm0C0C4MtWWkEn9oSnO38lZmegbtKAK4XTBLZ9YiYSwA1L2XtLaqg&s", limited: false },
  { id: 35, name: "Puma Slipstream Kid Gold", brand: "puma", category: "children", type: "limited", price: 80, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMxeEt6wYcqaI-0I2-_aTXG5rpFys5Ujdv4oEcoviyachNZWYsz48q4CJi1A&s", limited: true },
  { id: 36, name: "Puma x Pokemon Junior", brand: "puma", category: "children", type: "limited", price: 90, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIZnd2PxMdVnc6dwkhwjzesfcEljNaCXVpQa6dHFoL_1CBSi26MsPJmJxIw&s", limited: true },
  { id: 53, name: "Puma Carina Kid Lifestyle", brand: "puma", category: "children", type: "lifestyle", price: 50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwjc29LOVLlHfXAwFZnDDJ23a9xMSwYPxs8oeGtsqH0Hcniw3YU9CzJhplL1c&s", limited: false },
  { id: 54, name: "Puma Cabana Retro Mini", brand: "puma", category: "children", type: "retro", price: 55, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx9hym3h7dlNhCtGrZLB0qA2VxfOzJJIKGI9svImn4XUnjm9wkOseQMAVY774&s", limited: false }
];

let currentCategory = "all";
let currentType = "all";
let currentBrand = "all";
let cart = [];
let selectedSize = null;
let activeProduct = null;
let globalTotalPrice = 0;

const productsContainer = document.getElementById("products-container");
const brandButtons = document.querySelectorAll(".brand-btn");
const productModal = document.getElementById("product-modal");
const cartModal = document.getElementById("cart-modal");
const checkoutModal = document.getElementById("checkout-modal");
const heroSliderElement = document.querySelector(".hero-slider");

function displayProducts() {
  productsContainer.innerHTML = "";
  
  const filtered = products.filter(p => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const matchType = currentType === "all" || p.type === currentType;
    const matchBrand = currentBrand === "all" || p.brand === currentBrand;
    return matchCat && matchType && matchBrand;
  });

  if(filtered.length === 0) {
    productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; font-size:18px; margin-top:30px;">Nuk u gjet asnjë patikë me këto kritere.</p>`;
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      ${product.limited ? '<span class="badge">Limited Edition</span>' : ''}
      <img src="${product.image}" alt="${product.name}">
      <div>
        <p class="product-brand">${product.brand}</p>
        <h3>${product.name}</h3>
        <p class="product-price">$${product.price}</p>
      </div>
      <button class="view-btn">View Product</button>
    `;
    
    card.querySelector(".view-btn").addEventListener("click", () => openProductModal(product));
    productsContainer.appendChild(card);
  });
}

document.querySelectorAll(".nav-item, .sub-item").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    
    currentCategory = link.getAttribute("data-category") || "all";
    currentType = link.getAttribute("data-type") || "all";
    
    if (link.classList.contains("sub-item")) {
      link.closest(".dropdown").querySelector(".nav-item").classList.add("active");
    } else {
      link.classList.add("active");
    }

    if (currentCategory === "all" && currentType === "all") {
      heroSliderElement.classList.remove("hide-slider");
      resetSlideShow(); 
    } else {
      heroSliderElement.classList.add("hide-slider");
      clearInterval(slideInterval); 
    }
    
    displayProducts();
  });
});

brandButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    brandButtons.forEach(item => item.classList.remove("active"));
    btn.classList.add("active");
    currentBrand = btn.getAttribute("data-brand");
    displayProducts();
  });
});

function openProductModal(product) {
  activeProduct = product;
  selectedSize = null;
  
  document.getElementById("modal-title").innerText = product.name;
  document.getElementById("modal-brand").innerText = product.brand.toUpperCase();
  document.getElementById("modal-price").innerText = `$${product.price}`;
  document.getElementById("modal-img").src = product.image;
  
  const sizesContainer = document.getElementById("sizes-container");
  sizesContainer.innerHTML = "";
  
  let sizes = product.category === "children" ? [30, 31, 32, 33, 34, 35] : [39, 40, 41, 42, 43, 44, 45];
  
  sizes.forEach(size => {
    const sizeBox = document.createElement("button");
    sizeBox.classList.add("size-box");
    sizeBox.innerText = size;
    sizeBox.addEventListener("click", () => {
      document.querySelectorAll(".size-box").forEach(b => b.classList.remove("selected"));
      sizeBox.classList.add("selected");
      selectedSize = size;
    });
    sizesContainer.appendChild(sizeBox);
  });
  
  productModal.style.display = "flex";
}

document.getElementById("add-to-cart-btn").addEventListener("click", () => {
  if (!selectedSize) {
    alert("Ju lutem zgjedhni një numër!");
    return;
  }
  
  const existingItem = cart.find(item => item.id === activeProduct.id && item.size === selectedSize);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...activeProduct, size: selectedSize, quantity: 1 });
  }
  
  updateCartUI();
  productModal.style.display = "none";
});

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").innerText = totalCount;
  
  const cartItemsContainer = document.getElementById("cart-items-container");
  cartItemsContainer.innerHTML = "";
  
  globalTotalPrice = 0;
  
  if(cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="text-align:center; padding: 20px 0;">Shporta është e zbrazët.</p>`;
  } else {
    cart.forEach((item, index) => {
      globalTotalPrice += item.price * item.quantity;
      
      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");
      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p style="font-size:12px; color:#66fcf1;">Size: ${item.size} | Qty: ${item.quantity}</p>
          <p style="font-weight:bold;">$${item.price * item.quantity}</p>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart(${index})">X</button>
      `;
      cartItemsContainer.appendChild(cartItem);
    });
  }
  
  document.getElementById("cart-total-price").innerText = `$${globalTotalPrice}`;
}

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  updateCartUI();
};

document.getElementById("open-checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Shporta juaj është e zbrazët!");
    return;
  }

  let productsText = cart.map(item => `${item.quantity}x ${item.name} (${item.brand.toUpperCase()}) - Madhësia: ${item.size}`).join("\n");
  document.getElementById("hidden-cart-data").value = productsText;
  document.getElementById("hidden-total-data").value = `$${globalTotalPrice}`;

  cartModal.style.display = "none";
  checkoutModal.style.display = "flex";
});

document.getElementById("checkout-form").addEventListener("submit", () => {
  setTimeout(() => {
    cart = [];
    updateCartUI();
    checkoutModal.style.display = "none";
  }, 500);
});

document.getElementById("cart-icon-trigger").addEventListener("click", () => cartModal.style.display = "flex");
document.getElementById("close-product-modal").addEventListener("click", () => productModal.style.display = "none");
document.getElementById("close-cart-modal").addEventListener("click", () => cartModal.style.display = "none");
document.getElementById("close-checkout-modal").addEventListener("click", () => checkoutModal.style.display = "none");

window.addEventListener("click", (e) => {
  if (e.target === productModal) productModal.style.display = "none";
  if (e.target === cartModal) cartModal.style.display = "none";
  if (e.target === checkoutModal) checkoutModal.style.display = "none";
});

const slides = document.querySelectorAll(".slide");
const nextBtn = document.getElementById("slider-next");
const prevBtn = document.getElementById("slider-prev");
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function startSlideShow() {
  slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideShow() {
  clearInterval(slideInterval);
  startSlideShow();
}

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetSlideShow();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  resetSlideShow();
});

document.querySelectorAll(".footer-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const cat = link.getAttribute("data-cat");
    currentCategory = cat;
    currentType = "all";
    
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    const matchingNavItem = Array.from(document.querySelectorAll(".nav-item")).find(
      item => item.textContent.toLowerCase().includes(cat === "men" ? "men" : cat === "women" ? "women" : "children")
    );
    if(matchingNavItem) matchingNavItem.classList.add("active");
    
    heroSliderElement.classList.add("hide-slider");
    clearInterval(slideInterval);
    
    window.scrollTo({ top: document.querySelector(".brand-filters").offsetTop - 100, behavior: 'smooth' });
    displayProducts();
  });
});

startSlideShow();
displayProducts();