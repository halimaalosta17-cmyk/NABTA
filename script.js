let cart = JSON.parse(localStorage.getItem("nabtaCart")) || [];
const cartButtons = document.querySelectorAll(".product-card .add-to-cart");
const cartCountElement = document.getElementById("cart-count");
const cartItemsElement = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");

// إضافة النبات إلى السلة
cartButtons.forEach(function(button) {

button.addEventListener("click", function() {

    let card = button.parentElement;

    let name = card.querySelector("h3").textContent;
    let price = parseInt(card.querySelector(".product-price").textContent);

    // التحقق هل النبات موجود مسبقاً
    let existingItem = cart.find(function(item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert("تمت إضافة النبات إلى السلة 🌿");
    localStorage.setItem("nabtaCart", JSON.stringify(cart));

});
});

// تحديث السلة
function updateCart() {
cartItemsElement.innerHTML = "";

let total = 0;
let count = 0;

cart.forEach(function(item, index) {

    let itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    let name = document.createElement("h3");
    name.textContent = item.name;

    let price = document.createElement("p");
    price.textContent = "السعر: " + item.price + " دينار";

    let quantity = document.createElement("p");
    quantity.textContent = "الكمية: " + item.quantity;

    // زر زيادة الكمية
    let plusButton = document.createElement("button");
    plusButton.textContent = "+";

    plusButton.addEventListener("click", function() {
        item.quantity++;
        updateCart();

    });

    // زر إنقاص الكمية
    let minusButton = document.createElement("button");
    minusButton.textContent = "-";

    minusButton.addEventListener("click", function() {

        if (item.quantity > 1) {
            item.quantity--;
        } else {
            cart.splice(index, 1);
        }

        updateCart();
    });

    // زر حذف النبات
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "حذف";

    deleteButton.addEventListener("click", function() {
        cart.splice(index, 1);
        updateCart();
    });

    itemDiv.appendChild(name);
    itemDiv.appendChild(price);
    itemDiv.appendChild(quantity);
    itemDiv.appendChild(plusButton);
    itemDiv.appendChild(minusButton);
    itemDiv.appendChild(deleteButton);

    cartItemsElement.appendChild(itemDiv);

    total += item.price * item.quantity;
    count += item.quantity;

});

if (cart.length === 0) {
    cartItemsElement.textContent = "سلة المشتريات فارغة حالياً.";
}

cartCountElement.textContent = count;
cartTotalElement.textContent = total;
localStorage.setItem("nabtaCart", JSON.stringify(cart));
}
updateCart();
function showDetails(plant) {

let image = document.getElementById("details-image");
let name = document.getElementById("details-name");
let description = document.getElementById("details-description");
let light = document.getElementById("details-light");
let water = document.getElementById("details-water");
let price = document.getElementById("details-price");

if (plant === "zamiya") {

    image.src = "zamiya.jpg";
    name.textContent = "نبات الزاميا";
    description.textContent = "نبات أنيق وسهل العناية، يناسب المنازل والمكاتب.";
    light.textContent = "الإضاءة: يتحمل الإضاءة غير المباشرة.";
    water.textContent = "الري: اسقِ النبات بعد جفاف التربة.";
    price.textContent = "السعر: 35 دينار";

} else if (plant === "pothos") {

    image.src = "pothos.jpg";
    name.textContent = "نبات البوتس";
    description.textContent = "نبات جميل بأوراق متدلية، مناسب لتزيين المنزل.";
    light.textContent = "الإضاءة: يفضل الإضاءة غير المباشرة.";
    water.textContent = "الري: اسقِ النبات عندما تجف الطبقة العلوية من التربة.";
    price.textContent = "السعر: 25 دينار";

} else if (plant === "sansevieria") {

    image.src = "sansevieria.jpg";
    name.textContent = "نبات جلد النمر";
    description.textContent = "نبات قوي وسهل العناية، مناسب للمبتدئين.";
    light.textContent = "الإضاءة: يتحمل الإضاءة المنخفضة وغير المباشرة.";
    water.textContent = "الري: اترك التربة تجف جيداً قبل الري.";
    price.textContent = "السعر: 30 دينار";

} else if (plant === "monstera") {

    image.src = "monstera.jpg";
    name.textContent = "نبات المونستيرا";
    description.textContent = "نبات استوائي مميز بأوراق كبيرة وجذابة.";
    light.textContent = "الإضاءة: يفضل الإضاءة الساطعة غير المباشرة.";
    water.textContent = "الري: اسقِ النبات عندما تجف الطبقة العلوية من التربة.";
    price.textContent = "السعر: 45 دينار";

} else if (plant === "peaceLily") {

    image.src = "peace-lily.jpg";
    name.textContent = "نبات زنبق السلام";
    description.textContent = "نبات منزلي أنيق يتميز بأزهاره البيضاء وأوراقه الخضراء الجميلة.";
    light.textContent = "الإضاءة: يفضل الإضاءة المتوسطة أو الساطعة غير المباشرة.";
    water.textContent = "الري: حافظ على رطوبة التربة دون إغراقها.";
    price.textContent = "السعر: 40 دينار";

} else if (plant === "spiderPlant") {

    image.src = "spider-plant.jpg";
    name.textContent = "نبات العنكبوت";
    description.textContent = "نبات منزلي جميل بأوراق طويلة ومتدلية، ويتميز بسهولة العناية به.";
    light.textContent = "الإضاءة: يفضل الإضاءة الساطعة غير المباشرة.";
    water.textContent = "الري: اسقِ النبات عندما تجف الطبقة العلوية من التربة.";
    price.textContent = "السعر: 28 دينار";

} else if (plant === "aloeVera") {

    image.src = "aloe-vera.jpg";
    name.textContent = "نبات الألوفيرا";
    description.textContent = "نبات عصاري مميز بأوراقه الخضراء، ويتميز بسهولة العناية.";
    light.textContent = "الإضاءة: يفضل الإضاءة الساطعة غير المباشرة.";
    water.textContent = "الري: اترك التربة تجف تماماً تقريباً قبل إعادة الري.";
    price.textContent = "السعر: 20 دينار";

} else if (plant === "jadePlant") {

    image.src = "jade-plant.jpg";
    name.textContent = "نبات اليشم";
    description.textContent = "نبات عصاري جميل بأوراق مستديرة ولحمية، يضفي لمسة طبيعية أنيقة.";
    light.textContent = "الإضاءة: يفضل الإضاءة الساطعة مع بعض أشعة الشمس غير المباشرة.";
    water.textContent = "الري: اترك التربة تجف جيداً قبل إعادة الري.";
    price.textContent = "السعر: 30 دينار";

} else if (plant === "calathea") {

    image.src = "calathea.jpg";
    name.textContent = "نبات الكالاتيا";
    description.textContent = "نبات استوائي مميز بأوراق مزخرفة ونقوش جميلة.";
    light.textContent = "الإضاءة: يفضل الإضاءة المتوسطة وغير المباشرة.";
    water.textContent = "الري: حافظ على رطوبة التربة باعتدال، وتجنب جفافها الشديد.";
    price.textContent = "السعر: 38 دينار";

} else if (plant === "rubberPlant") {

    image.src = "rubber-plant.jpg";
    name.textContent = "نبات المطاط";
    description.textContent = "نبات منزلي أنيق يتميز بأوراقه الكبيرة واللامعة.";
    light.textContent = "الإضاءة: يفضل الإضاءة الساطعة غير المباشرة.";
    water.textContent = "الري: اسقِ النبات عندما تجف الطبقة العلوية من التربة.";
    price.textContent = "السعر: 45 دينار";
}

document.getElementById("details-modal").style.display = "flex";
}
function closeDetails() {
    document.getElementById("details-modal").style.display = "none";
}
document.getElementById("details-add-cart").addEventListener("click", function() {

let name = document.getElementById("details-name").textContent;

let priceText = document.getElementById("details-price").textContent;

let price = parseInt(priceText.match(/\d+/)[0]);

let existingItem = cart.find(function(item) {
    return item.name === name;
});

if (existingItem) {
    existingItem.quantity++;
} else {
    cart.push({
        name: name,
        price: price,
        quantity: 1
    });
}

updateCart();

alert("تمت إضافة النبات إلى السلة 🌿");
});
function suggestPlant() {

let light = document.getElementById("light").value;
let space = document.getElementById("space").value;
let care = document.getElementById("care-level").value;

let result = document.getElementById("plant-result");

if (light === "" || space === "" || care === "") {
    result.innerHTML = "يرجى الإجابة عن جميع الأسئلة أولاً 🌱";
    return;
}

let plant;

if (care === "easy" && light === "low") {

    plant = "sansevieria";

} else if (light === "high" && space === "large") {

    plant = "monstera";

} else if (space === "small" && light === "medium") {

    plant = "pothos";

} else {

    plant = "zamiya";

}

if (plant === "zamiya") {

    result.innerHTML = `
        <h3>نقترح عليك نبات الزاميا 🌿</h3>
        <img src="zamiya.jpg" width="180">
        <p>نبات أنيق وسهل العناية، مناسب لمنزلك.</p>
        <button onclick="showDetails('zamiya')">عرض التفاصيل</button>
    `;

} else if (plant === "pothos") {

    result.innerHTML = `
        <h3>نقترح عليك نبات البوتس 🌿</h3>
        <img src="pothos.jpg" width="180">
        <p>نبات جميل بأوراق متدلية، مناسب للمساحات المختلفة.</p>
        <button onclick="showDetails('pothos')">عرض التفاصيل</button>
    `;

} else if (plant === "sansevieria") {

    result.innerHTML = `
        <h3>نقترح عليك نبات جلد النمر 🌿</h3>
        <img src="sansevieria.jpg" width="180">
        <p>نبات قوي وسهل العناية، ويتحمل الإضاءة المنخفضة.</p>
        <button onclick="showDetails('sansevieria')">عرض التفاصيل</button>
    `;

} else if (plant === "monstera") {

    result.innerHTML = `
        <h3>نقترح عليك نبات المونستيرا 🌿</h3>
        <img src="monstera.jpg" width="180">
        <p>نبات استوائي جميل بأوراق كبيرة وجذابة.</p>
        <button onclick="showDetails('monstera')">عرض التفاصيل</button>
    `;
}
}
// البحث والتصفية عن النباتات

let searchInput = document.getElementById("search-input");
let categoryFilter = document.getElementById("category-filter");
let priceFilter = document.getElementById("price-filter");

let products = document.querySelectorAll(".product-card");

// تنفيذ البحث والتصفية
function filterProducts() {

let searchValue = searchInput.value.toLowerCase();

let categoryValue = categoryFilter.value;

let priceValue = priceFilter.value;

products.forEach(function(product) {

    let name = product.querySelector("h3").textContent.toLowerCase();

    let category = product.getAttribute("data-category");

    let price = parseInt(
        product.querySelector(".product-price").textContent
    );

    // البحث بالاسم
    let matchName = name.includes(searchValue);

    // التصفية حسب النوع
    let matchCategory =
        categoryValue === "all" || category === categoryValue;

    // التصفية حسب السعر
    let matchPrice =
        priceValue === "all" || price <= Number(priceValue);

    // إظهار النبات أو إخفاؤه
    if (matchName && matchCategory && matchPrice) {

        product.style.display = "block";

    } else {

        product.style.display = "none";

    }

});
}

// تشغيل البحث عند الكتابة
searchInput.addEventListener("input", filterProducts);

// تشغيل التصفية عند تغيير النوع
categoryFilter.addEventListener("change", filterProducts);

// تشغيل التصفية عند تغيير السعر
priceFilter.addEventListener("change", filterProducts);
// قائمة النباتات المفضلة
let favorites = JSON.parse(localStorage.getItem("nabtaFavorites")) || [];

// تحديث عرض المفضلة
function updateFavorites() {

let container = document.getElementById("favorites-container");

container.innerHTML = "";

if (favorites.length === 0) {
    container.textContent = "لا توجد نباتات في المفضلة حالياً.";
    return;
}

favorites.forEach(function(name) {

    let item = document.createElement("div");
    item.className = "favorite-item";

    // صورة النبات
    let image = document.createElement("img");

    if (name === "نبات الزاميا") {
        image.src = "zamiya.jpg";
    } 
    else if (name === "نبات البوتس") {
        image.src = "pothos.jpg";
    } 
    else if (name === "نبات السانسيفيريا") {
        image.src = "sansevieria.jpg";
    } 
    else if (name === "نبات المونستيرا") {
        image.src = "monstera.jpg";
    }
    else if (name === "نبات زنبق السلام") {
    image.src = "peace-lily.jpg";
    }
    else if (name === "نبات العنكبوت") {
    image.src = "spider-plant.jpg";
    }
     else if (name === "نبات الألوفيرا") {
    image.src = "aloe-vera.jpg";
    }
     else if (name === "نبات الكالاتيا") {
    image.src = "calathea.jpg";
    }
     else if (name === "نبات اليشم") {
    image.src = "jade-plant.jpg";
    }
     else if (name === "نبات المطاط") {
    image.src = "rubber-plant.jpg";
    }
    else if (name === "أصيص صغير") {
    image.src = "pot-small.jpg";
}
else if (name === "أصيص متوسط") {
    image.src = "pot-medium.jpg";
}
else if (name === "أصيص كبير") {
    image.src = "pot-large.jpg";
}
else if (name === "أصيص ديكوري") {
    image.src = "pot-decor.jpg";
}
else if (name === "خليط تربة فاخر للنباتات الداخلية") {
    image.src = "photo_1.jpg";
}
else if (name === "تربة عضوية") {
    image.src = "photo_2.jpg";
}
else if (name === "تربة زراعية عادية") {
    image.src = "photo_3.jpg";
}
else if (name === "تربة الصباريات والعصاريات") {
    image.src = "photo_4.jpg";
}
else if (name === "بخاخ ماء صغير") {
    image.src = "photo-8.jpg";
}
else if (name === "إبريق ري") {
    image.src = "photo-5.jpg";
}
else if (name === "مقص تقليم النباتات") {
    image.src = "photo-6.jpg";
}
else if (name === "مجرفة زراعية صغيرة") {
    image.src = "photo-7.jpg";
}
else if (name === "سماد عضوي") {
    image.src = "photo-12.jpg";
}
else if (name === "سماد سائل") {
    image.src = "photo-9.jpg";
}
else if (name === "سماد متوازن") {
    image.src = "photo-10.jpg";
}
else if (name === "سماد النباتات المزهرة") {
    image.src = "photo-11.jpg";
}

    image.alt = name;

    let title = document.createElement("h3");
    title.textContent = name;

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "إزالة من المفضلة";

    deleteButton.addEventListener("click", function() {

        favorites = favorites.filter(function(plant) {
            return plant !== name;
        });

        localStorage.setItem("nabtaFavorites", JSON.stringify(favorites));

        updateFavorites();
        updateFavoriteButtons();

    });

    item.appendChild(image);
    item.appendChild(title);
    item.appendChild(deleteButton);

    container.appendChild(item);

});
}
// تحديث شكل أزرار القلوب
function updateFavoriteButtons() {

document.querySelectorAll(".favorite-btn").forEach(function(button) {

    let card = button.parentElement;
    let name = card.querySelector("h3").textContent;

    button.textContent = favorites.includes(name) ? "♥️" : "♡";

});
}

// إضافة أو إزالة نبات من المفضلة
function toggleFavorite(button) {

let card = button.parentElement;
let name = card.querySelector("h3").textContent;

if (favorites.includes(name)) {

    favorites = favorites.filter(function(plant) {
        return plant !== name;
    });

} else {

    favorites.push(name);

}

localStorage.setItem("nabtaFavorites", JSON.stringify(favorites));

updateFavorites();
updateFavoriteButtons();
}

// تشغيل التحديث عند فتح الصفحة
updateFavorites();
updateFavoriteButtons();
function showSupplyCategory(category) {

let container = document.getElementById("supplies-products");

container.innerHTML = "";

if (category === "pots") {

    container.innerHTML = `

        <h2>الأصص الزراعية 🪴</h2>

        <div class="supplies-container">

            <div class="supply-product">
                <img src="pot-small.jpg" alt="أصيص صغير">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>أصيص صغير</h3>
                <p>مناسب للنباتات الصغيرة.</p>
                <span>8 دينار</span>
                <button onclick="addSupplyToCart('أصيص صغير', 8)">
                     أضف إلى السلة 
                </button>
            </div>

            <div class="supply-product">
                <img src="pot-medium.jpg" alt="أصيص متوسط">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>أصيص متوسط</h3>
                <p>مناسب للاستخدام المنزلي.</p>
                <span>15 دينار</span>
                <button onclick="addSupplyToCart('أصيص متوسط', 15)">
                     أضف إلى السلة 
                </button>
            </div>

            <div class="supply-product">
                <img src="pot-large.jpg" alt="أصيص كبير">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>أصيص كبير</h3>
                <p>مناسب للنباتات الكبيرة.</p>
                <span>25 دينار</span>
                 <button onclick="addSupplyToCart('أصيص كبير', 25)">
                     أضف إلى السلة 
                </button>
            </div>

            <div class="supply-product">
                <img src="pot-decor.jpg" alt="أصيص ديكوري">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>أصيص ديكوري</h3>
                <p>تصميم أنيق لتزيين المنزل.</p>
                <span>30 دينار</span>
                 <button onclick="addSupplyToCart('أصيص ديكوري', 30)">
                     أضف إلى السلة 
                </button>
            </div>

        </div>

    `;

}
else if (category === "soil") {

    container.innerHTML = `

        <h2>التربة الزراعية 🌱</h2>

        <div class="supplies-container">

            <div class="supply-product">
                <img src="photo_1.jpg" alt="تربة زراعية ">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>خليط تربة فاخر للنباتات الداخلية</h3>
                <p> مخصص للنباتات المنزلية.</p>
                <span>25 دينار</span>
                <button onclick="addSupplyToCart('خليط تربة فاخر للنباتات الداخلية', 25)">
                  أضف إلى السلة 
                </button>
            </div>

            <div class="supply-product">
                <img src="photo_2.jpg" alt="تربة زراعية ">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>تربة عضوية</h3>
                <p>خليط عضوي مناسب للنباتات المنزلية.</p>
                <span>18 دينار</span>
                 <button onclick="addSupplyToCart('خليط عضوي مناسب للنباتات المنزلية', 25)">
                  أضف إلى السلة 
                </button>
            </div>

            <div class="supply-product">
                <img src="photo_3.jpg" alt="تربة ">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>تربة زراعية عادية</h3>
                <p>للاستخدام اليومي مع النباتات المنزلية .</p>
                <span>10 دينار</span>
                 <button onclick="addSupplyToCart('للاستخدام اليومي مع النباتات المنزلية ', 25)">
                  أضف إلى السلة 
                </button>
            </div>

            <div class="supply-product">
                <img src="photo_4.jpg" alt=" تربة صباريات">
                <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
                <h3>تربة الصباريات والعصاريات</h3>
                <p>تصريفها للماء أسرع , ومناسبة للصبار و الألوفيرا </p>
                <span>20 دينار</span>
                 <button onclick="addSupplyToCart(', 25' تصريفها للماء أسرع , ومناسبة للصبار و الألوفيرا )">
                  أضف إلى السلة 
                </button>
            </div>

        </div>

    `;

}
else if (category === "tools") {

container.innerHTML = `
<h2>أدوات الري والزراعة 💧</h2>

    <div class="supplies-container">

        <div class="supply-product">
            <img src="photo-8.jpg" alt="بخاخ ماء صغير">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>بخاخ ماء صغير</h3>
            <p>لترطيب أوراق النباتات.</p>
            <span>10 دينار</span>
             <button onclick="addSupplyToCart(' لترطيب أوراق النباتات ', 10)">
                  أضف إلى السلة 
                </button>
        </div>

        <div class="supply-product">
            <img src="photo-5.jpg" alt="إبريق ري">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>إبريق ري</h3>
            <p>لسقي النباتات بسهولة.</p>
            <span>15 دينار</span>
            <button onclick="addSupplyToCart(' لسقي النباتات بسهولة. ', 15)">
                  أضف إلى السلة 
                </button>
        </div>

        <div class="supply-product">
            <img src="photo-6.jpg" alt="مقص تقليم">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>مقص تقليم النباتات</h3>
            <p>لتقليم الأغصان والأوراق.</p>
            <span>20 دينار</span>
            <button onclick="addSupplyToCart(' لتقليم الأغصان والأوراق. ', 20)">
                  أضف إلى السلة 
                </button>
        </div>

        <div class="supply-product">
            <img src="photo-7.jpg" alt="مجرفة زراعية">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>مجرفة زراعية صغيرة</h3>
            <p>لنقل التربة وزراعة النباتات.</p>
            <span>20 دينار</span>
            <button onclick="addSupplyToCart(' لنقل التربة وزراعة النباتات ', 20)">
                  أضف إلى السلة 
                </button>
        </div>

    </div>

`;
}
else if (category === "fertilizers") {

container.innerHTML = `

    <h2>الأسمدة 🌿</h2>

    <div class="supplies-container">

        <div class="supply-product">
            <img src="photo-12.jpg" alt="سماد عضوي">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>سماد عضوي</h3>
            <p>يساعد على تحسين جودة التربة.</p>
            <span>15 دينار</span>
             <button onclick="addSupplyToCart(' يساعد على تحسين جودة التربة.', 15)">
                  أضف إلى السلة 
                </button>
        </div>

        <div class="supply-product">
            <img src="photo-9.jpg" alt="سماد سائل">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>سماد سائل</h3>
            <p>سماد سهل الاستخدام للنباتات.</p>
            <span>20 دينار</span>
            <button onclick="addSupplyToCart(' سماد سهل الاستخدام للنباتات.', 20)">
                  أضف إلى السلة 
                </button>
        </div>

        <div class="supply-product">
            <img src="photo-10.jpg" alt="سماد متوازن">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>سماد متوازن</h3>
            <p>يحتوي على عناصر غذائية متنوعة.</p>
            <span>20 دينار</span>
             <button onclick="addSupplyToCart(' يحتوي على عناصر غذائية متنوعة.', 20)">
                  أضف إلى السلة 
                </button>
        </div>

        <div class="supply-product">
            <img src="photo-11.jpg" alt="سماد النباتات المزهرة">
            <button class="favorite-btn" onclick="toggleFavorite(this)">♡</button>
            <h3>سماد النباتات المزهرة</h3>
            <p>مخصص لدعم نمو النباتات المزهرة.</p>
            <span>25 دينار</span>
             <button onclick="addSupplyToCart(' مخصص لدعم نمو النباتات المزهرة.', 25)">
                  أضف إلى السلة 
                </button>
        </div>

    </div>

`;
}
}
function addSupplyToCart(name, price) {

let existingItem = cart.find(function(item) {
    return item.name === name;
});

if (existingItem) {
    existingItem.quantity++;
} else {
    cart.push({
        name: name,
        price: price,
        quantity: 1
    });
}

updateCart();

alert("تمت إضافة المنتج إلى السلة 🛒");
}
function rateProduct(productId, rating) {

    let ratings = JSON.parse(localStorage.getItem("nabtaRatings")) || {};

    if (!ratings[productId]) {

        ratings[productId] = [];

    }

    ratings[productId].push(rating);

    localStorage.setItem("nabtaRatings", JSON.stringify(ratings));

    updateProductRating(productId);

}

function updateProductRating(productId) {

    let ratings = JSON.parse(localStorage.getItem("nabtaRatings")) || {};

    let productRatings = ratings[productId] || [];

    let count = productRatings.length;

    let average = 0;

    if (count > 0) {

        average = productRatings.reduce(function(sum, rating) {

            return sum + rating;

        }, 0) / count;

    }

    let firstStar = document.querySelector(

        `.product-rating button[onclick="rateProduct('${productId}', 1)"]`

    );

    if (!firstStar) {

        return;

    }

    let productCard = firstStar.closest(".product-card");

    let stars = productCard.querySelectorAll(".stars button");

    stars.forEach(function(button, index) {

        button.style.color =

            index < Math.round(average) ? "#f5a623" : "#ccc";

    });

    let countElement = document.getElementById(

        "rating-count-" + productId

    );

    if (countElement) {

        countElement.textContent =

            "(" + count + " تقييمات - " + average.toFixed(1) + " / 5)";

    }

}

updateProductRating("zamiya");

updateProductRating("pothos");

updateProductRating("sansevieria");

updateProductRating("monstera");

updateProductRating("peaceLily");

updateProductRating("spiderPlant");

updateProductRating("aloeVera");

updateProductRating("jadePlant");

updateProductRating("calathea");

updateProductRating("rubberPlant");
function showCheckout() {

if (cart.length === 0) {
    alert("سلة المشتريات فارغة! أضيفي منتجات أولاً 🌱");
    return;
}

let checkoutSection = document.getElementById("checkout");

let summary = document.getElementById("checkout-summary");

let total = 0;

summary.innerHTML = "";

cart.forEach(function(item) {

    let itemTotal = item.price * item.quantity;

    total += itemTotal;

    let product = document.createElement("p");

    product.textContent =
        item.name + " × " + item.quantity +
        " = " + itemTotal + " دينار";

    summary.appendChild(product);

});

document.getElementById("checkout-total").textContent = total;

checkoutSection.style.display = "block";

checkoutSection.scrollIntoView({
    behavior: "smooth"
});
}
document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("السلة فارغة!");

        return;

    }

    let name = document.getElementById("customer-name").value;

    let phone = document.getElementById("customer-phone").value;

    let address = document.getElementById("customer-address").value;

    let total = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;

    });

    let order = {

        customerName: name,

        phone: phone,

        address: address,

        products: cart.map(function(item) {

            return {

                name: item.name,

                price: item.price,

                quantity: item.quantity

            };

        }),

        total: total,

        date: new Date().toLocaleString()

    };

    let orders = JSON.parse(localStorage.getItem("nabtaOrders")) || [];

    orders.push(order);

    localStorage.setItem("nabtaOrders", JSON.stringify(orders));

    cart = [];

    updateCart();

    this.reset();

    document.getElementById("checkout").style.display = "none";

    alert("تم تأكيد طلبك بنجاح! 🌿\nشكراً لثقتك بمتجر نبتة.");

});