const parQuantity = document.querySelector('.Paragraphs')
const wordQunatity = document.querySelector('.words-per')
const generateButton = document.querySelector('.generator-button')
const randomWords = ['Lorem','ipsum','dolor','sit','amit','consecteur','elit','adipiscing','sed',
    'to','elusmod','tempor','ut','labore','et','dongo', 'magna','aliqua','minim','veniam'
]
parQuantity.addEventListener('change',()=>{
    const pQuantity = parQuantity.value
    document.querySelector('.par-number').innerHTML = pQuantity
})
wordQunatity.addEventListener('change',()=>{
    const wQuantity = wordQunatity.value
    document.querySelector('.words-number').innerHTML = wQuantity
})

generateButton.addEventListener('click',()=>{
    let final = ''
    for (let p = 0;p<parQuantity.value;p++) {
    let words = ''
     for(let i = 0; i < wordQunatity.value;i++) {
        let random = Math.floor(randomWords.length * Math.random())
        words += randomWords[random] + ' '
    }
    final+=`<p>${words}</p>`
    }
    document.querySelector('.generation-result').innerHTML = final
})
