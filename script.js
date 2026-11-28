// 初期の商品データ
const defaultProducts = [
    { name: "醤油", location: "調味料コーナー" },
    { name: "牛乳", location: "飲料・乳製品コーナー" },
    { name: "食パン", location: "パンコーナー" },
    { name: "卵", location: "卵・乳製品コーナー" },
    { name: "カレー", location: "レトルト食品コーナー" },
    { name: "砂糖", location: "調味料コーナー" },
    { name: "マヨネーズ", location: "調味料コーナー" }
];

// 保存済みの商品データを読み込む
let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;

// HTMLの要素を取得
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const result = document.getElementById("result");

const productName = document.getElementById("productName");
const productLocation = document.getElementById("productLocation");
const addProductButton = document.getElementById("addProductButton");
const adminMessage = document.getElementById("adminMessage");

const productList = document.getElementById("productList");

// 商品データを保存する共通機能
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

// 商品検索機能
function searchProduct() {
    const keyword = searchInput.value.trim();

    result.innerHTML = "";

    if (keyword === "") {
        result.textContent = "商品名や売り場名を入力してください。";
        return;
    }

    // 商品名または売り場名で検索
    const foundProducts = products.filter(product =>
        product.name.includes(keyword) ||
        product.location.includes(keyword)
    );

    if (foundProducts.length > 0) {

        // 検索結果の見出し
        const heading = document.createElement("h2");
        heading.textContent = "検索結果（" + foundProducts.length + "件）";
        result.appendChild(heading);

        foundProducts.forEach(product => {

            const item = document.createElement("div");
            item.className = "search-result-item";

            // 商品名
            const name = document.createElement("h3");
            name.textContent = "🛒 " + product.name;

            // 売り場ラベル
            const location = document.createElement("span");
            location.className = "location-badge";
            location.textContent = product.location;

            item.appendChild(name);
            item.appendChild(location);

            result.appendChild(item);
        });

    } else {
        result.textContent = "該当する商品が見つかりませんでした。";
    }
}

// 検索ボタン
searchButton.addEventListener("click", searchProduct);

// Enterキーでも検索
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchProduct();
    }
});

// 商品登録機能
addProductButton.addEventListener("click", function() {
    const name = productName.value.trim();
    const location = productLocation.value.trim();

    if (name === "" || location === "") {
        adminMessage.textContent = "商品名と売り場を入力してください。";
        return;
    }

    // 商品を追加
    products.push({
        name: name,
        location: location
    });

    saveProducts();
    renderProductList();

    adminMessage.textContent = name + " を登録しました！";

    productName.value = "";
    productLocation.value = "";
});

// 商品一覧を売り場ごとに表示する機能
function renderProductList() {
    productList.innerHTML = "";

    if (products.length === 0) {
        productList.textContent = "登録されている商品はありません。";
        return;
    }

    // 売り場ごとに商品を分類
    const groupedProducts = new Map();

    products.forEach((product, index) => {
        if (!groupedProducts.has(product.location)) {
            groupedProducts.set(product.location, []);
        }

        groupedProducts.get(product.location).push({
            product: product,
            index: index
        });
    });

    // 売り場ごとに表示
    groupedProducts.forEach((items, locationName) => {
        const group = document.createElement("section");
        group.className = "location-group";

        // 売り場名
        const heading = document.createElement("h3");
        heading.textContent = locationName + "（" + items.length + "商品）";

        group.appendChild(heading);

        // その売り場の商品を表示
        items.forEach(({ product, index }) => {
            const item = document.createElement("div");
            item.className = "product-item";

            const name = document.createElement("h4");
            name.textContent = product.name;

            item.appendChild(name);

            // 編集ボタン
            const editButton = document.createElement("button");
            editButton.textContent = "編集";

            editButton.addEventListener("click", function() {
                const newName = prompt(
                    "新しい商品名を入力してください",
                    product.name
                );

                if (newName === null || newName.trim() === "") {
                    return;
                }

                const newLocation = prompt(
                    "新しい売り場を入力してください",
                    product.location
                );

                if (newLocation === null || newLocation.trim() === "") {
                    return;
                }

                products[index].name = newName.trim();
                products[index].location = newLocation.trim();

                saveProducts();
                renderProductList();

                alert("商品情報を更新しました！");
            });

            // 削除ボタン
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "削除";

            deleteButton.addEventListener("click", function() {
                const confirmation = confirm(
                    product.name + " を削除してもよろしいですか？"
                );

                if (confirmation) {
                    products.splice(index, 1);

                    saveProducts();
                    renderProductList();

                    alert("商品を削除しました！");
                }
            });

            item.appendChild(editButton);
            item.appendChild(deleteButton);

            group.appendChild(item);
        });

        productList.appendChild(group);
    });
}

// 商品一覧を売り場ごとに表示する機能
function renderProductList() {
    productList.innerHTML = "";

    if (products.length === 0) {
        productList.textContent = "登録されている商品はありません。";
        return;
    }

    // 売り場ごとに商品を分類
    const groupedProducts = new Map();

    products.forEach((product, index) => {
        if (!groupedProducts.has(product.location)) {
            groupedProducts.set(product.location, []);
        }

        groupedProducts.get(product.location).push({
            product: product,
            index: index
        });
    });

    // 売り場ごとに表示
    groupedProducts.forEach((items, locationName) => {

        // 開閉できるエリアを作成
        const group = document.createElement("details");
        group.className = "location-group";

        // 売り場名と商品数
        const heading = document.createElement("summary");
        heading.textContent = locationName + "（" + items.length + "商品）";

        group.appendChild(heading);

        // 商品を表示
        items.forEach(({ product, index }) => {

            const item = document.createElement("div");
            item.className = "product-item";

            const name = document.createElement("h4");
            name.textContent = product.name;

            // 編集ボタン
            const editButton = document.createElement("button");
            editButton.textContent = "編集";

            editButton.addEventListener("click", function() {

                const newName = prompt(
                    "新しい商品名を入力してください",
                    product.name
                );

                if (newName === null || newName.trim() === "") {
                    return;
                }

                const newLocation = prompt(
                    "新しい売り場を入力してください",
                    product.location
                );

                if (newLocation === null || newLocation.trim() === "") {
                    return;
                }

                products[index].name = newName.trim();
                products[index].location = newLocation.trim();

                saveProducts();
                renderProductList();

                alert("商品情報を更新しました！");
            });

            // 削除ボタン
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "削除";

            deleteButton.addEventListener("click", function() {

                const confirmation = confirm(
                    product.name + " を削除してもよろしいですか？"
                );

                if (confirmation) {
                    products.splice(index, 1);

                    saveProducts();
                    renderProductList();

                    alert("商品を削除しました！");
                }
            });

            item.appendChild(name);
            item.appendChild(editButton);
            item.appendChild(deleteButton);

            group.appendChild(item);
        });

        productList.appendChild(group);
    });
}

// ページを開いたときに商品一覧を表示
renderProductList();