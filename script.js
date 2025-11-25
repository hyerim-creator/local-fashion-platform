// 가상의 로컬 의류 매장 데이터
const stores = [
    {
        name: "Sunny Boutique",
        image: "https://picsum.photos/300/200?random=1",
        address: "진주 중앙시장 근처",
        tags: "러블리, 캐주얼, 20대 여성"
    },
    {
        name: "Mint Closet",
        image: "https://picsum.photos/300/200?random=2",
        address: "진주 경상국립대 주변",
        tags: "빈티지, 감성, 데일리"
    },
    {
        name: "Hannare Select",
        image: "https://picsum.photos/300/200?random=3",
        address: "진주 평거동",
        tags: "베이직, 남녀공용"
    }
];

// 매장 리스트 DOM에 넣기
const storeList = document.getElementById("store-list");

stores.forEach(store => {
    const card = `
        <div class="store-card">
            <img src="${store.image}">
            <div class="name">${store.name}</div>
            <div class="addr">${store.address}</div>
            <div class="tags">${store.tags}</div>
        </div>
    `;
    storeList.innerHTML += card;
});
