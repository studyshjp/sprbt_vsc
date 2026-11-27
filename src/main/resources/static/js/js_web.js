const guizs = 
document.querySelectorAll("guiz");
const questionText =
document.querySelector("#questiontext");

guizs.forEach(function processGuiz(guiz) {
guiz.addEventListener("click", funtion() {
    guiz.classList.add("open")
    questionText.textContent = 
    "question & answer"
}
)})


/*
let processGuiz(guiz) {}
guizs.forEach(process(guiz));

const selectsArea = document.querySelector("#selects"); 
const results = document.querySelector("#results"); 
 
const questionBank = [ 
    { question: "Flexbox를 켜는 코드는?", selects: ["display:flex", "display:grid", "flex:color"], answer: 0 }, 
    { question: "가로 가운데 정렬 속성은?", selects: ["align-items", "justify-content", "gap"], answer: 1 }, 
    { question: "기본 row에서 세로 정렬 속성은?", selects: ["align-items", "width", "border"], answer: 0 }, 
    { question: "Flexbox 아이템을 세로로 배치하는 코드는?", selects: ["flex-direction: column", "justify-content", "align
items"], answer: 0 }, 
    { question: "Grid를 켜는 코드는?", selects: ["display:grid", "display:flex", "grid:on"], answer: 0 }, 
    { question: "같은 너비 3열을 만드는 코드는?", selects: ["repeat(3, 1fr)", "repeat(1, 3px)", "3fr(1)"], answer: 0 }, 
    { question: "Grid 칸 사이 간격 속성은?", selects: ["gap", "border", "height"], answer: 0 }, 
    { question: "두 열을 차지하게 하는 코드는?", selects: ["grid-column: span 2", "grid-row: span 0", "column: large"], 
answer: 0 }, 
    { question: "버튼 클릭 동작을 연결하는 것은?", selects: ["addEventListener", "grid-template", "border-radius"], 
answer: 0 } 
];
*/